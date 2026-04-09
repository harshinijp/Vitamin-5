import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

function CounterControls({ increment, decrement }) {
  const { theme } = useContext(ThemeContext);

  const styles = {
    container: {
      display: "flex",
      gap: "20px",
      justifyContent: "center",
      marginBottom: "30px",
    },
    button: {
      padding: "15px 30px",
      fontSize: "18px",
      fontWeight: "bold",
      border: "2px solid",
      borderRadius: "5px",
      cursor: "pointer",
      transition: "all 0.3s",
      backgroundColor: theme === "light" ? "#ffffff" : "#333333",
      color: theme === "light" ? "#333333" : "#ffffff",
      borderColor: theme === "light" ? "#333333" : "#ffffff",
    },
  };

  return (
    <div style={styles.container}>
      <button 
        onClick={increment} 
        style={styles.button}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#007bff";
          e.target.style.color = "#ffffff";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = theme === "light" ? "#ffffff" : "#333333";
          e.target.style.color = theme === "light" ? "#333333" : "#ffffff";
        }}
      >
        Increase
      </button>
      <button 
        onClick={decrement} 
        style={styles.button}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#ff6b6b";
          e.target.style.color = "#ffffff";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = theme === "light" ? "#ffffff" : "#333333";
          e.target.style.color = theme === "light" ? "#333333" : "#ffffff";
        }}
      >
        Decrease
      </button>
    </div>
  );
}

export default CounterControls;