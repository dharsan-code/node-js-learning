import {useState} from "react";
import API from '../api';
import { useNavigate } from 'react-router-dom';

function Register(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        try{
            await API.post("/auth/register", {name, email, password});
            alert("Register successfully");
            navigate("/login");
        }catch(error){
            alert("Register failed!");
        }
    }


    return (
        <div>
            <h2>Register</h2>
            <input placeholder="Name" type="name" onChange={(e) => setName(e.target.value)} /><br></br>
           <input placeholder="Email" type="email" onChange={(e) => setEmail(e.target.value)} /><br></br>
           <input placeholder='Password' type="password" onChange={(e) => setPassword(e.target.value)} /><br></br>
           <button onClick={handleRegister}>Register</button>
        </div>
    );
}

export default Register;