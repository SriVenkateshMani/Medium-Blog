import { Link } from 'react-router';

interface BlogCardProps{
    authorName: string;
    title: string;
    content: string;
    publishedDate: string
    id: string
}

export default function BlogCard({ authorName, title, content, publishedDate, id }: BlogCardProps){
    return(
        <Link to = {`/blog/${id}`}>
            <div className = "p-4 border-b border-slate-400 pb-4 w-screen max-w-screen-lg cursor-pointer">
                <div className = "flex">
                    <div className = "flex justify-center flex-col">
                        <Avatar name = {authorName} size = "small"/>
                    </div>

                    <div className = "font-extralight pl-2">
                        {authorName}
                    </div>

                    <div className = "flex justify-center flex-col pl-2">
                        <Circle />
                    </div>

                    <div className = "pl-2 font-thin text-slate-500">
                        {publishedDate}
                    </div>
                </div>
                
                <div className = "text-xl font-semibold pt-2">
                    {title}
                </div> 
                
                <div className = "text-md font-thin">
                    {content.slice(0, 100) + "..."}
                </div>

                <div className = "text-slate-500 text-sm font-thin pt-2">
                    {`${Math.ceil(content.length / 100)} min(s) read`}
                </div>
            </div>
        </Link>
    ) 
}

function Circle(){
    return(
        <div className = "h-1 w-1 rounded-full bg-slate-400">

        </div>
    )
}

interface AvatarProps{
    name: string,
    size?: "small" | "big"
}

export function Avatar({ name, size }: AvatarProps ) {
    return (
        <div className={`relative inline-flex items-center justify-center overflow-hidden bg-gray-500 rounded-full ${size === "small" ? "w-6 h-6" : "w-10 h-10"}`}>
            <span className={`${size === "small" ? "text-xs" : "text-md"} font-extralight text-gray-600 dark:text-gray-300`}>
                {name.charAt(0).toUpperCase()}
            </span>
        </div>
    );
}