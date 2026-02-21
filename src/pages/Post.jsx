import React, { useEffect} from "react";
import appwriteServices from "../appwrite/config";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Container } from "../components/index";
import { useSelector ,useDispatch } from "react-redux";
import { deletePost as deletePostFromStore } from "../store/PostSlice";
import parse from "html-react-parser";

function Post() {
  const dispatch=useDispatch()
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.user);

  const post= useSelector((state)=>state.post.posts.find((p)=>p.$id===slug))

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (!slug) navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteServices.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteServices.deleteFile(post.featuredImage);
        dispatch(deletePostFromStore(post.$id))
        navigate("/");
      }
    });
  };
  if (!post)
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-[#e94560] text-xl font-semibold animate-pulse">
          Loading...
        </p>
      </div>
    );

  return post ? (
    <div
      className="py-4 px-2 sm:py-8 sm:px-4 min-h-full"
      style={{
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
      }}
    >
      <Container>
        <div
          className="rounded-2xl border border-[#0f3460] shadow-[0_0_40px_rgba(15,52,96,0.5)]
                        bg-gradient-to-b from-[#1a1a2e] to-[#16213e] p-6 "
        >
          <h1
            className="text-3xl ml-3 font-bold mb-6 bg-gradient-to-r from-[#e94560] to-[#9b59b6]
                         bg-clip-text text-transparent"
          >
            {post.title}
          </h1>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/2 flex flex-col gap-4">
              <div
                className="w-full h-80 rounded-xl overflow-hidden
                              border border-[#e94560]
                              shadow-[0_0_20px_rgba(233,69,96,0.3)]"
              >
                <img
                  src={appwriteServices.getFileView(post.featuredImage)}
                  alt={post.title}
                  className=" w-full h-full object-coverhover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-sm text-[#a8b2d8]">
                ✍️ Written by{" "}
                <span className="text-[#e94560] font-semibold">
                  {post.authorName}
                </span>
              </p>

              {isAuthor && (
                <div className="flex gap-2">
                  <Link to={`/edit-post/${post.$id}`}>
                    <Button
                      className="px-4 py-2 rounded-full text-sm font-semibold text-white
                                       border border-green-400
                                       hover:bg-green-500 hover:shadow-[0_0_12px_rgba(74,222,128,0.5)]
                                       transition-all duration-300"
                    >
                      ✏️ Edit
                    </Button>
                  </Link>
                  <Button
                    className="px-4 py-2 rounded-full text-sm font-semibold text-white
                               border border-[#e94560]
                               hover:bg-[#e94560] hover:shadow-[0_0_12px_rgba(233,69,96,0.5)]
                               transition-all duration-300"
                    onClick={deletePost}
                  >
                    🗑️ Delete
                  </Button>
                </div>
              )}
            </div>
          <div className="w-full md:w-1/2 max-h-[60vh] overflow-y-auto browser-css text-[#f5e6d3] text-start border-l border-[#0f3460] pl-6">
            {parse(post.content)}
          </div>
        </div>
      </div>
      </Container>
    </div>
  ) : null;
}

export default Post;
