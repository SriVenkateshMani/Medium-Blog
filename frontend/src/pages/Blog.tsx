import { useBlog } from "../hooks";
import {useParams} from 'react-router';
import FullBlog from '../components/FullBlog';
import BlogSkeleton from '../components/BlogSkeleton';
import { Appbar } from '../components/Appbar';

export default function Blog(){
    const { id } = useParams();
    const {loading, blog} = useBlog({
        id: id || ""
    });
    if(loading){
        return(
            <div>
                <Appbar />
                <BlogSkeleton variant="full" />
            </div>
        )
    }

    if (!blog) {
        return <div>Blog not found</div>;
    }

    return(
        <div>
            <FullBlog blog = {blog}/>
        </div>
    )
}