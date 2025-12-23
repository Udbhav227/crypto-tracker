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
  gap: 1rem;
  padding: 0.5rem 1.5rem;
  color: var(--grey);
  background-color: var(--darkgrey);
  border: 1px solid var(--grey);
  width: 90%;
  max-width: 500px;
  margin: 0;
  border-radius: 3rem;
  font-size: 1rem;

  &:hover,
  &:focus-within {
    box-shadow: 0 0 10px rgba(134, 93, 255, 0.3);
    border-color: var(--primary);
    transition: all 0.3s;
  }
`;

const SearchInput = styled.input`
  background-color: var(--darkgrey);
  width: 100%;
  border: none;
  font-family: "Inter";
  font-size: 1rem;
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
