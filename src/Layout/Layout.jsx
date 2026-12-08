import React from "react";
import styles from "../styles/layout.module.css";

const Layout = ({ children }) => {
  return (
    <>
      <header className={styles.header}>
        <h1>Crypto App By React.Js</h1>
        <p>
          <strong>Captain-It</strong> | React.Js Fuul Curse
        </p>
      </header>

      {children}

      <footer className={styles.footer}>Developed By Mohammad With 💝</footer>
    </>
  );
};

export default Layout;
