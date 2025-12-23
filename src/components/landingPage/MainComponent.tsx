import React from "react";
import Button from "../common/Button";
import phone from "../../assets/phone.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ShareButton from "../common/ShareButton";
import styled from "@emotion/styled";

const MainComponentWrapper = styled.div``;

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
  font-size: 6rem;
  margin: 0;
  color: var(--white);
  font-weight: 700;

  &:hover {
    color: var(--primary);
    transition: all 0.3s;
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
    font-weight: 600;
    text-align: center;
  }
`;

const RealTimeHeading = styled(motion.h1)`
  font-size: 6rem;
  margin: 0;
  color: var(--primary);
  font-weight: 700;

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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Track Crypto
          </TrackCryptoHeading>
          <RealTimeHeading
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            Real Time.
          </RealTimeHeading>
          <InfoText
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            Track crypto through a public api in real time. Visit the dashboard
            to do so!
          </InfoText>
          <BtnFlex
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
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
            initial={{ y: -10 }}
            animate={{ y: 10 }}
            transition={{
              type: "tween",
              repeatType: "mirror",
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </RightComponent>
      </FlexInfo>
    </MainComponentWrapper>
  );
}

export default MainComponent;
