import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SchedulerRunStatus } from '@/model';

type SchedulerBuilderState = {
  isLoadingTasks: boolean;
  isLoadingRuns: boolean;
  runningTaskIds: string[];
  lastError: string | null;
  /** Runs page filter: task id, or '' for all tasks. */
  runsFilterTaskId: string;
  /** Runs page filter: run status, or '' for any status. */
  runsFilterStatus: SchedulerRunStatus | '';
};

const initialState: SchedulerBuilderState = {
  isLoadingTasks: false,
  isLoadingRuns: false,
  runningTaskIds: [],
  lastError: null,
  runsFilterTaskId: '',
  runsFilterStatus: '',
};

export const schedulerBuilderSlice = createSlice({
  name: 'schedulerBuilder',
  initialState,
  reducers: {
    setLoadingTasks: (state, action: PayloadAction<boolean>) => {
      state.isLoadingTasks = action.payload;
    },
    setLoadingRuns: (state, action: PayloadAction<boolean>) => {
      state.isLoadingRuns = action.payload;
    },
    addRunningTask: (state, action: PayloadAction<string>) => {
      if (!state.runningTaskIds.includes(action.payload)) {
        state.runningTaskIds.push(action.payload);
      }
    },
    removeRunningTask: (state, action: PayloadAction<string>) => {
      state.runningTaskIds = state.runningTaskIds.filter((id) => id !== action.payload);
    },
    setLastError: (state, action: PayloadAction<string | null>) => {
      state.lastError = action.payload;
    },
    setRunsFilterTaskId: (state, action: PayloadAction<string>) => {
      state.runsFilterTaskId = action.payload;
    },
    setRunsFilterStatus: (state, action: PayloadAction<SchedulerRunStatus | ''>) => {
      state.runsFilterStatus = action.payload;
    },
  },
});

export const SchedulerBuilderActions = schedulerBuilderSlice.actions;
export const schedulerBuilderReducer = schedulerBuilderSlice.reducer;
