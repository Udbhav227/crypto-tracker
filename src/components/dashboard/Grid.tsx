import React, { useState } from "react";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUp";
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDown";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { IconButton } from "@mui/material";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import { addToWatchlist } from "../../functions/addToWatchlist";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { hasBeenAdded } from "../../functions/hasBeenAdded";
import { removeFromWatchlist } from "../../functions/removeFromWatchlist";
import styled from "@emotion/styled";

interface GridProps {
  coin: any; // Ideally define Coin interface
  delay: number;
  isWatchlistPage?: boolean;
}

const GridContainer = styled(motion.div)<{ isRed?: boolean }>`
  width: 250px;
  height: auto;
  background-color: var(--darkgrey);
  border-radius: 1rem;
  padding: 2rem;
  border: 2px solid var(--darkgrey);
  cursor: pointer;

  &:hover {
    border-color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
    transition: all 0.3s;
  }
`;

const InfoFlex = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
`;

const CoinInfoFlex = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const CoinImage = styled.img`
  height: 3.5rem;
  width: 3.5rem;
  object-fit: cover;
  border-radius: 50%;
`;

const CoinNameFlex = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 0.25rem;
`;

const CoinSymbol = styled.p`
  font-size: 1.2rem;
  color: var(--white);
  font-weight: 600;
  text-transform: uppercase;
  margin: 0;
`;

const CoinName = styled.p`
  font-size: 1rem;
  color: var(--grey);
  text-transform: capitalize;
  margin: 0;
`;

const PriceChip = styled.div<{ isRed?: boolean }>`
  min-width: 4rem;
  text-align: center;
  padding: 0.5rem 1rem;
  border: 2px solid ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  border-radius: 3rem;
  font-weight: 600;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};

  &:hover {
    background-color: ${(props) =>
      props.isRed ? "var(--red)" : "var(--green)"};
    color: var(--white);
    transition: all 0.3s;
  }
`;

const StyledTrendingUp = styled(TrendingUpRoundedIcon)`
  padding: 0.5rem;
  border: 2px solid var(--green);
  border-radius: 3rem;
  font-weight: 600;
  color: var(--green);

  &:hover {
    background-color: var(--green);
    color: var(--white);
    transition: all 0.3s;
  }
`;

const StyledTrendingDown = styled(TrendingDownRoundedIcon)`
  padding: 0.5rem;
  border: 2px solid var(--red);
  border-radius: 3rem;
  font-weight: 600;
  color: var(--red);

  &:hover {
    background-color: var(--red);
    color: var(--white);
    transition: all 0.3s;
  }
`;

const CoinPrice = styled.h1<{ isRed?: boolean }>`
  font-size: 1.3rem;
  font-weight: 600;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  text-align: left;
`;

const CoinStats = styled.p`
  font-size: 1rem;
  color: var(--grey);
  font-weight: 600;
  text-align: left;
`;

const CoinVolume = styled.span`
  color: var(
    --grey
  ); /* Inherits or specified? Original css said coin-total_volume didn't have specific style but span usually inherit. Checking css: .coin-total_volume has no rules on its own in Grid.css? Wait, checking global or other file? In Grid.css: .coin-total_volume wasn't explicitly defined, just used in HTML. Ah, "coin-total_volume" is used in List.css/Grid.css but Grid.css doesn't show it. Wait, lines 101, 108 in Grid.tsx use className="coin-total_volume". Grid.css has .coin-name-2 which wraps it. */
`;

const WatchlistIcon = styled(StarRoundedIcon)<{ isRed?: boolean }>`
  padding: 0.5rem;
  display: block;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  font-size: 2rem !important;
  margin-left: auto;
  border: 2px solid ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  border-radius: 3rem;
  font-weight: 600;

  &:hover {
    background-color: ${(props) =>
      props.isRed ? "var(--red) !important" : "var(--green)"};
    color: var(--white);
    transition: all 0.3s;
  }

  @media only screen and (max-width: 800px) {
    font-size: 1rem !important;
    padding: 0.35rem;
  }
`;

const WatchlistBorderIcon = styled(StarBorderRoundedIcon)<{ isRed?: boolean }>`
  padding: 0.5rem;
  display: block;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  font-size: 2rem !important;
  margin-left: auto;
  border: 2px solid ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  border-radius: 3rem;
  font-weight: 600;

  &:hover {
    background-color: ${(props) =>
      props.isRed ? "var(--red) !important" : "var(--green)"};
    color: var(--white);
    transition: all 0.3s;
  }

  @media only screen and (max-width: 800px) {
    font-size: 1rem !important;
    padding: 0.35rem;
  }
`;

function Grid({ coin, delay, isWatchlistPage }: GridProps) {
  const [added, setAdded] = useState(hasBeenAdded(coin.id));
  const isRed = coin.price_change_percentage_24h < 0;

  return (
    <Link to={`/coin/${coin.id}`}>
      <GridContainer
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: delay }}
        isRed={isRed}
        style={{ display: isWatchlistPage && !added ? "none" : "block" }}
      >
        <InfoFlex>
          <CoinInfoFlex>
            <CoinImage src={coin.image} alt="coin-logo" />
            <CoinNameFlex>
              <CoinSymbol>{coin.symbol}</CoinSymbol>
              <CoinName>{coin.name}</CoinName>
            </CoinNameFlex>
          </CoinInfoFlex>
          <IconButton
            onClick={(e) => {
              e.preventDefault();
              if (added) {
                removeFromWatchlist(coin.id);
                setAdded(false);
              } else {
                addToWatchlist(coin.id);
                setAdded(true);
              }
            }}
          >
            {added ? (
              <WatchlistIcon isRed={isRed} />
            ) : (
              <WatchlistBorderIcon isRed={isRed} />
            )}
          </IconButton>
        </InfoFlex>

        {coin.price_change_percentage_24h >= 0 ? (
          <CoinInfoFlex>
            <PriceChip>
              {coin.price_change_percentage_24h.toFixed(2)}%
            </PriceChip>
            <StyledTrendingUp />
          </CoinInfoFlex>
        ) : (
          <CoinInfoFlex>
            <PriceChip isRed>
              {coin.price_change_percentage_24h.toFixed(2)}%
            </PriceChip>
            <StyledTrendingDown />
          </CoinInfoFlex>
        )}
        <CoinPrice isRed={isRed}>
          ${coin.current_price.toLocaleString()}
        </CoinPrice>
        <CoinStats>
          Total Volume:{" "}
          <CoinVolume> ₹{coin.total_volume.toLocaleString()}</CoinVolume>
        </CoinStats>
        <CoinStats>
          Market Cap:{" "}
          <CoinVolume> ₹{coin.market_cap.toLocaleString()}</CoinVolume>
        </CoinStats>
      </GridContainer>
    </Link>
  );
}

export default Grid;
