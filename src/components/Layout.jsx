import React from "react";

const Layout = ({ children }) => {
  return (
    <>
      <header>
        <h1>Crypto App By React.Js</h1>
        <p>
          <strong>Captain-It</strong> | React.Js Fuul Curse
        </p>
      </header>

      {children}

      <footer>Developed By Mohammad With 💝</footer>
    </>
  );
};

export default Layout;
