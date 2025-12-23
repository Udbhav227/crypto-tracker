import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import EmailIcon from "@mui/icons-material/Email";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import GitHubIcon from "@mui/icons-material/GitHub";
import { Link } from "react-router-dom";
import styled from "@emotion/styled";

const FooterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0rem 1.2rem;
  margin: 1.5rem;
  height: auto;
  border-radius: 0.75rem;
  background: linear-gradient(
    90deg,
    rgba(2, 0, 36, 1) 0%,
    rgba(31, 83, 198, 1) 0%,
    rgba(0, 212, 255, 1) 100%
  );
  background-size: 300% 300%;

  @media only screen and (max-width: 800px) {
    z-index: 1000;
    box-sizing: border-box;
    margin-top: 35vh;
  }
`;

const FooterLogo = styled.h2`
  cursor: pointer;

  @media only screen and (max-width: 800px) {
    font-size: 1rem;
  }
`;

// Removed unused SocialLinks

// Helper for styling icons - wrapping them might be cleaner,
// but we can target them via standard Emotion styling if we wrap or style the container.
// Alternatively, we can use the 'component' prop or styled(Icon) but we have multiple icons.
// A common pattern is styled.div or Link wrapper, but here the Links wrap the icons.
// We can style the Link or target the svg inside. Let's try styling a wrapper for consistency or just apply class via styled?
// Actually, `styled(GitHubIcon)` works but we have 5 different icons.
// Better approach: Style the container and target children, OR just style the Link?
// The original CSS targeted .social-link which was on the Icon itself.
// Let's create a styled wrapper for the Link or simply use a global style object for icons?
// No, let's make a StyledLink or target svg inside SocialLinks.

// Let's just create a shared style for the icons by wrapping them or targetting them via class?
// The prompt asked for styled components.
// We can use a simple styled component for the Link if we want, or just target svg in SocialLinks.
// Let's target svg in SocialLinks for simplicity.

const StyledSocialLinks = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1rem;

  & .social-link {
    color: var(--white);
    font-size: 2rem !important;
    transition: all 0.2s ease-in-out !important;

    &:hover {
      transform: scale(1.2);
    }

    @media only screen and (max-width: 800px) {
      font-size: 1rem !important;
    }
  }

  @media only screen and (max-width: 800px) {
    gap: 0.5rem;
  }
`;

function Footer() {
  function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }
  return (
    <FooterContainer>
      <FooterLogo className="logo" onClick={() => topFunction()}>
        CryptoTracker<span>.</span>
      </FooterLogo>
      <StyledSocialLinks>
        <Link to="https://github.com/misterKumar">
          <GitHubIcon className="social-link" />
        </Link>

        <Link to="https://www.facebook.com/profile.php?id=100017529060039">
          <FacebookIcon className="social-link" />
        </Link>

        <Link to="mailto:killisuneel@gmail.com">
          <EmailIcon className="social-link" />
        </Link>

        <Link to="/">
          <TwitterIcon className="social-link" />
        </Link>

        <Link to="/">
          <InstagramIcon className="social-link" />
        </Link>
      </StyledSocialLinks>
    </FooterContainer>
  );
}

export default Footer;
