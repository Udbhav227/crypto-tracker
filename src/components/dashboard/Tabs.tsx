import React, { useState } from "react";

import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import Grid from "./Grid";
import List from "./List";
import styled from "@emotion/styled";
import Button from "../common/Button";

interface TabsComponentProps {
  coins: any[];
  isWatchlistPage?: boolean;
  setSearch?: (search: string) => void;
}

const TabsWrapper = styled.div`
  width: 100%;
  margin-top: 2rem;
`;

const StyledTabList = styled(TabList)`
  color: var(--white) !important;

  & .MuiTabs-indicator {
    background-color: var(--primary) !important;
    height: 3px;
    border-radius: 2px;
  }

  & .MuiTab-root {
    color: var(--grey);
    font-weight: 600;
    font-size: 1.1rem;
    font-family: "Inter", sans-serif;
    text-transform: capitalize;
  }

  & .Mui-selected {
    color: var(--white) !important;
  }

  /* Center the tabs */
  & .MuiTabs-flexContainer {
    justify-content: center;
  }
`;

const EmptyStateWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 50vh;
  gap: 1rem;

  & h1 {
    font-size: 2rem;
    margin-bottom: 2rem;
  }
`;

const GridFlex = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
  margin: 2rem 1rem;
`;

const ListFlexTable = styled.table`
  width: 95%;
  margin: 2rem auto;
  border-collapse: separate;
  border-spacing: 0 1rem; /* Spacing between rows */

  @media only screen and (max-width: 800px) {
    width: 95%; /* Was 100% in CSS but 95% looks better with margin */
  }
`;

const StyledTabPanel = styled(TabPanel)`
  padding: 0;
`;

export default function TabsComponent({
  coins,
  isWatchlistPage,
  setSearch,
}: TabsComponentProps) {
  const [value, setValue] = useState("grid");

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <TabsWrapper>
      <TabContext value={value}>
        <StyledTabList onChange={handleChange} variant="fullWidth">
          <Tab label="Grid" value="grid" />
          <Tab label="List" value="list" />
        </StyledTabList>
        <StyledTabPanel value="grid">
          <GridFlex>
            {coins.length === 0 ? (
              <EmptyStateWrapper>
                <h1>No Items Found</h1>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <Button
                    text={"Clear Search"}
                    onClick={() => setSearch?.("")}
                    outLined={false}
                  />
                </div>
              </EmptyStateWrapper>
            ) : (
              coins.map((coin, i) => (
                <Grid
                  coin={coin}
                  key={coin.id}
                  delay={((i + 5) % 8) * 0.1}
                  isWatchlistPage={isWatchlistPage}
                />
              ))
            )}
          </GridFlex>
        </StyledTabPanel>
        <StyledTabPanel value="list">
          <ListFlexTable>
            <tbody>
              {coins.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyStateWrapper>
                      <h1>No Items Found</h1>
                      <div
                        style={{ display: "flex", justifyContent: "center" }}
                      >
                        <Button
                          text={"Clear Search"}
                          onClick={() => setSearch?.("")}
                          outLined={false}
                        />
                      </div>
                    </EmptyStateWrapper>
                  </td>
                </tr>
              ) : (
                coins.map((coin, i) => (
                  <List
                    coin={coin}
                    key={coin.id}
                    delay={((i + 5) % 8) * 0.1}
                    isWatchlistPage={isWatchlistPage}
                  />
                ))
              )}
            </tbody>
          </ListFlexTable>
        </StyledTabPanel>
      </TabContext>
    </TabsWrapper>
  );
}
