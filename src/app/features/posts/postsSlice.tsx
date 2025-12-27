import { createSlice } from "@reduxjs/toolkit";

export interface Post {
    id: string;
    title: string;
    content: string;
}

const initialState: Post[] = [
    {
        id: "1", title: "Title 1", content: "Test 1"
    },
    {
        id: "2", title: "Title 2", content: "Test 2"
    }
];

const postsSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {}
});


export default postsSlice.reducer;