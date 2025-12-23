import React from "react";
import styled from "@emotion/styled";

interface ButtonProps {
  text: string;
  onClick: () => void;
  outLined?: boolean;
}

const StyledButton = styled.button<{ outLined?: boolean }>`
  background-color: ${(props) =>
    props.outLined ? "var(--black)" : "var(--primary)"};
  color: var(--white);
  padding: 0.5rem 1.5rem;
  border-radius: 3rem;
  font-weight: 600;
  cursor: pointer;
  border: 2px solid var(--primary);
  text-align: center;
  min-width: 100px;
  text-transform: capitalize;

  &:hover {
    background-color: ${(props) =>
      props.outLined ? "var(--primary)" : "var(--primary)"};
    box-shadow: ${(props) =>
      props.outLined ? "none" : "5px 5px 10px #836fff80"};
    transition: all 0.3s;
  }
`;

function Button({ text, onClick, outLined }: ButtonProps) {
  return (
    <StyledButton outLined={outLined} onClick={() => onClick()}>
      {text}
    </StyledButton>
  );
}

export default Button;
