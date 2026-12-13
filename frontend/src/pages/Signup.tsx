import Quote from "../components/Quote"
import Auth from "../components/Auth"
export default function SignUp(){
    return(
        <div className = "grid grid-cols-1 lg:grid-cols-2">
            <div className = "lg:border-r lg:border-slate-300">
                <Auth type = "signup"/>
            </div>
            <div className = "hidden lg:block">
                <Quote />
            </div>
            
        </div>
    )
} 