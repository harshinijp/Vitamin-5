import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

function CounterControls({ increment, decrement }) {
  const { theme } = useContext(ThemeContext);

  const styles = {
    container: {
      display: "flex",
      gap: "15px",
      justifyContent: "center",
      marginBottom: "30px",
    },
    button: {
      padding: "10px 25px",
      fontSize: "14px",
      fontFamily: "Arial, sans-serif",
      border: "1px solid",
      cursor: "pointer",
      backgroundColor: theme === "light" ? "#ffffff" : "#000000",
      color: theme === "light" ? "#000000" : "#ffffff",
      borderColor: theme === "light" ? "#000000" : "#ffffff",
    },
  };

  return (
    <div style={styles.container}>
      <button 
        onClick={increment} 
        style={styles.button}
      >
        Increase
      </button>
      <button 
        onClick={decrement} 
        style={styles.button}
      >
        Decrease
      </button>
    </div>
  );
}

export default CounterControls;