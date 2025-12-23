import React from "react";
import styled from "@emotion/styled";

interface ShareButtonProps {
  text: string;
  outLined?: boolean;
  onClick: () => void;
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

const ShareButton = ({ text, outLined, onClick }: ShareButtonProps) => {
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          text: text,
          url: window.location.href,
        });
      } else {
        console.log("Web Share API not supported");
        // Provide fallback behavior
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  return (
    <StyledButton
      outLined={outLined}
      onClick={() => {
        handleShare();
        onClick();
      }}
    >
      {text}
    </StyledButton>
  );
};

export default ShareButton;
