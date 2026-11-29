'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { detailPageStyles } from '@/components/detail-page-styles';
import { TASKS_PATH } from '@/config/routes';
import { useAppDispatch, useAppSelector } from '@/store';
import { BreadcrumbBuilderActions } from '@/store/builders/breadcrumbBuilder';
import { getAllRunsThunk, getAllTasksThunk } from '@/store/thunks';
import { TaskDetailOverview } from './overview';
import {
  TaskConfigurationHttpRequestSection,
  TaskConfigurationScheduleSection,
  TaskConfigurationTaskSection,
  TaskConfigurationWorkerProcessSection,
} from './edit-form';
import { TaskDetailRunHistory } from './run-history';
import { TaskDetailBuilderActions } from '@/store/builders/taskDetailBuilder';

/**
 * Task detail workspace — reads `currentTask` (ADR 008).
 */
export const TaskDetailPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const currentTask = useAppSelector((state) => state.currentTask);

  useEffect(() => {
    void dispatch(getAllTasksThunk());
  }, [dispatch]);

  useEffect(() => {
    if (!currentTask.id) {
      return;
    }
    void dispatch(getAllRunsThunk({ limit: 200, taskId: currentTask.id }));
  }, [currentTask.id, dispatch]);

  useEffect(() => {
    dispatch(TaskDetailBuilderActions.resetConfigurationUi());
  }, [currentTask.id, dispatch]);

  useEffect(() => {
    if (!currentTask.id) {
      dispatch(BreadcrumbBuilderActions.reset());
      return;
    }

    dispatch(
      BreadcrumbBuilderActions.setTrail({
        base: { label: 'Tasks', href: TASKS_PATH },
        segments: [{ kind: 'plainText', label: currentTask.name }],
      }),
    );

    return () => {
      dispatch(BreadcrumbBuilderActions.reset());
    };
  }, [currentTask.id, currentTask.name, dispatch]);

  useEffect(() => {
    if (!currentTask.id) {
      router.replace(TASKS_PATH);
    }
  }, [currentTask.id, router]);

  if (!currentTask.id) {
    return <p className={styles.message}>Loading task…</p>;
  }

  return (
    <div className={detailPageStyles.page}>
      <TaskDetailOverview />
      <TaskConfigurationTaskSection />
      <TaskConfigurationWorkerProcessSection />
      <TaskConfigurationHttpRequestSection />
      <TaskConfigurationScheduleSection />
      <TaskDetailRunHistory />
    </div>
  );
};

const styles = {
  message: `
    text-sm text-gray-600
  `,
};
