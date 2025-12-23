import React from "react";
import TemporaryDrawer from "./Drawer";
import Buttton from "./Button";
import { Link } from "react-router-dom";
import styled from "@emotion/styled";
import Search from "../dashboard/Search";

interface HeaderProps {
  search?: string;
  onSearchChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 3rem;
  background-color: var(--black);
  position: sticky;
  top: 0;
  left: 0;
  z-index: 100;

  @media only screen and (max-width: 800px) {
    padding: 1.5rem;
  }
`;

const Logo = styled.h1`
  font-size: 1.3rem;

  @media only screen and (max-width: 800px) {
    font-size: 1rem;
  }
`;

const Links = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1.5rem;

  @media only screen and (max-width: 800px) {
    display: none;
  }
`;

const StyledLink = styled.p`
  color: var(--grey);
  font-weight: 500;
  font-size: 1rem;

  &:hover {
    color: var(--white);
    transition: all 0.3s ease;
  }

  @media only screen and (max-width: 800px) {
    font-size: 0.8rem;
  }
`;

const MobileDrawer = styled.div`
  display: none;

  @media only screen and (max-width: 800px) {
    display: block;
  }
`;

const SearchWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  margin: 0 1rem;
`;

function Header({ search, onSearchChange }: HeaderProps) {
  return (
    <HeaderContainer>
      <Link to="/">
        <Logo>
          CryptoTracker<span style={{ color: "var(--primary)" }}>.</span>
        </Logo>
      </Link>

      {onSearchChange && (
        <SearchWrapper>
          <Search search={search || ""} onSearchChange={onSearchChange} />
        </SearchWrapper>
      )}

      <Links>
        <Link to="/">
          <StyledLink>Home</StyledLink>
        </Link>
        <Link to="/watchlist">
          <StyledLink>Watchlist</StyledLink>
        </Link>
        <Link to="/dashboard">
          <Buttton
            text={"Dashboard"}
            outLined={false}
            onClick={() => console.log("btn Clicked")}
          />
        </Link>
      </Links>
      <MobileDrawer>
        <TemporaryDrawer />
      </MobileDrawer>
    </HeaderContainer>
  );
}

export default Header;
