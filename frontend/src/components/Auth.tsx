import { Link } from "react-router";

export default function Auth(){
    return(
        <div className = "h-screen flex justify-center flex-col">
            <div className = "flex justify-center">
                <div>
                    <div className = "text-3xl font-extrabold">
                        Create an account
                    </div>

                    <div>
                        Already have an accunt ? 
                        <Link className = "pl-2 underline" to = "/signin"> Login</Link>
                    </div>
                </div>
            </div>

        </div>
    )
} 