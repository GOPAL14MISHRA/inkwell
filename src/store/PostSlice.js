import { createSlice } from "@reduxjs/toolkit";

const initialState={
   posts:[],
  loading:false,
  error:null
}

const PostSlice=createSlice({
    name:"Services",
    initialState,
    reducers:{
       setPosts:(state,action)=>{
         state.posts=action.payload
       },
        addPost: (state, action) => {
            state.posts.unshift(action.payload)   // adds new post at top
        },
        updatePost: (state, action) => {
            const index = state.posts.findIndex(p => p.$id === action.payload.$id)
            if (index !== -1) state.posts[index] = action.payload
        },
        deletePost: (state, action) => {
            state.posts = state.posts.filter(p => p.$id !== action.payload)
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        }
    }
}
)

export const {setPosts, addPost, updatePost, deletePost, setLoading, setError}=PostSlice.actions
export default PostSlice.reducer