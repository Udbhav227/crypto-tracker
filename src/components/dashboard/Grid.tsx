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
  width: 300px;
  background-color: var(--darkgrey);
  border-radius: 1.5rem;
  padding: 2rem;
  border: 1px solid #333;
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
    box-shadow: 0 0 20px -10px ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
    transform: translateY(-5px);
    transition: all 0.3s ease;
  }
`;

const TopFlex = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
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
  gap: 0.2rem;
`;

const CoinSymbol = styled.p`
  font-size: 1.2rem;
  color: var(--white);
  font-weight: 700;
  text-transform: uppercase;
  margin: 0;
`;

const CoinName = styled.p`
  font-size: 0.9rem;
  color: var(--grey);
  text-transform: capitalize;
  margin: 0;
  font-weight: 500;
`;

const WatchlistIconBtn = styled.div`
  margin-left: auto;
`;

const PriceChipContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const PriceChip = styled.div<{ isRed?: boolean }>`
  padding: 0.4rem 1.2rem;
  border-radius: 2rem;
  border: 2px solid ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  font-weight: 600;
  font-size: 0.9rem;

  &:hover {
    background-color: ${(props) =>
      props.isRed ? "var(--red)" : "var(--green)"};
    color: var(--white);
    transition: all 0.2s;
  }
`;

const TrendIconWrapper = styled.div<{ isRed?: boolean }>`
  padding: 0.4rem;
  border-radius: 50%;
  border: 2px solid ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  display: flex;
  justify-content: center;
  align-items: center;

  &:hover {
    background-color: ${(props) =>
      props.isRed ? "var(--red)" : "var(--green)"};
    color: var(--white);
    transition: all 0.2s;
  }
`;

const CoinPrice = styled.h2<{ isRed?: boolean }>`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  margin: 0 0 1rem 0;
`;

const SecondaryInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const InfoText = styled.p`
  font-size: 0.85rem;
  color: var(--grey);
  margin: 0;
  font-weight: 500;

  & span {
    color: var(--white);
    font-weight: 600;
    margin-left: 0.3rem;
  }
`;

function Grid({ coin, delay, isWatchlistPage }: GridProps) {
  const [added, setAdded] = useState(hasBeenAdded(coin.id));
  const isRed = coin.price_change_percentage_24h < 0;

  const handleWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (added) {
      removeFromWatchlist(coin.id);
      setAdded(false);
    } else {
      addToWatchlist(coin.id);
      setAdded(true);
    }
  };

  return (
    <Link to={`/coin/${coin.id}`}>
      <GridContainer
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay }}
        isRed={isRed}
        style={{ display: isWatchlistPage && !added ? "none" : "block" }}
      >
        <TopFlex>
          <CoinImage src={coin.image} alt="coin-logo" />
          <CoinNameFlex>
            <CoinSymbol>{coin.symbol}</CoinSymbol>
            <CoinName>{coin.name}</CoinName>
          </CoinNameFlex>
          <WatchlistIconBtn>
            <IconButton onClick={handleWatchlist}>
              {added ? (
                <StarRoundedIcon
                  sx={{
                    color: isRed ? "var(--red)" : "var(--green)",
                    fontSize: "2rem",
                  }}
                />
              ) : (
                <StarBorderRoundedIcon
                  sx={{
                    color: isRed ? "var(--red)" : "var(--green)",
                    fontSize: "2rem",
                  }}
                />
              )}
            </IconButton>
          </WatchlistIconBtn>
        </TopFlex>

        <PriceChipContainer>
          <PriceChip isRed={isRed}>
            {coin.price_change_percentage_24h.toFixed(2)}%
          </PriceChip>
          <TrendIconWrapper isRed={isRed}>
            {isRed ? <TrendingDownRoundedIcon /> : <TrendingUpRoundedIcon />}
          </TrendIconWrapper>
        </PriceChipContainer>

        <CoinPrice isRed={isRed}>
          ${coin.current_price.toLocaleString()}
        </CoinPrice>

        <SecondaryInfo>
          <InfoText>
            Total Volume:<span>{coin.total_volume.toLocaleString()}</span>
          </InfoText>
          <InfoText>
            Market Cap:<span>{coin.market_cap.toLocaleString()}</span>
          </InfoText>
        </SecondaryInfo>
      </GridContainer>
    </Link>
  );
}

export default Grid;
