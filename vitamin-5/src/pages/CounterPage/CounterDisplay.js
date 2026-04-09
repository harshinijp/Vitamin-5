import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

function CounterDisplay({ counter }) {
  const { theme } = useContext(ThemeContext);

  const styles = {
    display: {
      fontSize: "72px",
      fontWeight: "bold",
      margin: "30px 0",
      padding: "20px",
      borderRadius: "10px",
      backgroundColor: theme === "light" ? "#f0f0f0" : "#333333",
      color: theme === "light" ? "#333333" : "#ffffff",
    },
  };

  return <div style={styles.display}>{counter}</div>;
}

export default CounterDisplay;