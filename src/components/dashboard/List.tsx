import React, { useState } from "react";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUp";
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDown";
import { Tooltip } from "@mui/material";
import { motion } from "framer-motion";
import { convertNumbers } from "../../functions/convertNumbers";
import { Link } from "react-router-dom";
import { IconButton } from "@mui/material";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { hasBeenAdded } from "../../functions/hasBeenAdded";
import { addToWatchlist } from "../../functions/addToWatchlist";
import { removeFromWatchlist } from "../../functions/removeFromWatchlist";
import styled from "@emotion/styled";

interface ListProps {
  coin: any;
  delay: number;
  isWatchlistPage?: boolean;
}

const ListRow = styled(motion.tr)`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 0.5rem;
  padding: 0.5rem;
  border-radius: 1rem;

  &:hover {
    background-color: var(--darkgrey);
    transition: all 0.3s;
  }

  & td {
    width: 18%;
  }

  @media only screen and (max-width: 800px) {
    margin-top: 1rem;
    width: 100%;
    gap: 0rem !important;
    padding: 0rem;
  }
`;

const TdImg = styled.td`
  width: min-content !important;

  & img {
    height: 3.5rem;
    width: 3.5rem;
    object-fit: cover;
    border-radius: 50%;
  }

  @media only screen and (max-width: 1000px) {
    & img {
      width: 2rem !important;
      height: 2rem !important;
    }
  }

  @media only screen and (max-width: 800px) {
    margin-right: 0.5rem;
  }
`;

const CoinSymbol = styled.p`
  font-size: 1.2rem;
  color: var(--white);
  font-weight: 600;
  text-transform: uppercase;
  margin: 0;

  @media only screen and (max-width: 800px) {
    font-size: 80% !important;
  }
`;

const CoinName = styled.p`
  font-size: 1rem;
  color: var(--grey);
  text-transform: capitalize;
  margin: 0;

  @media only screen and (max-width: 800px) {
    font-size: 80% !important;
  }
`;

const PriceChip = styled.div<{ isRed?: boolean }>`
  min-width: 4rem;
  text-align: center;
  padding: 0.5rem 1rem;
  border: 2px solid ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  border-radius: 3rem;
  font-weight: 600;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  display: flex;
  justify-content: center;
  align-items: center;

  &:hover {
    background-color: ${(props) =>
      props.isRed ? "var(--red)" : "var(--green)"};
    color: var(--white);
    transition: all 0.3s;
  }

  @media only screen and (max-width: 1000px) {
    min-width: 2rem !important;
    font-size: 0.6rem !important;
    border-width: 2px !important;
    padding: 0.25rem 0.5rem !important;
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

  @media only screen and (max-width: 1000px) {
    display: none !important;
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

  @media only screen and (max-width: 1000px) {
    display: none !important;
  }
`;

const CoinPriceDesktop = styled.p<{ isRed?: boolean }>`
  font-size: 1.3rem;
  font-weight: 600;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  text-align: left;

  @media only screen and (max-width: 800px) {
    display: none !important;
  }
`;

const CoinPriceMobile = styled.p<{ isRed?: boolean }>`
  display: none;
  font-weight: 600;
  color: ${(props) => (props.isRed ? "var(--red)" : "var(--green)")};
  text-align: left;

  @media only screen and (max-width: 800px) {
    display: block;
    font-size: 0.8rem !important;
    margin-right: 0.5rem;
  }
`;

const TdMktCap = styled.td`
  @media only screen and (max-width: 800px) {
    display: none !important;
  }
`;

const TdMobileCap = styled.td`
  display: none;
  @media only screen and (max-width: 800px) {
    display: block;
  }
`;

const CoinTotalVolume = styled.span`
  color: var(--grey);

  @media only screen and (max-width: 800px) {
    font-size: 80% !important;
  }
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
    padding: 0.35rem; /* Copied from Grid media query in prev file, checking if List.css differs */
    /* List.css doesn't explicitly style watchlist icon, it uses grid's or global? */
    /* Wait, List.css imports nothing but styles .list-row etc. */
    /* In refactored Grid.tsx, I defined WatchlistIcon. In List.tsx it was using className="watchlist-icon". */
    /* That class was in Grid.css! */
    /* So I need to replicate that style here too or share it. */
    /* Since we are removing CSS files, I must replicate it here. I'll copy the WatchlistIcon style from Grid.tsx above. */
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

const TdPriceChip = styled.td`
  @media only screen and (max-width: 400px) {
    display: none;
  }
`;

const CoinNameFlex = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 0.25rem;
`;

const InfoFlex = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0;
`;

function List({ coin, delay, isWatchlistPage }: ListProps) {
  const [added, setAdded] = useState(hasBeenAdded(coin.id));
  const isRed = coin.price_change_percentage_24h < 0;

  return (
    <Link to={`/coin/${coin.id}`}>
      <ListRow
        style={{ display: isWatchlistPage && !added ? "none" : "flex" }} // Should be flex as per CSS .list-row { display: flex }. Original used display: table-row because it was a tr, but CSS set it to flex. Wait, <tr style="display: flex"> is invalid HTML usually but might work with browser quirks. Styled component makes it a motion.tr.
        // Actually, if it's a tr, it should probably be inside a tbody/table. Tabs.tsx puts it in a <table>.
        // So display: flex on a tr might work if parent table allows.
        // But original CSS List.css says .list-row { display: flex; }.
        // Let's stick to flex to match CSS.
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: delay }}
      >
        <Tooltip title="Coin Logo" placement="bottom-start">
          <TdImg>
            <img src={coin.image} className="coin-image" alt="coin-logo" />
          </TdImg>
        </Tooltip>
        <Tooltip title="Coin Info" placement="bottom-start">
          <td className="td-info-flex">
            <CoinNameFlex>
              <CoinSymbol>{coin.symbol}</CoinSymbol>
              <CoinName>{coin.name}</CoinName>
            </CoinNameFlex>
          </td>
        </Tooltip>
        <Tooltip placement="bottom" title="price Change Percentage" arrow>
          <TdPriceChip>
            {coin.price_change_percentage_24h > 0 ? (
              <InfoFlex>
                <PriceChip>
                  {coin.price_change_percentage_24h.toFixed(2)} %
                </PriceChip>
                <StyledTrendingUp />
              </InfoFlex>
            ) : (
              <InfoFlex>
                <PriceChip isRed>
                  {coin.price_change_percentage_24h.toFixed(2)} %
                </PriceChip>
                <StyledTrendingDown />
              </InfoFlex>
            )}
          </TdPriceChip>
        </Tooltip>

        <Tooltip placement="bottom" title="CURRENT PRICE" arrow>
          <td>
            <CoinPriceDesktop isRed={isRed}>
              ₹{coin.current_price.toLocaleString()}
            </CoinPriceDesktop>
            <CoinPriceMobile isRed={isRed}>
              $
              {convertNumbers(
                Number(coin.current_price) < 1
                  ? parseFloat(coin.current_price).toFixed(3)
                  : parseInt(coin.current_price)
              )}
            </CoinPriceMobile>
          </td>
        </Tooltip>
        <Tooltip placement="bottom" title="TOTAL VOLUME" arrow>
          <TdMktCap>
            <CoinTotalVolume>
              ₹{coin.total_volume.toLocaleString()}
            </CoinTotalVolume>
          </TdMktCap>
        </Tooltip>
        <Tooltip placement="bottom" title="MARKET CAP" arrow>
          <TdMktCap>
            <CoinTotalVolume>
              ₹{coin.market_cap.toLocaleString()}
            </CoinTotalVolume>
          </TdMktCap>
        </Tooltip>
        <Tooltip placement="bottom" title="MARKET CAP" arrow>
          <TdMobileCap>
            <CoinTotalVolume>
              ₹{convertNumbers(parseFloat(coin.market_cap))}
            </CoinTotalVolume>
          </TdMobileCap>
        </Tooltip>
        <td style={{ width: "fit-content" }}>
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
        </td>
      </ListRow>
    </Link>
  );
}

export default List;
