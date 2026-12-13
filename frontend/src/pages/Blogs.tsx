import BlogCard from "../components/BlogCard";
import { Appbar } from "../components/Appbar";
import { useBlogs } from "../hooks";
import BlogSkeleton from "../components/BlogSkeleton";

export default function Blogs(){
    const {loading, blogs} = useBlogs();

    if(loading){
        return(
            <div>
                <Appbar />
                <div className="flex justify-center">
                    <div className="max-w-xl">
                        {Array.from({ length: 5 }, (_, index) => (
                            <BlogSkeleton key={index} />
                        ))}
                    </div>
                </div>
            </div>
        )
    } 

    if(blogs.length === 0){
        return <div> Blog not found </div>;
    }

    return(
        <div>
            <Appbar/>
            <div className = "flex justify-center">
                <div className = "max-w-xl">
                    {blogs.map(blog => (

                        <BlogCard 
                        key = {blog.id}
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