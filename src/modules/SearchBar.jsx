import React, { useEffect, useState } from "react";

import { searchHandler } from "../services/api";
import { InfinitySpin } from "react-loader-spinner";
import styles from "../styles/searchBox.module.css";

const SearchBar = ({ currency, setCurrency }) => {
  const [text, setText] = useState("");
  const [searchCoins, setSearchCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const controller = new AbortController();

  useEffect(() => {
    const getSearchData = async () => {
      setIsLoading(true);
      setSearchCoins([]);
      if (!text) {
        setIsLoading(false);
        return;
      }
      try {
        const response = await fetch(searchHandler(text), {
          signal: controller.signal,
        });

        const result = await response.json();
        if (result.coins) {
          setIsLoading(false);
          setSearchCoins(result.coins);
        } else {
          alert(result.status.error_message);
        }
      } catch (error) {
        if (error.name != "AbortError") {
          console.log(error.message);
        }
      }
    };

    getSearchData();
    return () => {
      controller.abort();
    };
  }, [text]);

  return (
    <div className={serachBox}>
      <input
        type="text"
        name="searchBox"
        id="searchBox"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select
        name="currency"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="jpy">JPY</option>
      </select>
      <div className={styles.searchResult}>
        <ul>
          {!isLoading ? (
            searchCoins.map((coin) => (
              <li key={coin.id}>
                <img src={coin.thumb} alt={coin.name} />
                <p>{coin.name}</p>
              </li>
            ))
          ) : (
            <InfinitySpin width="80" color="#3874ff" />
          )}
        </ul>
      </div>
    </div>
  );
};

export default SearchBar;
