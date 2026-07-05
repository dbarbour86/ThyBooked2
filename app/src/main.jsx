import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import "./styles.css";
import { initNavigation } from "./navigation.js";
import { initProblemStatements } from "./problem-section.js";

function Root() {
  useEffect(() => {
    const cleanupProblems = initProblemStatements();
    const cleanupNavigation = initNavigation();
    return () => {
      cleanupProblems();
      cleanupNavigation();
    };
  }, []);
  return <App />;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
