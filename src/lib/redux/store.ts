import { configureStore } from '@reduxjs/toolkit';
import eventsReducer from '@/features/events/store/eventsSlice';
import uiReducer from '@/shared/store/uiSlice';

export const store = configureStore({
  reducer: {
    events: eventsReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
