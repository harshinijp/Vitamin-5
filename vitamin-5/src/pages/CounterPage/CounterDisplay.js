import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

function CounterDisplay({ counter }) {
  const { theme } = useContext(ThemeContext);

  const styles = {
    display: {
      fontSize: "64px",
      fontWeight: "bold",
      margin: "30px 0",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      backgroundColor: theme === "light" ? "#ffffff" : "#000000",
      color: theme === "light" ? "#000000" : "#ffffff",
      border: "1px solid",
      borderColor: theme === "light" ? "#000000" : "#ffffff",
    },
  };

  return <div style={styles.display}>{counter}</div>;
}

export default CounterDisplay;