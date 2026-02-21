import {React,useState,useEffect} from 'react'
import appwriteServices from '../appwrite/config'
import {Container,Postcard} from '../components'
import { useDispatch, useSelector } from 'react-redux'
import { setPosts, setLoading } from '../store/PostSlice'

function AllPost() {
    const dispatch=useDispatch()
    const posts=useSelector((state)=>state.post.posts)  
    const loading=useSelector((state)=>state.post.loading)

    useEffect(()=>{
        if(posts.length==0){
            dispatch(setLoading(true))
            appwriteServices.getPosts([]).then((result)=>{
                if(result) dispatch(setPosts(result.documents))
                    dispatch(setLoading(false))
            })
        }
    },[dispatch])
      if (loading) return (
        <div className='flex items-center justify-center h-full'>
            <p className='text-[#e94560] text-xl animate-pulse'>Loading...</p>
        </div>
    )
    return (
        <div className='py-8 w-full'>                               {/* ✅ outer wrapper */}
            <Container>
                <div className='flex flex-col items-center gap-4 w-full max-w-3xl mx-auto'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-full'>  {/* ✅ w-full not w-1/4 */}
                            <Postcard post={post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default AllPost
