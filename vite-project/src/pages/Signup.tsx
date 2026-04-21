import {useState}  from "react";
import {api} from "../services/api";

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleSignup = async () => {
        await api.post("/auth/signup", {name, email, password});
        alert("Signup successful! Please login."); 
    };


return (
<>
<h2>Signup Page</h2>
<input placeholder="name" type="text" onChange={e => setName(e.target.value)} />  
<input placeholder="Email"  onChange={(e) => setEmail(e.target.value)} />
    <input type = "password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
  
</>
);
export default Signup;