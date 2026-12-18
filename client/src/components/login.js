import { useNavigate } from 'react-router-dom';
import { useState } from "react";

function Login(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    props.setUserId(101);

  navigate('/studentdashboard');

  };

  return (
    <div>
      <h1>Smart Study Planner</h1>
      <h2>Student Login</h2>

      <form class="basic-form" onSubmit={handleSubmit}>
         <label> Email</label>
         <input type="text" value={email} onChange={(event) => setEmail(event.target.value)}/>
         <br/>
         <label> Password</label>
         <input type="password" value={password} onChange={(event) => setPassword(event.target.value)}/>
         <br/>
      
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;