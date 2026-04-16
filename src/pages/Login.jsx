import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const login = () => {
    localStorage.setItem("login", true);
    navigate("/dashboard");
  };

  return (
    <div>
      <h1>Login</h1>
      <button onClick={login}>Login Now</button>
    </div>
  );
}

export default Login;