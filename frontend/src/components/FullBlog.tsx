import { Appbar } from "./Appbar";
import type { Blog } from "../hooks";
import { Avatar } from "./BlogCard";

interface FullBlogProps {
    blog: Blog;
}

export default function FullBlog({ blog }: FullBlogProps) {
     return(
        <div>
            <Appbar />
            <div className = "grid grid-cols-12 px-10 w-full pt-4 max-w-screen-xl pt-12">
                <div className = "col-span-8">
                    <div className = "text-5xl font-extrabold">
                        {blog.title}
                    </div>
                    <div className = "text-slate-500 pt-2"> 
                        Posted on 10th Dec 2026
                    </div>
                    <div className = "text-slate-400 pt-4">
                        {blog.content}
                    </div>
                </div>
                <div className = "col-span-4">
                    <div className = "text-slate-700">
                        Author
                    </div>
            
                    <div className = "flex w-full">
                        <div className = "pr-4 flex flex-col justify-center">
                            <Avatar size = "big" name = {blog.author.name || "Anonymous"}/>                            
                        </div>

                        <div>
                            <div className = "text-xl font-bold">
                                {blog.author.name || "Anonymous"}
                            </div>
                            <div className = "pt-2 text-slate-500">
                                About the person
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     )
} 