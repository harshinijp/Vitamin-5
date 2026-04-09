import React, { useState, useEffect, useContext } from "react";
import CounterDisplay from "./CounterDisplay";
import CounterControls from "./CounterControls";
import { ThemeContext } from "../../context/ThemeContext";

function CounterPage() {
  const { theme } = useContext(ThemeContext);
  const [counter, setCounter] = useState(0);
  const [message, setMessage] = useState("");

  // Effect 1: Show message when counter > 5
  useEffect(() => {
    if (counter > 5) {
      setMessage("You passed 5!");
    } else {
      setMessage("");
    }
  }, [counter]); // Runs whenever counter changes

  // Effect 2: Reset counter if it becomes negative
  useEffect(() => {
    if (counter < 0) {
      setCounter(0);
    }
  }, [counter]); // Runs whenever counter changes

  // Increment and decrement functions
  const increment = () => {
    setCounter(counter + 1);
  };

  const decrement = () => {
    setCounter(counter - 1);
  };

  const styles = {
    container: {
      padding: "40px",
      textAlign: "center",
      backgroundColor: theme === "light" ? "#ffffff" : "#1a1a1a",
      color: theme === "light" ? "#333333" : "#ffffff",
      minHeight: "100vh",
    },
    message: {
      marginTop: "20px",
      fontSize: "20px",
      fontWeight: "bold",
      color: theme === "light" ? "#00aa00" : "#00ff00",
    },
  };

  return (
    <div style={styles.container}>
      <h1>Counter Page</h1>
      
      {/* Pass counter value as prop to CounterDisplay */}
      <CounterDisplay counter={counter} />
      
      {/* Pass functions as props to CounterControls */}
      <CounterControls increment={increment} decrement={decrement} />
      
      {/* Conditional rendering: only show if counter > 5 */}
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

export default CounterPage;