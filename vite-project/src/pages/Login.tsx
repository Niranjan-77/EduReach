import {useState}  from "react";
import {api} from "../services/api";
import {useNavigate} from "react-router-dom"; 
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    
    const handleLogin = async () => {
        const res = await api.post("/login", {email, password});
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");

    };


return (
    <>
    <h2>Login Page</h2>;
    <input placeholder="Email"  onChange={(e) => setEmail(e.target.value)} />
    <input type = "password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
    </>
);
};
export default Login;