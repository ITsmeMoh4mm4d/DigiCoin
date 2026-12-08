import { useState } from "react";
import styles from "../styles/modal.module.css";
import { convertHandler } from "../helpers/convertData";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { currencySignHandler } from "../services/api";

const ChartModal = ({ currency, modal, setModal }) => {
  const [type, setType] = useState("prices");

  const typeHandler = (ev) => {
    if (ev.target.tagName === "BUTTON") {
      const newType = ev.target.innerText.toLowerCase().replace(" ", "_");
      setType(newType);
    }
  };
  return (
    <div className={styles.container}>
      <span className={styles.cross} onClick={() => setModal(null)}>
        X
      </span>

      <div className={styles.chart}>
        <div className={styles.name}>
          <img src={modal.coin.image} />
          <p>{modal.coin.name}</p>
        </div>
        <div className={styles.graph}>
          <ChartGraph
            currency={currency}
            data={convertHandler(modal, type)}
            type={type}
          />
        </div>
        <div className={styles.types} onClick={(e) => typeHandler(e)}>
          <button className={type === "prices" ? styles.selected : null}>
            Prices
          </button>
          <button className={type === "market_caps" ? styles.selected : null}>
            Market Caps
          </button>
          <button className={type === "total_volumes" ? styles.selected : null}>
            Total Volumes
          </button>
        </div>
        <div className={styles.details}>
          <div>
            <p>Prices :</p>
            <span>
              {`${currencySignHandler(currency)} `}
              {modal.coin.current_price.toLocaleString()}
            </span>
          </div>
          <div>
            <p>ATH :</p>
            <span>
              {`${currencySignHandler(currency)} `}
              {modal.coin.ath.toLocaleString()}
            </span>
          </div>
          <div>
            <p>Market Cap :</p>
            <span>
              {`${currencySignHandler(currency)} `}
              {modal.coin.market_cap.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartModal;

const ChartGraph = ({ data, type }) => {
  // console.log(data[0].prices.toLocaleString());
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart width={400} height={400} responsive data={data}>
        <CartesianGrid stroke="#404042" />
        <Line
          type="monotone"
          dataKey={type}
          strokeWidth={2}
          stroke="#3874ff"
          name={type}
        />
        <YAxis
          dataKey={type.toLocaleString()}
          domain={["auto", "auto"]}
          label={{ value: null }}
        />
        <XAxis dataKey="date" hide />
        <Legend />
        <Tooltip />
      </LineChart>
    </ResponsiveContainer>
  );
};
