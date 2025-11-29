import './button.css';

interface ButtonProps {
  text: string;
  onClick?: () => void;
}   

export const Button: React.FC<ButtonProps> = ({ text, onClick }) => {
  return (
    <button className="myButton" onClick={onClick}>
        {text}  
    </button>
  );
}