// Form.tsx
import { inputsData } from '../../../../data/inputs/inputsData'
import { AlreadyMember } from '../alreadyMember/AlreadyMember';
import { Button } from '../button/Button';
import { SocialLoginButtons } from '../socialMediaButtons/SocialMediaButtons';
import './Form.css'

export interface FormProps {
  title: string;
}

export const Form: React.FC<FormProps> = ({ title }) => {
  return (
    <div className="myFormContainer">

      <h2 className="formTitle">{title}</h2>

      {inputsData.map((input) => (
        <div key={input.id} className="formGroup">
          <label htmlFor={input.id}>{input.label}</label>
          <input
            id={input.id}
            type={input.type}
            placeholder={input.placeholder}
            required={input.required}
          />
        </div>
      ))}
      <Button text={title} />
      <SocialLoginButtons />
      <AlreadyMember />
    </div>
  )
}
