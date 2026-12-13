import { Avatar } from "./BlogCard";
import { Link } from "react-router";

export function Appbar() {
    return (
        <div className="border-b flex justify-between items-center px-10 py-4">

            <Link to="/blogs">
                <div className="font-semibold cursor-pointer">
                    Medium
                </div>
            </Link>

            <div className="flex items-center gap-4">
                <Link to = {`/publish`}>
                    <button
                        type="button" 
                        className="inline-flex items-center gap-2 rounded-lg 
                        bg-green-600 px-4 py-2 text-sm font-medium text-white 
                        shadow-sm transition hover:bg-green-700 cursor-pointer
                        focus:outline-none focus:ring-2 focus:ring-green-500 
                        focus:ring-offset-2 active:bg-green-800"
                    >
                        <svg
                            className="h-4 w-4"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                        </svg>

                        <span>Add</span>
                    </button>
                </Link>

                <Avatar size="big" name="Sri" />
            </div>
        </div>
    );
}