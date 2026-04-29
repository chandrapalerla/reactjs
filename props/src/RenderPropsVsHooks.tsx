import { Fragment, useState } from "react";

/**
 * RENDER PROPS vs CUSTOM HOOKS
 *
 * Both patterns solve the same problem: sharing stateful logic between components.
 * This example shows how to implement the same functionality both ways.
 */

// ============================================
// APPROACH 1: RENDER PROPS (Traditional)
// ============================================

interface MousePositionRenderPropsProps {
  render: (position: { x: number; y: number }) => React.ReactNode;
}

function MousePositionRenderProps({ render }: MousePositionRenderPropsProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setPosition({ x: event.clientX, y: event.clientY });
  };

  return (
    <div onMouseMove={handleMouseMove} style={{ minHeight: "200px", border: "2px solid #ddd", padding: "20px" }}>
      {render(position)}
    </div>
  );
}

// ============================================
// APPROACH 2: CUSTOM HOOK (Modern)
// ============================================

interface Position {
  x: number;
  y: number;
}

function useMousePosition(): Position {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setPosition({ x: event.clientX, y: event.clientY });
  };

  return { x: position.x, y: position.y, handleMouseMove } as any;
}

// Component that uses the hook
function MouseTrackerWithHook() {
  const { x, y, handleMouseMove } = useMousePosition() as any;

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{ minHeight: "200px", border: "2px solid #4CAF50", padding: "20px" }}
    >
      <p>Mouse Position (using Hook): X={x}, Y={y}</p>
    </div>
  );
}

// ============================================
// ADVANCED RENDER PROP: Counter with Increment/Decrement
// ============================================

interface CounterRenderPropProps {
  render: (counter: {
    count: number;
    increment: () => void;
    decrement: () => void;
  }) => React.ReactNode;
}

function Counter({ render }: CounterRenderPropProps) {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return <Fragment>{render({ count, increment, decrement })}</Fragment>;
}

// ============================================
// MAIN COMPARISON DEMO
// ============================================

export function RenderPropsVsHooksComparison() {
  return (
    <Fragment>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>Render Props vs Custom Hooks</h1>

        <div
          style={{
            backgroundColor: "#fff3cd",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "30px",
            borderLeft: "4px solid #ff9800",
          }}
        >
          <p>
            <strong>Note:</strong> Custom Hooks are the modern approach (React 16.8+).
            Render Props are still useful but less common now.
          </p>
        </div>

        {/* Render Props Example */}
        <div style={{ marginBottom: "40px" }}>
          <h2>Render Props Approach (Traditional)</h2>
          <p>Logic is encapsulated in the component, rendering is delegated to the prop function.</p>

          <MousePositionRenderProps
            render={({ x, y }) => (
              <div>
                <p>
                  <strong>Position:</strong> X={x}, Y={y}
                </p>
              </div>
            )}
          />
        </div>

        {/* Custom Hook Example */}
        <div style={{ marginBottom: "40px" }}>
          <h2>Custom Hook Approach (Modern)</h2>
          <p>Logic is in a hook, component manages rendering directly.</p>

          <MouseTrackerWithHook />
        </div>

        {/* Advanced Render Prop */}
        <div style={{ marginBottom: "40px" }}>
          <h2>Advanced Render Prop: Counter</h2>

          <Counter
            render={({ count, increment, decrement }) => (
              <div style={{ padding: "20px", backgroundColor: "#f0f0f0", borderRadius: "8px" }}>
                <div style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "20px" }}>
                  {count}
                </div>
                <button
                  onClick={increment}
                  style={{
                    padding: "10px 20px",
                    marginRight: "10px",
                    backgroundColor: "#4CAF50",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  +1
                </button>
                <button
                  onClick={decrement}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: "#f44336",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  -1
                </button>
              </div>
            )}
          />
        </div>

        {/* Comparison Table */}
        <div style={{ marginBottom: "40px" }}>
          <h2>Comparison</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5" }}>
                <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "left" }}>
                  Aspect
                </th>
                <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "left" }}>
                  Render Props
                </th>
                <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "left" }}>
                  Custom Hooks
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Modern</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>❌ Older pattern</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>✅ Recommended</td>
              </tr>
              <tr>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Readability</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Can be verbose</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Cleaner code</td>
              </tr>
              <tr>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Nesting</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Can cause "wrapper hell"</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>No nesting issues</td>
              </tr>
              <tr>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Flexibility</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>✅ Very flexible</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>✅ Very flexible</td>
              </tr>
              <tr>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Learning Curve</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Moderate</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>Easier</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Recommendation */}
        <div
          style={{
            backgroundColor: "#e8f5e9",
            padding: "20px",
            borderRadius: "8px",
            borderLeft: "4px solid #4CAF50",
          }}
        >
          <h2>Recommendation:</h2>
          <p>
            <strong>Use Custom Hooks</strong> for new React code. They are cleaner, easier to
            understand, and have been the standard since React 16.8 (2019).
          </p>
          <p>
            <strong>Render Props</strong> are still valid and useful for edge cases, but Custom Hooks
            should be your default choice.
          </p>
        </div>
      </div>
    </Fragment>
  );
}

export default RenderPropsVsHooksComparison;
