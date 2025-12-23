import React, { useState } from "react";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { ThemeProvider, createTheme } from "@mui/material";
import Grid from "./Grid";
import List from "./List";
import Button from "../common/Button";
import styled from "@emotion/styled";

interface TabsComponentProps {
  coins: any[];
  isWatchlistPage?: boolean;
  setSearch: (value: string) => void;
}

const GridFlex = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;

  @media only screen and (max-width: 600px) {
    margin-top: 1rem;
  }
`;

const ListFlexTable = styled.table`
  width: 90%;
  display: block;
  margin-left: auto;
  margin-right: auto;

  @media only screen and (max-width: 600px) {
    width: 100%;
  }
`;

const StyledTabPanel = styled(TabPanel)`
  @media only screen and (max-width: 600px) {
    padding: 0.2rem !important;
  }
`;

export default function TabsComponent({
  coins,
  isWatchlistPage,
  setSearch,
}: TabsComponentProps) {
  const [tabValue, setTabValue] = useState("grid");

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setTabValue(newValue);
  };

  const theme = createTheme({
    palette: {
      primary: {
        main: "#865DFF",
      },
    },
  });

  const style = {
    color: "var(--white)",
    fontSize: "1.2rem",
    fontWeight: 600,
    fontFamily: "Inter",
    textTransform: "capitalize",
  };

  return (
    <ThemeProvider theme={theme}>
      <TabContext value={tabValue}>
        <div>
          <TabList onChange={handleChange} variant="fullWidth">
            <Tab label="Grid" value="grid" sx={style} />
            <Tab label="List" value="list" sx={style} />
          </TabList>
        </div>
        <StyledTabPanel value="grid">
          <GridFlex>
            {coins.length === 0 ? (
              <div>
                <h1
                  style={{
                    textAlign: "center",
                    marginBottom: "2rem",
                    color: "var(--red)",
                  }}
                >
                  No Items Found
                </h1>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <Button
                    text={"Clear Search"}
                    onClick={() => {
                      setSearch("");
                    }}
                  />
                </div>
              </div>
            ) : (
              coins?.map((coin, i) => (
                <Grid
                  coin={coin}
                  key={i}
                  delay={((i + 5) % 5) * 0.1}
                  isWatchlistPage={isWatchlistPage}
                />
              ))
            )}
          </GridFlex>
        </StyledTabPanel>
        <StyledTabPanel value="list">
          <ListFlexTable>
            {coins.length === 0 ? (
              <div>
                <h1
                  style={{
                    textAlign: "center",
                    marginBottom: "2rem",
                    color: "var(--red)",
                  }}
                >
                  No Items Found
                </h1>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    color: "var(--red)",
                  }}
                >
                  <Button
                    text={"Clear Search"}
                    onClick={() => {
                      setSearch("");
                    }}
                  />
                </div>
              </div>
            ) : (
              coins?.map((coin, i) => (
                <List
                  coin={coin}
                  key={i}
                  delay={(i % 10) * 0.1}
                  isWatchlistPage={isWatchlistPage}
                />
              ))
            )}
          </ListFlexTable>
        </StyledTabPanel>
      </TabContext>
    </ThemeProvider>
  );
}
