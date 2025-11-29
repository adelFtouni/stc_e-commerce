import { Link } from "react-router-dom";
import "./alreadyMember.css";

export const AlreadyMember: React.FC = () => {
  return (
    <div className="alreadyMemberContainer">
      <p className="alreadyMemberText">Already a member?</p>
      <Link to="/login" className="alreadyMemberLink">
        Login
      </Link>
    </div>
  );
};
