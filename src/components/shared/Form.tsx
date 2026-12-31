import { ChangeEventHandler, FormEvent, HTMLInputTypeAttribute, ReactNode, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const inputClass = `
  h-12 w-full rounded-md border border-[#dce5de] bg-white px-4 text-[13px] text-[#20372e]
  outline-none transition placeholder:text-[#a0ada5] focus:border-[#07513e] focus:ring-2
  focus:ring-[#d8eee0]
`;

type HeaderProps = {
  id?: string;
  icon?: ReactNode;
  title?: string;
  subtitle?: string;
};

const Header = ({ id, icon, title, subtitle }: HeaderProps) => {
  return (
    <div className='mb-7'>
      <span className='mb-4 grid h-11 w-11 place-items-center rounded-lg bg-[#e5f3e9] text-[#07513e]'>
        {icon}
      </span>
      { title &&
        <h2
          id={id}
          className='font-display! text-[27px]! font-medium! tracking-[-0.02em]'
        >
          {title}
        </h2>
      }
      { subtitle && <p className='mt-2 text-[13px] leading-6 text-[#718078]'>
          {subtitle}
        </p>
      }
    </div>
  );
};

type FooterProps = {
  children?: ReactNode;
};

const Footer = ({ children }: FooterProps) => {
  return (
    <p className='mt-6 flex items-center justify-center gap-2 text-[11px] text-[#718078]'>
      {children}
    </p>
  );
};

type InputEmailProps = {
  autoComplete?: string;
  htmlFor?: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  type?: HTMLInputTypeAttribute,
}

const InputEmail = ({
  required,
  autoComplete = 'email',
  htmlFor = 'email',
  label = 'Correo electrónico',
  placeholder = 'tu@correo.com'
}: InputEmailProps) => {
  return (
    <div>
      <label htmlFor={htmlFor} className='mb-2 block text-xs font-bold'>
        {label}
      </label>
      <div className='relative'>
        <input
          id={htmlFor}
          name={htmlFor}
          type='email'
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          className={inputClass}
        />
      </div>
    </div>
  );
};

type InputTextProps = {
  autoComplete?: string;
  htmlFor?: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
};

const InputText = ({
  autoComplete,
  htmlFor,
  label,
  placeholder,
  required
}: InputTextProps) => {
  return (
    <div>
      <label htmlFor={htmlFor} className='mb-2 block text-xs font-bold'>
        {label}
      </label>
      <div className='relative'>
        <input
          id={htmlFor}
          name={htmlFor}
          type='text'
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          className={inputClass}
        />
      </div>
    </div>
  );
}

type InputPasswordProps = {
  ariaDescribedBy?: string;
  autoComplete?: string;
  hint?: string;
  htmlFor?: string;
  label?: string;
  minLength?: number;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onPasswordVisibilityChange?: (visible: boolean) => void;
  placeholder?: string;
  required?: boolean;
  showPasswordToggle?: boolean;
  value?: string;
}

const InputPassword = ({
  hint,
  minLength,
  onChange,
  value,
  autoComplete = 'new-password',
  htmlFor = 'password',
  label = 'Contraseña',
  placeholder = 'Ingresa tu contraseña',
  showPasswordToggle = true
}: InputPasswordProps) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const inputType = showPassword ? 'text' : 'password';

  return (
    <div>
      <label htmlFor={htmlFor} className='mb-2 block text-xs font-bold'>
        {label}
      </label>
      <div className='relative'>
        <input
          id={htmlFor}
          name={htmlFor}
          type={inputType}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required
          className={`${inputClass} pr-12`}
          aria-describedby='password-hint'
          minLength={minLength}
          value={value}
          onChange={onChange}
        />
        {showPasswordToggle && (
          <button
            type='button'
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            aria-pressed={showPassword}
            className='absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-md text-[#718078] hover:text-[#07513e] focus-visible:outline-2 focus-visible:outline-[#07513e]'
            onClick={() => {
              const visible = !showPassword;
              setShowPassword(visible);
            }}
          >
            {showPassword ? (
              <EyeOff size={17} aria-hidden='true' />
            ) : (
              <Eye size={17} aria-hidden='true' />
            )}
          </button>
        )}
      </div>
      {hint && (
        <p id='password-hint' className='mt-2 text-[11px] text-[#718078]'>
          {hint}
        </p>
      )}
    </div>
  );
};

type SubmitProps = {
  children?: ReactNode;
  disabled?: boolean;
}

const Submit = ({ children, disabled }: SubmitProps) => {
  return (
    <button
      type='submit'
      disabled={disabled}
      className='flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#07513e] text-[13px] font-bold text-white transition-colors hover:bg-[#0b654c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07513e] disabled:cursor-wait disabled:opacity-70'
    >
      {children}
    </button>
  );
};

type FormProps = {
  onSubmit: (data: Record<string, any>) => void;
  children?: ReactNode;
};

function Form({ children, onSubmit }: FormProps) {
  const onSubmitHandler = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    let data: Record<string, any> = {};

    for (let key of formData.keys()) {
      data[key] = formData.get(key);
    }

    onSubmit(data);
  };

  return (
    <form onSubmit={onSubmitHandler} className='space-y-5'>
      {children}
    </form>
  );
}

Form.Footer = Footer;
Form.Header = Header;
Form.Submit = Submit;
Form.Input = {
  Email: InputEmail,
  Password: InputPassword,
  Text: InputText
}

export { Form };