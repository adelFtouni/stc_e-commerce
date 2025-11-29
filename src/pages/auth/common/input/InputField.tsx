
import './inputField.css'

interface InputFieldProps {
  placeholder: string;
  type: "text" | "number" | "email" | "password" | "tel";
}

export const InputField: React.FC<InputFieldProps> = ({ placeholder, type }) => {
  return (
    <div className="myInput">
      <label htmlFor="inputField">{placeholder}</label>
      <input id="inputField" type={type} placeholder={placeholder} />
    </div>
  )
}
