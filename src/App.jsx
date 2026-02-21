import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import authService from './appwrite/auth'
import { login,logout } from './store/AuthSlice'
import { setPosts } from './store/PostSlice'         
import appwriteServices from './appwrite/config'
import  Header  from './components/header/Header'
import  Footer from './components/footer/Footer'
import { Outlet } from 'react-router-dom'

function App() {
  const [loading,setLoading]=useState(true)

  const dispatch=useDispatch()

  useEffect(()=>{
    authService.getCurrentUser().then((userData)=>{
      if(userData){
        dispatch(login(userData))
        appwriteServices.getPosts([]).then((result)=>{
          if(result) dispatch(setPosts(result.documents))
        })
      }
      else{
        dispatch(logout())
      }
    }).finally(()=>setLoading(false))
  },[])

  return !loading? (
      <div className='min-h-screen md:h-screen flex flex-col' style={{ background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)' }}>
        <Header/>
        <main className='flex-1 min-h-0 overflow-y-auto'>
          <Outlet/>
        </main>
        <Footer/>
    </div>
  ):null
}

export default App
