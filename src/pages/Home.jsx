import React,{useEffect} from 'react'
import appwriteServices from '../appwrite/config'
import { Container,Postcard } from '../components'
import { useDispatch,useSelector } from 'react-redux'
import { setPosts ,setLoading } from '../store/PostSlice'

function Home() {
    const dispatch=useDispatch()
    const posts=useSelector((state)=>state.post.posts)
    const loading=useSelector((state)=>state.post.loading)

    useEffect(()=>{
        dispatch(setLoading(true))
        appwriteServices.getPosts([]).then((result)=>{
            if(result)dispatch(setPosts(result.documents))
                dispatch(setLoading(false))
        })
    },[dispatch])
    if(loading) return (
        <div className='flex items-center justify-center h-full'>
            <p className='text-[#e94560] text-xl font-semibold animate-pulse'>Loading...</p>
        </div>
    )
    if(posts.length===0){
    return (
        <div className='w-full py-8 mt-4 text-center'>
            <Container>
                <div className='flex flex-wrap'>
                    <div className='p-2 w-full'>
                        <h1 className='text-2xl font-bold hover:text-grey-500'> 
                            Login to read posts
                        </h1>
                    </div>
                </div>
            </Container>
        </div>
    )
    }
    return (
        <div className='py-8 w-full'>
            <Container>
                <div className='flex flex-col items-center gap-4 w-full max-w-3xl mx-auto'>
                    {posts.map((post)=>(
                        <div key={post.$id} className='p-2 h-2/3 w-full'>
                            <Postcard post={post}/>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home
