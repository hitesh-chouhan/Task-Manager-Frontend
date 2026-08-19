import {useState} from "react"
import api from "../api/axios";
import {useNavigate} from "react-router-dom"

function Signup(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState();
    const navigate = useNavigate()
    const [error, setError] = useState("")

    async function handleSubmit(e){
        e.preventDefault();

        try {
            const response = await api.post("/auth/signup", {email, password})
            navigate("/login")
        } catch (error) {
            setError(error?.response?.data?.message || "Signup Failed")
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <input type="text" value = {email} onChange={(e)=>setEmail(e.target.value) } style={{ border: "2px solid red", color: "white", background: "white" }} />
            <input type="text" value = {password} onChange={(e)=>setPassword(e.target.value)} />
            {error && <p style={{color:red}}>{error}</p>}
            <button type="submit">signup</button>
        </form>
    )
}

export default Signup;