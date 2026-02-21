import React from 'react';
import {useDispatch} from "react-redux";
import authService from '../../appwrite/auth'
import { logout } from '../../store/AuthSlice'; 

function Logoutbtn() {
    const dispatch=useDispatch()
    const handleLogout=()=>{
        authService.logout().then(()=>{
            dispatch(logout());
        });
    }
    return (
        <button className='px-4 py-2 rounded-full text-sm font-semibold text-white
                       bg-[#e94560] border border-[#e94560]
                       hover:bg-transparent hover:shadow-[0_0_12px_rgba(233,69,96,0.6)]
                       transition-all duration-300 ' onClick={handleLogout}>
            Logout
        </button>
    )
}

export default Logoutbtn
