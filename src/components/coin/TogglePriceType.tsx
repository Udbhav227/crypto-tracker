import React from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import styled from "@emotion/styled";

interface TogglePriceTypeProps {
  priceType: string;
  handlePriceTypeChange: (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string
  ) => void;
}

const TogglePricesWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 1rem;
`;

const StyledToggleButton = styled(ToggleButton)`
  @media only screen and (max-width: 800px) {
    font-size: 0.7rem !important;
    padding: 0.5rem !important;
  }
`;

export default function TogglePriceType({
  priceType,
  handlePriceTypeChange,
}: TogglePriceTypeProps) {
  return (
    <TogglePricesWrapper>
      <ToggleButtonGroup
        color="primary"
        value={priceType}
        exclusive
        onChange={handlePriceTypeChange}
        sx={{
          "& .MuiToggleButton-root.Mui-selected": {
            color: "var(--primary)",
            borderColor: "var(--primary)",
          },
          borderColor: "var(--primary)",
          border: "unset !important",
          "& .MuiToggleButtonGroup-grouped": {
            border: "1px solid !important",
            borderColor: "unset",
            color: "var(--primary)",
          },
          "& .MuiToggleButton-standard": {
            color: "var(--primary)",
          },
        }}
      >
        <StyledToggleButton value="prices">Price</StyledToggleButton>
        <StyledToggleButton value="market_caps">Market Cap</StyledToggleButton>
        <StyledToggleButton value="total_volumes">Total</StyledToggleButton>
      </ToggleButtonGroup>
    </TogglePricesWrapper>
  );
}
