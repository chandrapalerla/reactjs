import { Fragment, useState } from "react";
import PropDrillingProblem from "./PropDrillingProblem";
import ContextAPISolution from "./ContextAPISolution";
import ComponentCompositionSolution from "./ComponentCompositionSolution";

/**
 * PROP DRILLING COMPARISON DEMO
 * 
 * This file demonstrates three approaches to solving prop drilling:
 * 1. Prop Drilling (the problem)
 * 2. Context API (recommended for global values)
 * 3. Component Composition (recommended for flexible architectures)
 */

export function PropDrillingDemo() {
  const [theme, setTheme] = useState("light");
  const [activeTab, setActiveTab] = useState<"problem" | "context" | "composition">(
    "problem"
  );

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <Fragment>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>Understanding Prop Drilling</h1>

        <div style={{ marginBottom: "20px" }}>
          <button
            onClick={toggleTheme}
            style={{
              padding: "10px 20px",
              marginRight: "10px",
              backgroundColor: theme === "dark" ? "#333" : "#ddd",
              color: theme === "dark" ? "#fff" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Current Theme: {theme === "light" ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <button
            onClick={() => setActiveTab("problem")}
            style={{
              padding: "10px 15px",
              marginRight: "10px",
              backgroundColor: activeTab === "problem" ? "#4CAF50" : "#ddd",
              color: activeTab === "problem" ? "#fff" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Problem: Prop Drilling
          </button>
          <button
            onClick={() => setActiveTab("context")}
            style={{
              padding: "10px 15px",
              marginRight: "10px",
              backgroundColor: activeTab === "context" ? "#4CAF50" : "#ddd",
              color: activeTab === "context" ? "#fff" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Solution 1: Context API
          </button>
          <button
            onClick={() => setActiveTab("composition")}
            style={{
              padding: "10px 15px",
              backgroundColor: activeTab === "composition" ? "#4CAF50" : "#ddd",
              color: activeTab === "composition" ? "#fff" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Solution 2: Component Composition
          </button>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "8px",
            backgroundColor: theme === "dark" ? "#f5f5f5" : "#fafafa",
          }}
        >
          {activeTab === "problem" && <PropDrillingProblem theme={theme} />}
          {activeTab === "context" && <ContextAPISolution theme={theme} />}
          {activeTab === "composition" && (
            <ComponentCompositionSolution theme={theme} />
          )}
        </div>

        <div style={{ marginTop: "30px", padding: "20px", backgroundColor: "#f0f0f0", borderRadius: "8px" }}>
          <h2>When to Use Each Solution:</h2>
          <ul>
            <li>
              <strong>Context API:</strong> Best for global values (theme, user auth,
              language), 1-3 levels of nesting
            </li>
            <li>
              <strong>Component Composition:</strong> Best when components are flexible
              and reusable, promotes prop passing at composition level
            </li>
            <li>
              <strong>State Management (Redux/Zustand):</strong> Best for complex global
              state with many updates
            </li>
          </ul>
        </div>
      </div>
    </Fragment>
  );
}

export default PropDrillingDemo;
