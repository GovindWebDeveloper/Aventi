import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Event } from '@/types';
import { mockEvents } from '@/data/mockEvents';

interface EventsState {
  items: Event[];
  savedIds: string[];
  loading: boolean;
  error: string | null;
}

const initialState: EventsState = {
  items: mockEvents,
  savedIds: [],
  loading: false,
  error: null,
};

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    toggleSave: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.savedIds.includes(id)) {
        state.savedIds = state.savedIds.filter((savedId: string) => savedId !== id);
      } else {
        state.savedIds.push(id);
      }
    },
    setEvents: (state, action: PayloadAction<Event[]>) => {
      state.items = action.payload;
    },
  },
});

export const { toggleSave, setEvents } = eventsSlice.actions;
export default eventsSlice.reducer;
