import React from "react";
import Pagination from "@mui/material/Pagination";
import styled from "@emotion/styled";

interface PaginationComponentProps {
  page: number;
  handlePageChange: (event: React.ChangeEvent<unknown>, value: number) => void;
}

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 2.5rem;
`;

export default function PaginationComponent({
  page,
  handlePageChange,
}: PaginationComponentProps) {
  return (
    <PaginationContainer>
      <Pagination
        count={15}
        page={page}
        onChange={(event, value) => handlePageChange(event, value)}
        sx={{
          color: "var(--white)",
          "& .Mui-selected": {
            backgroundColor: "var(--primary) !important",
            color: "#fff !important",
            borderColor: "var(--primary) !important",
          },
          "& .MuiPaginationItem-ellipsis": {
            border: "0px solid var(--grey) !important",
          },
          "& .MuiPaginationItem-text": {
            color: "var(--white)",
            border: "1px solid var(--grey)",
          },
        }}
      />
    </PaginationContainer>
  );
}
