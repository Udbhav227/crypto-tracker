import React from "react";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import styled from "@emotion/styled";

interface SelectCoinsProps {
  allCoins: any[];
  crypto1: string;
  crypto2: string;
  handleCoinChange: (
    event: SelectChangeEvent<string>,
    isCrypto2: boolean
  ) => void;
}

const CoinsFlex = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 1.5rem;
  margin: 0rem 1.5rem;
`;

function SelectCoins({
  allCoins,
  crypto1,
  crypto2,
  handleCoinChange,
}: SelectCoinsProps) {
  const styles = {
    height: "2.5rem",
    color: "var(--white)",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--white)",
    },
    "& .MuiSvgIcon-root": {
      color: "var(--white)",
    },
    "&:hover": {
      "&& fieldset": {
        borderColor: "var(--primary)",
      },
    },
  };

  return (
    <CoinsFlex>
      <p>Crypto 1</p>
      <Select
        value={crypto1}
        label="Crypto 1"
        onChange={(event) => handleCoinChange(event, false)}
        sx={styles}
      >
        {allCoins &&
          allCoins
            .filter((item) => item.id !== crypto2)
            .map((coin, i) => (
              <MenuItem key={i} value={coin.id}>
                {coin.name}
              </MenuItem>
            ))}
      </Select>

      <p>Crypto 2</p>
      <Select
        value={crypto2}
        label="Crypto 2"
        onChange={(event) => handleCoinChange(event, true)}
        sx={styles}
      >
        {allCoins &&
          allCoins
            .filter((item) => item.id !== crypto1)
            .map((coin, i) => (
              <MenuItem key={i} value={coin.id}>
                {coin.name}
              </MenuItem>
            ))}
      </Select>
    </CoinsFlex>
  );
}

export default SelectCoins;
