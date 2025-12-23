import React from "react";
import Button from "../common/Button";
import phone from "../../assets/phone.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ShareButton from "../common/ShareButton";
import styled from "@emotion/styled";

// Components
const MainComponentWrapper = styled.div`
  /* No specific styles returned for .mainComponent in previous file view, usually empty or used for referencing? */
  /* Re-checking CSS file view... no .mainComponent rule found in lines 1-119 shown. */
`;

const FlexInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0.5rem 5rem;
  margin: 0 2rem;

  @media only screen and (max-width: 900px) {
    flex-direction: column;
    align-items: center;
  }
`;

const LeftComponent = styled.div`
  /* No specific rule for .left-component in css view. Likely default div behavior. */
`;

const RightComponent = styled.div`
  width: 50%;
  position: relative;
  padding: 1rem;

  & img {
    position: absolute;
    min-width: 350px;
    width: 500px;
    top: 0;
    right: 0;
  }

  @media only screen and (max-width: 1290px) {
    & img {
      min-width: 300px;
      width: 80%;
    }
  }

  @media only screen and (max-width: 900px) {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: auto;

    & img {
      margin-top: 2rem;
    }
  }

  @media only screen and (max-width: 500px) {
    width: 100%;
    right: -30%;
  }
`;

const TrackCryptoHeading = styled(motion.h1)`
  font-size: 6.5rem;
  margin: 0;
  color: var(--white);
  -webkit-text-stroke-width: 3px;
  -webkit-text-stroke-color: var(--white);

  &:hover {
    color: var(--black);
    -webkit-text-stroke-color: var(--white);
    transition: all 0.5s;
  }

  @media only screen and (max-width: 1290px) {
    font-size: 5rem;
  }

  @media only screen and (max-width: 1185px) {
    font-size: 4rem;
  }

  @media only screen and (max-width: 990px) {
    font-size: 3rem;
  }

  @media only screen and (max-width: 900px) {
    font-weight: 500;
    text-align: center;
  }
`;

const RealTimeHeading = styled(motion.h1)`
  font-size: 6.5rem;
  margin: 0;
  color: var(--primary);

  @media only screen and (max-width: 1290px) {
    font-size: 5rem;
  }

  @media only screen and (max-width: 1185px) {
    font-size: 4rem;
  }

  @media only screen and (max-width: 990px) {
    font-size: 3rem;
  }

  @media only screen and (max-width: 900px) {
    text-align: center;
  }
`;

const InfoText = styled(motion.p)`
  font-size: 1rem;
  color: var(--grey);

  @media only screen and (max-width: 900px) {
    text-align: center;
  }
`;

const BtnFlex = styled(motion.div)`
  display: flex;
  justify-content: flex-start;
  gap: 1.5rem;
  margin-top: 2rem;
  align-items: center;

  @media only screen and (max-width: 900px) {
    justify-content: center;
  }
`;

function MainComponent() {
  const MotionImg = motion.img as any;

  return (
    <MainComponentWrapper>
      <FlexInfo>
        <LeftComponent>
          <TrackCryptoHeading
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Track Crypto
          </TrackCryptoHeading>
          <RealTimeHeading
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Real Time.
          </RealTimeHeading>
          <InfoText
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
          >
            Track crypto through a public api in real time. Visit the dashboard
            to do so!
          </InfoText>
          <BtnFlex
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <Link to="/dashboard">
              <Button
                text={"Dashboard"}
                outLined={false}
                onClick={() => console.log("btn Clicked")}
              />
            </Link>
            <ShareButton
              text={"Share"}
              outLined={true}
              onClick={() => console.log("btn Clicked")}
            />
          </BtnFlex>
        </LeftComponent>
        <RightComponent>
          <MotionImg
            src={phone}
            initial={{ y: -15 }}
            animate={{ y: 15 }}
            transition={{
              type: "smooth",
              repeatType: "mirror",
              duration: 2,
              repeat: Infinity,
            }}
          />
        </RightComponent>
      </FlexInfo>
    </MainComponentWrapper>
  );
}

export default MainComponent;
