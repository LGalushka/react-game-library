import type { CSSProperties } from 'react';

interface ButtonProps {
  text: string;

  onClick: () => void;
  style?: CSSProperties;
  disabled?: boolean;
}

const Button = ({ text, onClick, style, disabled }: ButtonProps) => {
  return (
    <button onClick={onClick} style={style} disabled={disabled}>
      {text}
    </button>
  );
};

export default Button;
