import React, { useState } from "react";
import styled from "@emotion/styled";

interface CoinInfoProps {
  heading: string;
  desc: string;
}

const CoinInfoWrapper = styled.div`
  display: block;
  width: 90%;
  background-color: var(--darkgrey);
  margin: 1.5rem auto;
  border-radius: 0.8rem;
  padding: 1rem 0.5rem;
`;

const CoinInfoHeading = styled.h2`
  padding: 1rem;
`;

const CoinInfoDesc = styled.p`
  padding: 0 1rem;
  padding-bottom: 1rem;
  cursor: pointer;

  & a {
    text-decoration: underline !important;
  }

  @media only screen and (max-width: 1000px) {
    font-size: 0.7rem;
  }

  @media only screen and (max-width: 600px) {
    font-size: 0.6rem;
  }
`;

function CoinInfo({ heading, desc }: CoinInfoProps) {
  const shortDesc =
    desc.slice(0, 200) +
    "<span style = 'color:var(--grey)'> Read more... </span>";
  const longDesc =
    desc + "<span style = 'color:var(--grey)'> Read less... </span>";

  const [flag, setFlag] = useState(false);

  // Note: .grey-wrapper is global css. We can stick to using the existing global class or make a styled component version locally if we want encapsulation.
  // The 'grey-wrapper' class is defined in index.css.
  // The plan said "Incorporate CoinInfo.css". CoinInfo.css doesn't define grey-wrapper.
  // So we should probably keep using the global class for container if it is widely used, or define it locally to be safe.
  // The user prompt said "instead of separate css file use styled component in the tsx file itself".
  // If we replace the div with a styled component but keep the className "grey-wrapper", it gets styles from index.css.
  // However, `CoinInfoWrapper` defined above replicates `grey-wrapper` logic if we want to isolate it.
  // Let's use the `grey-wrapper` class from index.css for consistency with other components unless we want to fully remove global CSS dependency.
  // But wait, the task is about removing specific component css files.
  // `CoinInfo.css` had `.coin-info-desc` and `.coin-info-heading`.
  // So we replace those. The wrapper `grey-wrapper` is global. Keep it global or use styled component?
  // Let's keep `className="grey-wrapper"` on a styled div or just a regular div and only styling the inner parts that were in CoinInfo.css.
  // Actually, let's keep it simple and just style the parts that came from CoinInfo.css.

  return (
    <div className="grey-wrapper">
      <CoinInfoHeading>{heading}</CoinInfoHeading>
      {desc.length > 200 ? (
        <CoinInfoDesc
          onClick={() => setFlag(!flag)}
          dangerouslySetInnerHTML={{ __html: !flag ? shortDesc : longDesc }}
        />
      ) : (
        <CoinInfoDesc dangerouslySetInnerHTML={{ __html: desc }} />
      )}
    </div>
  );
}

export default CoinInfo;
