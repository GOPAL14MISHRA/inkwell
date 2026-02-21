import React from "react";
import { Container, PostForm } from "../components";
import { useDispatch } from "react-redux";
import { addPost } from "../store/PostSlice";
import { useNavigate } from "react-router-dom";

function AddPost() {
  const dispatch=useDispatch()
  const navigate=useNavigate()

  const handleAddPosts=(newPost)=>{
    dispatch(addPost(newPost))
    navigate('/')
  }
  return (
    <div className="py-8">
      <Container>
        <PostForm onSubmit={handleAddPosts}/>
      </Container>
    </div>
  );
}

export default AddPost;
