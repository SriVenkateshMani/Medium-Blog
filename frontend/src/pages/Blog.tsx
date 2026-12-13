import { useBlog } from "../hooks";
import {useParams} from 'react-router';
import FullBlog from '../components/FullBlog';

export default function Blog(){
    const { id } = useParams();
    const {loading, blog} = useBlog({
        id: id || ""
    });
    if(loading){
        return(
            <div>
                loading...
            </div>
        )
    }

    return(
        <div>
            <FullBlog blog = {blog}/>
        </div>
    )
}