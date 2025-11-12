import { useDispatch } from "react-redux";
import { login } from "../features/authsSlice";
import { useNavigate } from "react-router-dom";


function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login({ name: "" }));
    navigate("/products");
  };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow text-center" style={{ maxWidth: "400px", width: "100%", borderRadius: "12px" }}>
        <img src="https://t3.ftcdn.net/jpg/04/54/09/98/360_F_454099801_32LqElT2W1vgRQ6YRsp3h2IsKQxTCnaG.jpg" alt="login"className="img-fluid mb-3" style={{ maxHeight: "180px", objectFit: "cover", borderRadius:"5px"}}/>
        <h3 className="mb-3">Welcome Back !</h3>
        <p className="text-muted small">Login to continue shopping with <b>subi-cart</b></p>
        <button className="btn w-100 mb-3 login" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginPage;