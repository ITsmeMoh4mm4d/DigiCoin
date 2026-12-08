import React from "react";

import { InfinitySpin } from "react-loader-spinner";
import { chartHandler, currencySignHandler } from "../services/api";

import styles from "../styles/tableCoin.module.css";

import chartUp from "../assets/chart-up.svg";
import chartDown from "../assets/chart-down.svg";

const CoinsTableList = ({ coins, isLoading, currency, setModal }) => {
  return (
    <div className={styles.container}>
      {isLoading ? (
        <InfinitySpin width="200" color="#3874ff" />
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Coin</th>
              <th>Name</th>
              <th>Price</th>
              <th>24h</th>
              <th>Total volume</th>
              <th>status</th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <TableRow
                coin={coin}
                key={coin.id}
                currency={currency}
                setModal={setModal}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const TableRow = ({ coin, currency, setModal }) => {
  const {
    id,
    image,
    symbol,
    name,
    current_price,
    price_change_percentage_24h: price_change,
    total_volume,
  } = coin;
  const fetchChartHandler = async () => {
    try {
      const res = await fetch(chartHandler(id, currency));
      const json = await res.json();
      setModal({ ...json, coin });
      // console.log(json);
    } catch (err) {
      setModal(null);
    }
  };
  return (
    <tr>
      <td>
        <div className={styles.symbol} onClick={() => fetchChartHandler()}>
          <img src={image} alt={name} />
          <span>{symbol.toUpperCase()}</span>
        </div>
      </td>
      <td>{name}</td>
      <td>
        {currencySignHandler(currency)} {current_price.toLocaleString()}
      </td>
      <td className={price_change > 0 ? styles.succes : styles.error}>
        {price_change ? price_change.toFixed(2) : price_change}%
      </td>
      <td>{total_volume.toLocaleString()}</td>
      <td>
        <img
          src={Number(price_change) > 0 ? chartUp : chartDown}
          alt="statusChart"
        />
      </td>
    </tr>
  );
};

export default CoinsTableList;
