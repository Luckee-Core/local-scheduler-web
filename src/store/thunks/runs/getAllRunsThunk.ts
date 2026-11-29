import { getAllRuns, type GetAllRunsParams } from '@/api/runs/getAllRuns';
import { RunsActions } from '@/store/dumps/runs';
import { SchedulerBuilderActions } from '@/store/builders/schedulerBuilder';
import type { AppThunk } from '@/store/store';

/**
 * Loads run history from the express API (replaces the runs dump).
 * Pass `taskId` / `status` to filter server side so older runs are not crowded out.
 */
export const getAllRunsThunk =
  (params: GetAllRunsParams = {}): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    dispatch(SchedulerBuilderActions.setLoadingRuns(true));
    dispatch(SchedulerBuilderActions.setLastError(null));

    const result = await getAllRuns(params);

    dispatch(SchedulerBuilderActions.setLoadingRuns(false));

    if (!result.success || !result.data) {
      dispatch(SchedulerBuilderActions.setLastError(result.error ?? 'Failed to load runs'));
      return result.httpStatus === 400 ? 400 : 500;
    }

    dispatch(RunsActions.setRuns(result.data));
    return 200;
  };
