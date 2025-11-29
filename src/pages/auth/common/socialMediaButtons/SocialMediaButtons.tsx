
import { FaGoogle, FaFacebook, FaApple, FaLinkedin } from "react-icons/fa";
import "./socialMediaButtons.css";
import GoogleLoginButton from "../google/GoogleLoginButton";

export const SocialLoginButtons: React.FC = () => {
  return (
    <div className="social-container">
      <button className="social-btn google">
        {/* <FaGoogle size={22} /> */}
      <GoogleLoginButton />
      </button>

      <button className="social-btn facebook">
        <FaFacebook size={22} />
      
      </button>

      <button className="social-btn apple">
        <FaApple size={22} />
        
      </button>

      <button className="social-btn linkedin">
        <FaLinkedin size={22} />
       
      </button>
    </div>
  );
};
