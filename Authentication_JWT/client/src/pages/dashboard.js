import {useEffect} from 'react';
import API from '../api';
import { useNavigate } from "react-router-dom";

function Dashboard(){

    const navigate = useNavigate();

    useEffect(() => {
        API.get("/auth/profile")
        .then(res => console.log(res.data))
        .catch(() => {
            alert("Unauthorized");
            localStorage.removeItem('token');
            navigate("/");
        });
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };


    return(
        <div>
              <h2>Dashboard</h2>
              <button onClick={logout}>Logout</button>
        </div>
    );
}

export default Dashboard;