import React, { useEffect, useState } from "react";

import CoinsTableList from "../modules/CoinsTableList";
import { getUrl } from "../services/api";
import Pagination from "../modules/Pagination";
import SearchBar from "../modules/SearchBar";
import ChartModal from "../modules/ChartModal";

const HomePage = () => {
  // states & hooks
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [currency, setCurrency] = useState("usd");
  const [modal, setModal] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    const getData = async () => {
      const response = await fetch(getUrl(page, currency));
      const json = await response.json();
      setCoins(json);
      setIsLoading(false);
    };
    getData();
  }, [page, currency]);

  return (
    <>
      <SearchBar currency={currency} setCurrency={setCurrency} />
      <CoinsTableList
        coins={coins}
        isLoading={isLoading}
        currency={currency}
        setModal={setModal}
      />
      <Pagination page={page} setPage={setPage} />
      {!!modal && (
        <ChartModal currency={currency} modal={modal} setModal={setModal} />
      )}
    </>
  );
};

export default HomePage;
