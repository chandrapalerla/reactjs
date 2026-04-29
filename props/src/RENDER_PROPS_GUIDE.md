# Render Props Pattern - Complete Guide

## What are Render Props?

The **Render Props** pattern is a technique for sharing code between React components using a prop that is a function. This function returns what should be rendered.

### Simple Definition

Instead of a component deciding what to render, it receives a **function as a prop** that returns JSX.

```tsx
// The component receives a function as a prop
<MyComponent render={(data) => <div>{data}</div>} />
```

## Why Render Props?

### Problem it Solves

When you have stateful logic that needs to be shared between multiple components:
- Mouse position tracking
- Form state management
- Data fetching
- API subscriptions

Without render props or hooks, you'd have to duplicate this logic.

## How Render Props Work

### Basic Pattern

```tsx
interface MyComponentProps {
  render: (data: SomeData) => React.ReactNode;
}

function MyComponent({ render }: MyComponentProps) {
  const [data, setData] = useState(someInitialData);
  
  // ... do something with data ...
  
  return render(data);  // Call the function to render
}

// Usage
<MyComponent render={(data) => <div>{data}</div>} />
```

### Key Points

1. **The component manages state and logic**
2. **It receives a function as a prop** (typically called `render`)
3. **It calls that function with the data it manages**
4. **The function returns what should be rendered**

## Real-World Examples

### Example 1: Mouse Tracker

```tsx
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };
  
  return (
    <div onMouseMove={handleMouseMove}>
      {render(position)}
    </div>
  );
}

// Usage
<MouseTracker render={({ x, y }) => (
  <p>Mouse is at {x}, {y}</p>
)} />
```

### Example 2: Form with Render Props

```tsx
function Form({ render }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  
  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // validate...
  };
  
  return render({ values, errors, handleChange, handleSubmit });
}

// Usage
<Form render={({ values, errors, handleChange, handleSubmit }) => (
  <form onSubmit={handleSubmit}>
    <input onChange={handleChange} />
    {errors.email && <span>{errors.email}</span>}
    <button type="submit">Submit</button>
  </form>
)} />
```

### Example 3: Data Fetcher

```tsx
function DataFetcher({ url, render }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetch(url)
      .then(r => r.json())
      .then(data => { setData(data); setLoading(false); })
      .catch(error => { setError(error); setLoading(false); });
  }, [url]);
  
  return render({ data, loading, error });
}

// Usage
<DataFetcher 
  url="/api/posts"
  render={({ data, loading, error }) => (
    loading ? <p>Loading...</p> :
    error ? <p>Error: {error}</p> :
    <div>{data.map(item => <p key={item.id}>{item.title}</p>)}</div>
  )}
/>
```

## Common Names for the Render Prop

- `render` - Most common
- `children` - When using function as children pattern (see below)
- `component` - Less common

## Function as Children Pattern

A variation using `children` instead of `render`:

```tsx
function Counter({ children }) {
  const [count, setCount] = useState(0);
  
  return children(count, () => setCount(count + 1));
}

// Usage
<Counter>
  {(count, increment) => (
    <div>
      <p>{count}</p>
      <button onClick={increment}>+</button>
    </div>
  )}
</Counter>
```

## Advantages & Disadvantages

### ✅ Advantages

1. **Flexible** - Consumer has full control over what to render
2. **Share Logic** - Reuse stateful logic without code duplication
3. **No Naming Conflicts** - Unlike mixins or HOCs
4. **Explicit** - Clear which component provides which data
5. **Dynamic Rendering** - Can render different things conditionally

### ❌ Disadvantages

1. **"Wrapper Hell"** - Multiple nested render props can be hard to read
2. **Performance** - Render function called on every render (unless memoized)
3. **Verbose** - More code than hooks
4. **Less Familiar** - Newer developers may find it confusing

## Render Props vs Other Patterns

### vs Higher-Order Components (HOC)

```tsx
// HOC Pattern (older)
const WithMousePosition = (Component) => (props) => {
  const [position, setPosition] = useState({});
  return <Component {...props} position={position} />;
};

// Render Props (better in most cases)
<MouseTracker render={(position) => <MyComponent position={position} />} />
```

### vs Custom Hooks (Modern Standard)

```tsx
// Render Props
<MouseTracker render={(position) => <div>{position.x}</div>} />

// Custom Hook (preferred today)
function MyComponent() {
  const position = useMousePosition();
  return <div>{position.x}</div>;
}
```

**Custom Hooks are now the recommended approach** for sharing stateful logic.

## When to Use Render Props

### ✅ Good Use Cases

- Sharing complex stateful logic
- Building flexible/configurable components
- Library components that need flexibility
- When you need to share multiple values

### ❌ Avoid When

- You can use a custom hook instead
- Simple prop passing would work
- The logic is only used in one place

## Best Practices

1. **Avoid Deep Nesting** - Use multiple components or hooks instead
2. **Memoize Render Functions** - Prevent unnecessary re-renders
   ```tsx
   const renderContent = useCallback(
     (data) => <div>{data}</div>,
     []
   );
   <MyComponent render={renderContent} />
   ```

3. **TypeScript Support** - Define prop types clearly
   ```tsx
   interface MyComponentProps {
     render: (data: DataType) => React.ReactNode;
   }
   ```

4. **Combine with Other Patterns** - Use with composition and hooks

## Performance Considerations

```tsx
// ❌ Bad - Creates new function on every render
<MouseTracker render={(pos) => <div>{pos.x}</div>} />

// ✅ Good - Memoize the render function
const renderMousePosition = useCallback(
  (pos) => <div>{pos.x}</div>,
  []
);
<MouseTracker render={renderMousePosition} />
```

## Migration to Hooks

If you're migrating from Render Props to Hooks:

```tsx
// Old: Render Props
<DataFetcher url="/api" render={({ data }) => <div>{data}</div>} />

// New: Custom Hook
function MyComponent() {
  const data = useDataFetcher("/api");
  return <div>{data}</div>;
}

// Custom Hook Implementation
function useDataFetcher(url) {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch(url)
      .then(r => r.json())
      .then(setData);
  }, [url]);
  
  return data;
}
```

## Conclusion

**Render Props is a powerful pattern**, but with the introduction of React Hooks, it's generally better to use custom hooks for sharing stateful logic.

However, **Render Props is still useful** for:
- Building highly flexible components
- Library components
- Cases where you need extra control over rendering

**Key Takeaway:** Understand Render Props for code comprehension and legacy projects, but prefer Custom Hooks for new code.
