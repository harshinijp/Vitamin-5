import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

function Home() {
  const { theme } = useContext(ThemeContext);

  const styles = {
    container: {
      padding: "40px",
      textAlign: "center",
      backgroundColor: theme === "light" ? "#ffffff" : "#1a1a1a",
      color: theme === "light" ? "#333333" : "#ffffff",
      minHeight: "100vh",
    },
    heading: {
      fontSize: "48px",
      marginBottom: "20px",
    },
    paragraph: {
      fontSize: "18px",
      maxWidth: "600px",
      margin: "0 auto",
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