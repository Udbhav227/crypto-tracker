import React from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import styled from "@emotion/styled";

interface SearchProps {
  search: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchFlex = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 3rem;
  color: var(--grey);
  background-color: var(--darkgrey);
  width: 80%;
  margin: 1rem;
  margin-left: auto;
  margin-right: auto;
  border-radius: 3rem;
  font-size: 1.2rem;
`;

const SearchInput = styled.input`
  background-color: var(--darkgrey);
  width: 100%;
  border: none;
  font-family: "Inter";
  font-size: 1.2rem;
  outline: none;
  color: var(--grey);
`;

function Search({ search, onSearchChange }: SearchProps) {
  return (
    <SearchFlex>
      <SearchRoundedIcon />
      <SearchInput
        type="text"
        placeholder="Search"
        value={search}
        onChange={onSearchChange}
      />
    </SearchFlex>
  );
}

export default Search;
