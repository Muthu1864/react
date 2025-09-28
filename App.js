import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h1>Counter App</h1>
      <h2 style={styles.number}>{count}</h2>
      <div style={styles.buttons}>
        <button style={styles.button} onClick={increase}>+</button>
        <button style={styles.button} onClick={decrease}>-</button>
        <button style={styles.button} onClick={reset}>0</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial",
    marginTop: "50px",
  },
  number: {
    fontSize: "48px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  button: {
    backgroundColor: "#4400ffff",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "60px",
    height: "60px",
    fontSize: "40px",
    cursor: "pointer",
  },
};

export default App;