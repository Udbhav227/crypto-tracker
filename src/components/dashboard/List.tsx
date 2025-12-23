import React, { useState } from "react";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUp";
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDown";
import { Tooltip } from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { IconButton } from "@mui/material";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import { addToWatchlist } from "../../functions/addToWatchlist";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { hasBeenAdded } from "../../functions/hasBeenAdded";
import { removeFromWatchlist } from "../../functions/removeFromWatchlist";
import styled from "@emotion/styled";

interface ListProps {
  coin: any; // Ideally define Coin interface
  delay: number;
  isWatchlistPage?: boolean;
}

const ListRow = styled(motion.tr)<{ isRed?: boolean }>`
  border-bottom: 1px solid var(--darkgrey);
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background-color: var(--darkgrey);
    border-left: 4px solid
      ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  }
`;

const TdImg = styled.td`
  width: 4rem;
  padding: 1.5rem 1rem;

  & img {
    height: 3rem;
    width: 3rem;
    border-radius: 50%;
    object-fit: cover;
  }

  @media only screen and (max-width: 600px) {
    padding: 1rem 0.5rem;
    width: 3rem;
    & img {
      height: 2.5rem;
      width: 2.5rem;
    }
  }
`;

const TdInfo = styled.td`
  text-align: left;
`;

const CoinSymbol = styled.p`
  font-size: 1.1rem;
  color: var(--white);
  font-weight: 700;
  text-transform: uppercase;
  margin: 0;

  @media only screen and (max-width: 600px) {
    font-size: 0.9rem;
  }
`;

const CoinName = styled.p`
  font-size: 0.9rem;
  color: var(--grey);
  text-transform: capitalize;
  margin: 0;
  font-weight: 500;

  @media only screen and (max-width: 600px) {
    font-size: 0.75rem;
  }
`;

const TdPriceChip = styled.td`
  text-align: left;

  @media only screen and (max-width: 800px) {
    /* Hide on tablet/mobile if needed, based on original logic usually responsive layout hides columns */
  }
`;

const PriceChip = styled.div<{ isRed?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  border-radius: 2rem;
  border: 1px solid ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  font-weight: 600;
  font-size: 0.9rem;

  &:hover {
    background-color: ${(props) =>
      props.isRed ? "var(--red)" : "var(--green)"};
    color: var(--white);
    transition: all 0.2s;
  }

  @media only screen and (max-width: 800px) {
    padding: 0.3rem 0.8rem;
    font-size: 0.8rem;
  }
`;

const TrendIcon = styled.div`
  display: flex;
  align-items: center;
`;

const TdPrice = styled.td`
  width: 15%;
`;

const CoinPrice = styled.h3<{ isRed?: boolean }>`
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  text-align: right; /* Financial data often better right aligned */
`;

const TdVolCap = styled.td`
  text-align: right;
  width: 15%;

  @media only screen and (max-width: 800px) {
    display: none;
  }
`;

const SecondaryText = styled.p`
  font-size: 1rem;
  color: var(--white);
  margin: 0;
  font-weight: 500;
`;

const TdActions = styled.td`
  width: 5%;
  text-align: center;
`;

function List({ coin, delay, isWatchlistPage }: ListProps) {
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
    <Link
      to={`/coin/${coin.id}`}
      style={{
        width: "100%",
        display: isWatchlistPage && !added ? "none" : "contents",
      }}
    >
      <ListRow
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay }}
        isRed={isRed}
        style={{ display: isWatchlistPage && !added ? "none" : "table-row" }}
      >
        <TdImg>
          <Tooltip title="Coin Logo" placement="bottom-start">
            <img src={coin.image} alt="coin-logo" />
          </Tooltip>
        </TdImg>

        <TdInfo>
          <Tooltip title="Symbol & Name" placement="bottom-start">
            <div>
              <CoinSymbol>{coin.symbol}</CoinSymbol>
              <CoinName>{coin.name}</CoinName>
            </div>
          </Tooltip>
        </TdInfo>

        <TdPriceChip>
          <Tooltip title="Price Change in 24h" placement="bottom-start">
            <PriceChip isRed={isRed}>
              <span>{coin.price_change_percentage_24h.toFixed(2)}%</span>
              <TrendIcon>
                {isRed ? (
                  <TrendingDownRoundedIcon fontSize="small" />
                ) : (
                  <TrendingUpRoundedIcon fontSize="small" />
                )}
              </TrendIcon>
            </PriceChip>
          </Tooltip>
        </TdPriceChip>

        <TdPrice>
          <Tooltip title="Current Price" placement="bottom">
            <CoinPrice isRed={isRed}>
              ${coin.current_price.toLocaleString()}
            </CoinPrice>
          </Tooltip>
        </TdPrice>

        <TdVolCap>
          <Tooltip title="Total Volume" placement="bottom">
            <SecondaryText>{coin.total_volume.toLocaleString()}</SecondaryText>
          </Tooltip>
        </TdVolCap>

        <TdVolCap>
          <Tooltip title="Market Cap" placement="bottom">
            <SecondaryText>${coin.market_cap.toLocaleString()}</SecondaryText>
          </Tooltip>
        </TdVolCap>

        <TdActions>
          <Tooltip
            title={added ? "Remove from Watchlist" : "Add to Watchlist"}
            placement="bottom"
          >
            <IconButton onClick={handleWatchlist}>
              {added ? (
                <StarRoundedIcon
                  sx={{
                    color: isRed ? "var(--red)" : "var(--green)",
                    fontSize: "1.5rem",
                  }}
                />
              ) : (
                <StarBorderRoundedIcon
                  sx={{
                    color: isRed ? "var(--red)" : "var(--green)",
                    fontSize: "1.5rem",
                  }}
                />
              )}
            </IconButton>
          </Tooltip>
        </TdActions>
      </ListRow>
    </Link>
  );
}

export default List;
