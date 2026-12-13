import { Appbar } from "../components/Appbar";
import { useState } from 'react';
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router";

export default function Publish() {
    return (
        <div>
            <Appbar />

            <div className="flex justify-center pt-10">
                <div className="w-full max-w-3xl px-4">
                    <TextEditor />
                </div>
            </div>
        </div>
    );
}

interface PublishBlogInput {
    title: string;
    content: string;
}

async function publishBlog({ title, content }: PublishBlogInput) {
    try{
        const response = await axios.post(
            `${BACKEND_URL}/api/v1/blog`,
            {
                title,
                content
            },
            {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            }
        );

        return response.data;
        
    }catch (error) {
    console.error(error);
    alert("Failed to publish blog");
}
    

}

function TextEditor() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    return (
        <div>

            <input
                type="text"
                placeholder="Title"
                className="w-full text-3xl font-bold p-4 mb-4 
                border border-gray-300 rounded-lg focus:outline-none"
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                rows={8}
                className="w-full p-4 border border-gray-300 rounded-lg
                bg-gray-50 text-gray-900 focus:outline-none"
                placeholder="Write an article..."
                onChange={(e) => setContent(e.target.value)}
            />

            <button 
                type="button"
                className="mt-4 bg-green-600 hover:bg-green-700
                text-white font-medium px-5 py-2.5 rounded-lg cursor-pointer"
                onClick={async () => {
                const response = await publishBlog({ title, content });

                if (response) {
                    navigate(`/blog/${response.id}`);
                }
                }}
            >
                Publish post
            </button>
        </div>
    );
}