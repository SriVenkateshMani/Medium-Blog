import type { ChangeEvent } from "react";
import { Link } from "react-router";
import { useState } from "react";
import type { SignupInput } from "@srivenkateshmani/medium-common";

export default function Auth(){
    const [postInputs, setPostInputs] = useState<SignupInput>({
        name: "",
        email: "",
        password: ""
    });

    return(
        <div className = "h-screen flex justify-center flex-col">
            <div className = "flex justify-center text-center">
                <div className = "w-full max-w-md px-6 sm:px-10">
                    <div className = "text-3xl font-extrabold">
                        Create an account
                    </div>

                    <div className = "text-center">
                        Already have an account ? 
                        <Link className = "pl-2 underline" to = "/signin"> Login</Link>
                    </div>

                    <div className="mt-6 space-y-5">
                        <LabelledInput label = "Name" placeholder = "Sri" onChange={(e) => {
                            setPostInputs({
                                ...postInputs,
                                name: e.target.value
                            })
                        }}/>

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

function LabelledInput({ label, placeholder, onChange, type}: labelledInputType) {
    return (
        <div>
            <label className = "block mb-2 text-sm font-bold text-black text-left">{label}</label>
            <input
                className = "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                placeholder={placeholder}
                type = {type || "text"}
                onChange = {onChange}
            />
        </div>
    );
}