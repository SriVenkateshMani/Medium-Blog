import type { ChangeEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import type { SignupInput } from "@srivenkateshmani/medium-common";
import axios from "axios";
import { BACKEND_URL } from "../config";

interface AuthProps{
    type: "signup" | "signin"
}

export default function Auth({ type }: AuthProps){
    const [postInputs, setPostInputs] = useState<SignupInput>({
        name: "",
        email: "",
        password: ""
    });
    const navigate = useNavigate()

    const body = type === "signup" ? postInputs :
    {   
        name: postInputs.name,
        email: postInputs.email,
        password: postInputs.password
    }

    async function sendRequest() {
        try{
            const response = await axios.post(
                `${BACKEND_URL}/api/v1/user/${type}`,
                body
            );

            const jwt = response.data.jwt;
            localStorage.setItem("token", jwt);

            navigate("/blogs");
            
        }catch (e) {
        if (axios.isAxiosError(e)) {
            console.log(e.response?.data);
        } else {
            console.error(e);
        }
    }
    }

    return(
        <div className = "h-screen flex justify-center flex-col">
            <div className = "flex justify-center text-center">
                <div className = "w-full max-w-md px-6 sm:px-10">
                    {type === "signup" ? <div className = "text-3xl font-extrabold">
                        Create an account
                    </div> : 
                    <div className = "text-xl font-extrabold">
                        Enter your username and password
                    </div>}

                    <div className = "text-center">
                        Already have an account ? 
                        <Link className = "pl-2 underline" to = {type === "signin" ? "/signup":"/signin"}> 
                            {type === "signup" ? "Sign in":"Sign up"}
                        </Link>
                    </div>

                    <div className="mt-6 space-y-5">
                        {type === "signup" ? <LabelledInput label = "Name" placeholder = "Sri" onChange={(e) => {
                            setPostInputs({
                                ...postInputs,
                                name: e.target.value
                            })
                        }}/> : null}

                        <LabelledInput label = "Email" placeholder = "srivenkmani@gmail.com" onChange={(e) => {
                            setPostInputs({
                                ...postInputs,
                                email: e.target.value
                            })
                        }}/>

                        <LabelledInput label = "Password" type = "password" placeholder = "123dae@#$" onChange={(e) => {
                            setPostInputs({
                                ...postInputs,
                                password: e.target.value
                            })
                        }}/>
                    </div>
                    
                    <button onClick = {sendRequest} 
                    className=" w-full mt-10 bg-black hover:bg-gray-800  text-white 
                    font-bold py-2 px-4 border border-blue-700 rounded">
                        {type === "signup" ? "signup":"Sign IN"}
                    </button>
                </div>
            </div>
        </div>
    )
} 

interface labelledInputType{
    label: string;
    placeholder: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    type?: string
}

function LabelledInput({ label, placeholder, onChange, type }: labelledInputType) {
    return (
        <div>
            <label className = "block mb-2 text-sm font-bold text-black text-left">{label}</label>
            <input
                className = "bg-gray-50 border border-gray-600 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                placeholder={placeholder}
                type = {type || "text"}
                onChange = {onChange}
            />
        </div>
    );
}