import React, { useEffect, useState } from "react";
import Header from "../components/common/Header";
import TabsComponent from "../components/dashboard/Tabs";
import Search from "../components/dashboard/Search";
import PaginationComponent from "../components/dashboard/Pagination";
import Loader from "../components/common/Loader";
import BackToTop from "../components/common/BackToTop";
import { get150Coins } from "../functions/get150Coins";

function DashboardPage() {
  const [coins, setCoins] = useState<any[]>([]);
  const [paginatedcoins, setPaginatedCoins] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const filteredCoins = coins.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value);
    const previousIndex = (value - 1) * 10;
    setPaginatedCoins(filteredCoins.slice(previousIndex, previousIndex + 10));
  };

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const myCoins = await get150Coins();
    if (myCoins) {
      setCoins(myCoins);
      setPaginatedCoins(myCoins.slice(0, 10));
      setIsLoading(false);
    }
  };
  return (
    <>
      <Header />
      <BackToTop />
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <Search search={search} onSearchChange={onSearchChange} />
          <TabsComponent
            coins={search ? filteredCoins : paginatedcoins}
            setSearch={setSearch}
          />
          {!search && (
            <PaginationComponent
              page={page}
              handlePageChange={handlePageChange}
            />
          )}
        </div>
      )}
    </>
  );
}

export default DashboardPage;
