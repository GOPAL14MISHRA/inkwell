import React ,{useEffect} from 'react'
import appwriteServices from '../appwrite/config'
import {PostForm,Container } from '../components'
import { useNavigate,useParams } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { updatePost } from '../store/PostSlice'

function EditPost() {
    const dispatch=useDispatch()
    const {slug} = useParams()
    const navigate=useNavigate()

    const post=useSelector((state)=>state.post.posts.find((p)=>p.$id===slug))

    useEffect(()=>{
        if(!slug){
            navigate('/')
        }
    },[slug,navigate])

    const handleUpdate=(updatedPost)=>{
        dispatch(updatePost(updatedPost))
    }

    if(!post) return(
         <div className='flex items-center justify-center h-full'>
            <p className='text-[#e94560] text-xl animate-pulse'>Loading...</p>
        </div>
    )
    return post ? (
        <div className='py-8'>
            <Container>
                <PostForm post={post} onUpdate={handleUpdate}/>
            </Container>
        </div>
    ):null
}

export default EditPost
