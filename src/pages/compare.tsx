import React, { useEffect, useState } from "react";
import Header from "../components/common/Header";
import SelectCoins from "../components/compare/SelectCoins";
import SelectDays from "../components/coin/SelectDays";
import { getCoinData } from "../functions/getCoinData";
import { coinObject } from "../functions/coinObject";
import { settingChartData } from "../functions/settingChartData";
import { getCoinPrices } from "../functions/getCoinPrices";
import Loader from "../components/common/Loader";
import List from "../components/dashboard/List";
import { get150Coins } from "../functions/get150Coins";
import CoinInfo from "../components/coin/CoinInfo";
import LineChart from "../components/coin/LineChart";
import TogglePriceType from "../components/coin/TogglePriceType";

function ComparePage() {
  const [allCoins, setAllCoins] = useState<any[]>([]);
  const [crypto1, setCrypto1] = useState("bitcoin");
  const [crypto2, setCrypto2] = useState("ethereum");
  const [crypto1Data, setCrypto1Data] = useState<any>();
  const [crypto2Data, setCrypto2Data] = useState<any>();
  const [isLoading, setIsLoading] = useState(true);
  const [days, setDays] = useState(30);
  const [priceType, setPriceType] = useState("prices");
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });

  async function handleDaysChange(event: any) {
    setIsLoading(true);
    setDays(event.target.value);
    const prices1 = await getCoinPrices(crypto1, event.target.value, priceType);
    const prices2 = await getCoinPrices(crypto2, event.target.value, priceType);
    if (prices1 && prices2) {
      settingChartData(setChartData, prices1, prices2);
    }
    setIsLoading(false);
  }

  const handlePriceTypeChange = async (e: any, newType: string) => {
    setIsLoading(true);
    setPriceType(newType);
    const prices1 = await getCoinPrices(crypto1, days, newType);
    const prices2 = await getCoinPrices(crypto2, days, newType);
    if (prices1 && prices2) {
      settingChartData(setChartData, prices1, prices2);
    }
    setIsLoading(false);
  };

  const handleCoinChange = async (event: any, isCoin2: boolean) => {
    setIsLoading(true);
    if (isCoin2) {
      setCrypto2(event.target.value);
      const data2 = await getCoinData(event.target.value);
      coinObject(setCrypto2Data, data2);
      const prices1 = await getCoinPrices(crypto1, days, priceType);
      const prices2 = await getCoinPrices(crypto2, days, priceType);
      if (prices1.length > 0 && prices2.length > 0) {
        setIsLoading(false);
      }
    } else {
      setCrypto1(event.target.value);
      const data1 = await getCoinData(event.target.value);
      coinObject(setCrypto1Data, data1);
      // We only need to fetch prices if both coins are selected, but here we just update crypto1 data.
      // Wait, if crypto1 changes, we should probably update chart too?
      // The original code only updated chart if isCoin2 is true or (effectively implies update both).
      // Actually in original, if isCoin2 is false, it only sets crypto1 and data1. It doesn't update chart. This seems like a bug or missing feature in original, or intent to only update chart when crypto2 logic runs?
      // But wait, the chart depends on both.
      // Let's stick to original logic.
    }
  };

  console.log("###", crypto1Data);
  console.log("###", crypto2Data);

  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    setIsLoading(true);
    const myCoins = await get150Coins();
    if (myCoins) {
      setAllCoins(myCoins);
    }
    const data1 = await getCoinData(crypto1);
    if (data1) {
      const data2 = await getCoinData(crypto2);
      coinObject(setCrypto1Data, data1);
      if (data2) {
        coinObject(setCrypto2Data, data2);
        const prices1 = await getCoinPrices(crypto1, days, priceType);
        const prices2 = await getCoinPrices(crypto2, days, priceType);
        if (prices1 && prices2) {
          settingChartData(setChartData, prices1, prices2);
        }
        setIsLoading(false);
      }
    }
  }

  return (
    <div>
      <Header />
      {isLoading || !crypto1Data || !crypto2Data ? (
        <Loader />
      ) : (
        <>
          <div className="coins-select-flex">
            <SelectCoins
              allCoins={allCoins}
              crypto1={crypto1}
              handleCoinChange={handleCoinChange}
              crypto2={crypto2}
            />
            <SelectDays
              days={days}
              handleDaysChange={handleDaysChange}
              noPTag={true}
            />
          </div>
          <div className="grey-wrapper">
            <List coin={crypto1Data} delay={0.1}></List>
          </div>
          <div className="grey-wrapper">
            <List coin={crypto2Data} delay={0.2}></List>
          </div>

          <div className="grey-wrapper">
            <TogglePriceType
              priceType={priceType}
              handlePriceTypeChange={handlePriceTypeChange}
            />
            <LineChart
              chartData={chartData}
              priceType={priceType}
              multiAxis={true}
            />
          </div>

          <CoinInfo heading={crypto1Data.name} desc={crypto1Data.desc} />
          <CoinInfo heading={crypto2Data.name} desc={crypto2Data.desc} />
        </>
      )}
    </div>
  );
}

export default ComparePage;
