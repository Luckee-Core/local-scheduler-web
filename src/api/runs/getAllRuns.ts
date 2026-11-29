import { API_BASE_URL } from '@/config/api';
import { requestApi } from '@/api/_shared';
import type { SchedulerRun, SchedulerRunStatus } from '@/model';

export type GetAllRunsParams = {
  limit?: number;
  taskId?: string;
  status?: SchedulerRunStatus;
};

/**
 * GET /api/runs — list run history, optionally filtered by task and/or status (server side).
 */
export const getAllRuns = ({ limit = 100, taskId, status }: GetAllRunsParams = {}) => {
  const query = new URLSearchParams({ limit: String(limit) });
  if (taskId) {
    query.set('taskId', taskId);
  }
  if (status) {
    query.set('status', status);
  }
  return requestApi<SchedulerRun[]>(`${API_BASE_URL}/api/runs?${query.toString()}`);
};
