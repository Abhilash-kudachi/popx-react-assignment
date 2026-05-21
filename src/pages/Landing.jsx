import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="bottomContent">
        <h1>Welcome to PopX</h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <Button
          text="Create Account"
          bgColor="#6C25FF"
          textColor="#fff"
          onClick={() => navigate("/signup")}
        />

        <Button
          text="Already Registered? Login"
          bgColor="#cebafb"
          textColor="#000"
          onClick={() => navigate("/login")}
        />
      </div>
    </div>
  );
}

export default Landing;