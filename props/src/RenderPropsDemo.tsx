import { Fragment, useEffect, useState } from "react";

/**
 * RENDER PROPS PATTERN
 *
 * The Render Props pattern is a technique for sharing code between React components
 * using a prop that contains a function that returns a React element.
 *
 * Instead of a component deciding how to render something, it receives a function
 * as a prop that tells it what to render.
 *
 * Benefits:
 * - Share stateful logic without HOCs or hooks (predates hooks)
 * - More explicit data flow
 * - Easy to compose
 */

/**
 * Example 1: Simple Mouse Tracker
 * A component that tracks mouse position and "renders" whatever you want with that data
 */

interface MouseTrackerProps {
  render: (position: { x: number; y: number }) => React.ReactNode;
}

function MouseTracker({ render }: MouseTrackerProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{
        border: "2px solid #ddd",
        padding: "20px",
        height: "300px",
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
      }}
    >
      {render(position)}
    </div>
  );
}

/**
 * Example 2: Toggle Component (with render prop)
 * Manages toggle state and lets the consumer decide how to render it
 */

interface ToggleProps {
  render: (toggle: {
    isOn: boolean;
    toggle: () => void;
  }) => React.ReactNode;
}

function Toggle({ render }: ToggleProps) {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => setIsOn(!isOn);

  return <Fragment>{render({ isOn, toggle })}</Fragment>;
}

/**
 * Example 3: Data Fetcher (with render prop)
 * Manages loading state and lets consumer decide what to render
 */

interface DataFetcherProps<T> {
  url: string;
  render: (state: {
    data: T | null;
    loading: boolean;
    error: Error | null;
  }) => React.ReactNode;
}

function DataFetcher<T>({ render }: DataFetcherProps<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error] = useState<Error | null>(null);

  // Simulating data fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      // Simulate successful fetch
      setData({ id: 1, name: "Example Data" } as T);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return <Fragment>{render({ data, loading, error })}</Fragment>;
}

/**
 * Main Demo Component
 */

export function RenderPropsDemo() {
  return (
    <Fragment>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>Render Props Pattern</h1>
        <p>
          Render Props is a pattern where a component accepts a function as a prop
          that returns what should be rendered. This allows sharing logic and state
          between components.
        </p>

        {/* Mouse Tracker Example */}
        <div style={{ marginBottom: "40px" }}>
          <h2>Example 1: Mouse Tracker</h2>
          <p>Move your mouse in the box below:</p>

          <MouseTracker
            render={({ x, y }) => (
              <div>
                <p style={{ fontSize: "18px", fontWeight: "bold" }}>
                  Mouse Position: X={x}, Y={y}
                </p>
                <div
                  style={{
                    position: "absolute",
                    left: `${x}px`,
                    top: `${y}px`,
                    width: "20px",
                    height: "20px",
                    backgroundColor: "#FF6B6B",
                    borderRadius: "50%",
                    pointerEvents: "none",
                    transform: "translate(-50%, -50%)",
                  }}
                />
              </div>
            )}
          />
        </div>

        {/* Toggle Example */}
        <div style={{ marginBottom: "40px" }}>
          <h2>Example 2: Toggle with Render Prop</h2>

          <Toggle
            render={({ isOn, toggle }) => (
              <div>
                <button
                  onClick={toggle}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: isOn ? "#4CAF50" : "#ddd",
                    color: isOn ? "#fff" : "#000",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "16px",
                  }}
                >
                  {isOn ? "✓ ON" : "✗ OFF"}
                </button>
                <p>State is: {isOn ? "ON" : "OFF"}</p>
              </div>
            )}
          />
        </div>

        {/* Data Fetcher Example */}
        <div style={{ marginBottom: "40px" }}>
          <h2>Example 3: Data Fetcher</h2>

          <DataFetcher<{ id: number; name: string }>
            url="https://api.example.com/data"
            render={({ data, loading, error }): React.ReactNode => (
              <div>
                {loading && <p>Loading data...</p>}
                {error && <p style={{ color: "red" }}>Error: {error.message}</p>}
                {data && (
                  <div style={{ padding: "10px", backgroundColor: "#e8f5e9", borderRadius: "4px" }}>
                    <p>Data loaded successfully!</p>
                    <pre>{JSON.stringify(data, null, 2)}</pre>
                  </div>
                )}
              </div>
            )}
          />
        </div>

        {/* Key Concepts */}
        <div style={{ backgroundColor: "#f5f5f5", padding: "20px", borderRadius: "8px" }}>
          <h2>Key Benefits of Render Props:</h2>
          <ul>
            <li>✅ <strong>Share Logic:</strong> Reuse stateful logic between components</li>
            <li>✅ <strong>Explicit:</strong> Clear which component provides which data</li>
            <li>✅ <strong>Flexible:</strong> Consumer decides how to render the data</li>
            <li>✅ <strong>No Naming Collisions:</strong> Unlike mixins or HOCs</li>
          </ul>

          <h2>Common Use Cases:</h2>
          <ul>
            <li>Mouse tracking</li>
            <li>Form state management</li>
            <li>Data fetching</li>
            <li>Window resize listeners</li>
            <li>Geolocation tracking</li>
            <li>Animation state</li>
          </ul>

          <h2>Alternative Patterns:</h2>
          <ul>
            <li>
              <strong>Custom Hooks:</strong> Modern alternative (preferred today)
            </li>
            <li>
              <strong>Higher-Order Components (HOC):</strong> Older pattern
            </li>
            <li>
              <strong>Component Composition:</strong> Passing components as children
            </li>
          </ul>
        </div>
      </div>
    </Fragment>
  );
}

export default RenderPropsDemo;
