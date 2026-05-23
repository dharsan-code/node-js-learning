import { useState } from "react";
import API from "../api";
import { useNavigate  } from "react-router-dom";


function Login(){

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        try{
            const res = await API.post("/auth/login", {email, password});

            localStorage.setItem('token', res.data.token);
            alert("Login successful!");
            navigate("/dashboard");
        } catch (error) {
            alert("Login failed!");
        }
    }

    return(
        <div>
           <h2>Login</h2>
           <input placeholder="Email" type="email" onChange={(e) => setEmail(e.target.value)} /><br></br>
           <input placeholder='Password' type="password" onChange={(e) => setPassword(e.target.value)} /><br></br>
           <button onClick={handleLogin}>Login</button>
        </div>
    );

}

export default Login;