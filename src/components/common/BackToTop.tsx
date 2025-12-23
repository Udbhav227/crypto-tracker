import React, { useEffect } from "react";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import styled from "@emotion/styled";

const BackToTopButton = styled.div`
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 3rem;
  height: 3rem;
  border: 2px solid var(--primary);
  border-radius: 50%;
  margin: 1.5rem;
  cursor: pointer;

  &:hover {
    color: var(--white);
    background-color: var(--primary);
    transition: all 0.3s;
  }
`;

function BackToTop() {
  // When the user scrolls down 20px from the top of the document, show the button
  useEffect(() => {
    const mybutton = document.getElementById("myBtn");

    function scrollFunction() {
      if (mybutton) {
        if (
          document.body.scrollTop > 20 ||
          document.documentElement.scrollTop > 20
        ) {
          mybutton.style.display = "flex";
        } else {
          mybutton.style.display = "none";
        }
      }
    }

    window.onscroll = function () {
      scrollFunction();
    };

    return () => {
      window.onscroll = null;
    };
  }, []);

  // When the user clicks on the button, scroll to the top of the document
  function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }
  return (
    <BackToTopButton id="myBtn" onClick={() => topFunction()}>
      <ArrowUpwardRoundedIcon style={{ color: "var(--white" }} />
    </BackToTopButton>
  );
}

export default BackToTop;
