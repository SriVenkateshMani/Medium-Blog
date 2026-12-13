import BlogCard from "../components/BlogCard";
import { Appbar } from "../components/Appbar";
import { useBlogs } from "../hooks";

export default function Blogs(){
    const {loading, blogs} = useBlogs();

    if(loading){
        return(
            <div>
                loading... 
            </div>
        )
    } 

    return(
        <div>
            <Appbar/>
            <div className = "flex justify-center">
                <div className = "max-w-xl">
                    {blogs.map(blog => (

                        <BlogCard 
                        id = {blog.id}
                        authorName = {blog.author.name || "Anonymous"} 
                        title = {blog.title}
                        content = {blog.content}
                        publishedDate = {"10th Dec 2026"}
                    />
                    ))}
                </div>
            </div>
        </div>
    )
}