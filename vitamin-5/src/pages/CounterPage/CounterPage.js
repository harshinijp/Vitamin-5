import React, { useState, useEffect, useContext } from "react";
import CounterDisplay from "./CounterDisplay";
import CounterControls from "./CounterControls";
import { ThemeContext } from "../../context/ThemeContext";

function CounterPage() {
  const { theme } = useContext(ThemeContext);
  const [counter, setCounter] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (counter > 5) {
      setMessage("You passed 5!");
    } else {
      setMessage("");
    }
  }, [counter]);

  useEffect(() => {
    if (counter < 0) {
      setCounter(0);
    }
  }, [counter]);

  const increment = () => {
    setCounter(counter + 1);
  };

  const decrement = () => {
    setCounter(counter - 1);
  };

  const styles = {
    container: {
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif",
      backgroundColor: theme === "light" ? "#ffffff" : "#000000",
      color: theme === "light" ? "#000000" : "#ffffff",
      minHeight: "100vh",
      textAlign: "center",
    },
    heading: {
      fontSize: "32px",
      marginBottom: "30px",
    },
    message: {
      marginTop: "20px",
      fontSize: "16px",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Counter Page</h1>
      <CounterDisplay counter={counter} />
      <CounterControls increment={increment} decrement={decrement} />
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

export default CounterPage;
