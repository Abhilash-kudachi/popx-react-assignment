import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="formContainer">
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <InputField
          label="Email Address"
          type="email"
          placeholder="Enter email address"
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Enter password"
        />

        <Button
          text="Login"
          bgColor="#CBCBCB"
          textColor="#fff"
          onClick={() => navigate("/profile")}
        />
      </div>
    </div>
  );
}

export default Login;