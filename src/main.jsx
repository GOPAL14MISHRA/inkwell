import React from 'react'
import './index.css'
import App from './App.jsx'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import {AuthLayout} from './components/index.js'
import LoginPage from './pages/LoginPage.jsx' 
import SignUpPage from './pages/SignUpPage.jsx'
import AllPosts from './pages/AllPost.jsx'
import AddPost from './pages/AddPost.jsx'
import EditPost from './pages/EditPost.jsx'
import Post from './pages/Post.jsx'

const router=createBrowserRouter([
    {
      path:'/',
      element:<App/>,
      children:[
        {
          path:'/',
          element:<Home/>
        },
        {
          path:"/login",
          element:(<AuthLayout authentication={false}>
            <LoginPage/>
          </AuthLayout>
          )
        },
         {
          path:"/signup",
          element:(<AuthLayout authentication={false}>
            <SignUpPage/>
          </AuthLayout>
          )
        },
        {
          path:"/add-post",
          element:(
            <AuthLayout authentication>
               {" "}
               <AddPost/>
            </AuthLayout>
          )
        },
        {
          path:"/all-posts",
          element:(
            <AuthLayout authentication>
               {" "}
               <AllPosts/>
            </AuthLayout>
          )
        },
        {
          path:'/edit-post/:slug',
          element:(
            <AuthLayout authentication>
              {" "}
              <EditPost/>
            </AuthLayout>
          )
        },
        {
          path:'/post/:slug',
          element:<Post/>
        },
      ]
    }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
         <RouterProvider router={router}/>
    </Provider>
  </React.StrictMode>,
)
