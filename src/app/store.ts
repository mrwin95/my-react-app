import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../app/features/posts/postsSlice';
import countersProducer from '../app/features/counters/counterSlice';

export const store = configureStore({
    reducer: {
        posts: postsReducer,
        counters: countersProducer
    }
});

export type AppStore =  typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
