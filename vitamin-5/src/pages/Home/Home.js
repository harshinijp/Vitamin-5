import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

function Home() {
  const { theme } = useContext(ThemeContext);

  const styles = {
    container: {
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif",
      backgroundColor: theme === "light" ? "#ffffff" : "#000000",
      color: theme === "light" ? "#000000" : "#ffffff",
      minHeight: "100vh",
    },
    heading: {
      fontSize: "32px",
      marginBottom: "20px",
      marginTop: "0",
    },
    paragraph: {
      fontSize: "14px",
      maxWidth: "600px",
      margin: "15px auto",
      lineHeight: "1.6",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to My App!</h1>
      <p style={styles.paragraph}>
        This is the home page. Use the navigation to visit the counter page.
      </p>
      <p style={styles.paragraph}>
        Try toggling the theme using the button in the navbar!
      </p>
    </div>
  );
}

export default Home;

