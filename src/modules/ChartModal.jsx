import { useState } from "react";
import styles from "../styles/modal.module.css";
import { convertHandler } from "../helpers/convertData";

const ChartModal = ({ modal, setModal }) => {
  const [type, setType] = useState("prices");
  console.log(convertHandler(modal, type));
  return (
    <div className={styles.container}>
      <span className={styles.cross} onClick={() => setModal(null)}>
        X
      </span>
      <div className={styles.chart}></div>
    </div>
  );
};

export default ChartModal;
