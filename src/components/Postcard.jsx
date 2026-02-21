import React from 'react'
import appwriteService from '../appwrite/config'
import { Link } from 'react-router-dom'

function Postcard({ post }) {
    if (!post) return null;

    return (
        <Link to={`/post/${post.$id}`}>
            <div className='h-auto sm:h-[70vh] w-full sm:w-[80vw] md:w-[60vw] lg:w-[40vw]
                            flex flex-col items-center gap-1 rounded-2xl p-4
                            bg-gradient-to-b from-[#1a1a2e] to-[#16213e]
                            border border-[#0f3460]
                            shadow-[0_0_30px_rgba(15,52,96,0.5)]
                            hover:shadow-[0_0_40px_rgba(83,52,131,0.6)]
                            hover:scale-[1.02] transition-all duration-300'>

                {/* Image */}
                <div className='h-48 sm:h-[75%] w-full overflow-hidden rounded-xl
                                flex items-center justify-center mb-4
                                border border-[#e94560] shadow-[0_0_15px_rgba(233,69,96,0.3)]'>
                    {post.featuredImage && (
                        <img
                            src={appwriteService.getFileView(post.featuredImage)}
                            alt={post.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                    )}
                </div>

                {/* Author & Title */}
                <div className='w-full flex justify-between items-center
                                border-t border-[#0f3460] pt-3'>
                    <h2 className="text-xs sm:text-sm font-medium text-[#a8b2d8] tracking-wide">
                        {post.authorName}
                    </h2>
                    <h2 className='text-base sm:text-xl font-bold
                                   bg-gradient-to-r from-[#e94560] to-[#9b59b6]
                                   bg-clip-text text-transparent'>
                        {post.title}
                    </h2>
                </div>

            </div>
        </Link>
    )
}

export default Postcard