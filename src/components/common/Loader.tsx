import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import styled from "@emotion/styled";

const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  height: 100vh;
  background-color: var(--black);
  color: var(--primary);
  position: fixed;
  z-index: 1000;
  overflow-y: hidden;
  overflow-x: hidden;
`;

function Loader() {
  return (
    <LoaderContainer>
      <CircularProgress />
    </LoaderContainer>
  );
}

export default Loader;
