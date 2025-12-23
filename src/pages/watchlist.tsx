import React, { useEffect, useState } from "react";
import { get150Coins } from "../functions/get150Coins";
import Loader from "../components/common/Loader";
import Header from "../components/common/Header";
import Button from "../components/common/Button";
import TabsComponent from "../components/dashboard/Tabs";
import Footer from "../components/common/Footer";

function WatchlistPage() {
  const coinsStr = localStorage.getItem("watchlist");
  const coins = coinsStr ? JSON.parse(coinsStr) : [];
  const [myWatchlist, setMyWatchlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getData = async () => {
    setLoading(true);
    const allCoins = await get150Coins();
    if (coins) {
      setMyWatchlist(allCoins.filter((item: any) => coins.includes(item.id)));
    }
    setLoading(false);
  };

  return (
    <div>
      {loading && !coins ? (
        <Loader />
      ) : (
        <div style={{ minHeight: "90vh" }}>
          {myWatchlist?.length === 0 || !coins ? (
            <div>
              <Header />
              <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
                No Items in the Watchlist
              </h1>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <a href="/dashboard">
                  <Button text={"Dashboard"} onClick={() => {}} />
                </a>
              </div>
            </div>
          ) : (
            <div style={{ height: "95vh" }}>
              <Header />
              <TabsComponent
                coins={myWatchlist}
                isWatchlistPage={true}
                setSearch={() => {}}
              />
            </div>
          )}
        </div>
      )}
      <Footer />
    </div>
  );
}

export default WatchlistPage;
