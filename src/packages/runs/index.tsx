'use client';

import { useCallback, useEffect, useMemo } from 'react';
import { detailPageStyles } from '@/components/detail-page-styles';
import { listTableStyles } from '@/components/list-table-styles';
import type { SchedulerRunStatus } from '@/model';
import { useAppDispatch, useAppSelector } from '@/store';
import { SchedulerBuilderActions } from '@/store/builders/schedulerBuilder';
import { getAllRunsThunk, getAllTasksThunk } from '@/store/thunks';
import { formatTimestamp } from '@/packages/ptasks/format-timestamp';

const RUNS_LIMIT = 200;
const STATUS_OPTIONS: SchedulerRunStatus[] = ['failed', 'success', 'skipped'];

export const RunsPage = () => {
  const dispatch = useAppDispatch();
  const runs = useAppSelector((state) => state.runs);
  const tasks = useAppSelector((state) => state.tasks);
  const schedulerBuilder = useAppSelector((state) => state.schedulerBuilder);
  const { runsFilterTaskId, runsFilterStatus } = schedulerBuilder;

  const loadRuns = useCallback(() => {
    void dispatch(
      getAllRunsThunk({
        limit: RUNS_LIMIT,
        taskId: runsFilterTaskId || undefined,
        status: runsFilterStatus || undefined,
      }),
    );
  }, [dispatch, runsFilterTaskId, runsFilterStatus]);

  useEffect(() => {
    void dispatch(getAllTasksThunk());
  }, [dispatch]);

  useEffect(() => {
    loadRuns();
  }, [loadRuns]);

  const sortedRuns = useMemo(
    () => Object.values(runs).sort((a, b) => b.finishedAt.localeCompare(a.finishedAt)),
    [runs],
  );

  const taskOptions = useMemo(
    () => Object.values(tasks).sort((a, b) => a.name.localeCompare(b.name)),
    [tasks],
  );

  const handleTaskChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(SchedulerBuilderActions.setRunsFilterTaskId(event.target.value));
  };

  const handleStatusChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(
      SchedulerBuilderActions.setRunsFilterStatus(event.target.value as SchedulerRunStatus | ''),
    );
  };

  const isFiltered = Boolean(runsFilterTaskId || runsFilterStatus);

  return (
    <div className={detailPageStyles.page}>
      <div className={styles.toolbar}>
        <div>
          <h1 className={detailPageStyles.pageTitle}>Run history</h1>
          <p className={detailPageStyles.pageSubtitle}>
            Most recent {RUNS_LIMIT} scheduler executions
            {isFiltered ? ' matching the filters' : ''}.
          </p>
        </div>
        <button
          type="button"
          onClick={loadRuns}
          disabled={schedulerBuilder.isLoadingRuns}
          className={detailPageStyles.secondaryButton}
        >
          {schedulerBuilder.isLoadingRuns ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      <div className={styles.filters}>
        <label className={styles.filterField}>
          <span className={detailPageStyles.formLabel}>Task</span>
          <select value={runsFilterTaskId} onChange={handleTaskChange} className={styles.select}>
            <option value="">All tasks</option>
            {taskOptions.map((task) => (
              <option key={task.id} value={task.id}>
                {task.name}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.filterField}>
          <span className={detailPageStyles.formLabel}>Status</span>
          <select value={runsFilterStatus} onChange={handleStatusChange} className={styles.select}>
            <option value="">Any status</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      {schedulerBuilder.lastError ? (
        <p className={styles.error} role="alert">
          {schedulerBuilder.lastError}
        </p>
      ) : null}

      {sortedRuns.length === 0 ? (
        <div className={listTableStyles.wrapper}>
          <div className={detailPageStyles.emptyState}>
            <p className={listTableStyles.emptyText}>
              {isFiltered ? 'No runs match these filters.' : 'No runs yet.'}
            </p>
          </div>
        </div>
      ) : (
        <div className={listTableStyles.wrapper}>
          <div className={listTableStyles.scroll}>
            <table className={listTableStyles.table}>
              <thead>
                <tr>
                  <th className={listTableStyles.th}>Task</th>
                  <th className={listTableStyles.th}>Status</th>
                  <th className={listTableStyles.th}>Trigger</th>
                  <th className={listTableStyles.th}>Started</th>
                  <th className={listTableStyles.th}>Duration</th>
                  <th className={listTableStyles.th}>HTTP</th>
                  <th className={listTableStyles.th}>Summary</th>
                </tr>
              </thead>
              <tbody>
                {sortedRuns.map((run) => (
                  <tr key={run.id} className={listTableStyles.rowStatic}>
                    <td className={listTableStyles.cell}>{run.taskName}</td>
                    <td className={listTableStyles.cell}>
                      <span className={styles.statusBadge(run.status)}>{run.status}</span>
                    </td>
                    <td className={listTableStyles.cellMuted}>{run.trigger}</td>
                    <td className={listTableStyles.cellMuted}>{formatTimestamp(run.startedAt)}</td>
                    <td className={listTableStyles.cellMuted}>{run.durationMs}ms</td>
                    <td className={listTableStyles.cellMuted}>{run.httpStatus ?? '—'}</td>
                    <td className={styles.cellSummary}>
                      {run.responseSummary ?? run.error ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  toolbar: `
    flex flex-wrap items-start justify-between gap-4
  `,
  filters: `
    flex flex-wrap items-end gap-3
  `,
  filterField: `
    flex min-w-[220px] flex-col gap-1
  `,
  select: `
    ${detailPageStyles.formInput}
    cursor-pointer
  `,
  error: `
    rounded border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700
  `,
  cellSummary: `
    max-w-md px-3 py-2.5 text-xs font-mono text-gray-700 whitespace-pre-wrap break-words align-top
  `,
  statusBadge: (status: string) => {
    if (status === 'failed') {
      return 'inline-flex rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-700';
    }
    if (status === 'success') {
      return 'inline-flex rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-700';
    }
    return 'inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600';
  },
};
