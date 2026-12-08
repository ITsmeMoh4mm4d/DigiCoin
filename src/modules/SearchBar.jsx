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
      // setIsLoading(true);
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
          setSearchCoins(result.coins);
          setIsLoading(false);
        } else {
          alert(result.status.error_message);
        }
      } catch (error) {
        if (error.name != "AbortError") {
          console.log(error.message);
        }
      }
    };

    setIsLoading(true);
    getSearchData();
    return () => {
      controller.abort();
    };
  }, [text]);

  return (
    <div className={styles.serachBox}>
      <input
        type="text"
        name="searchBox"
        id="searchBox"
        value={text}
        placeholder="search .."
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
      {(!!searchCoins.length || isLoading) && (
        <div className={styles.searchResult}>
          {isLoading && <InfinitySpin width="200" color="#3874ff" />}
          <ul>
            {searchCoins.map((coin) => (
              <li key={coin.id}>
                <img src={coin.thumb} alt={coin.name} />
                <p>{coin.name}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
