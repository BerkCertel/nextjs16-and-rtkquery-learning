import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { jsonplaceholderApi } from "@/services/jsonplaceholder";

export const store = configureStore({
  reducer: { [jsonplaceholderApi.reducerPath]: jsonplaceholderApi.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(jsonplaceholderApi.middleware),
});

setupListeners(store.dispatch);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
