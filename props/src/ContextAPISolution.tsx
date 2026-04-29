import { createContext, useContext, Fragment } from "react";

/**
 * SOLUTION: Using Context API
 * 
 * Context API allows us to pass data through the component tree without having to pass
 * props down manually at every level.
 * 
 * Benefits:
 * - Cleaner component signatures
 * - Easier to maintain and refactor
 * - Perfect for global values like theme, user data, etc.
 */

// Step 1: Create a Context
interface ThemeContextType {
  theme: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Step 2: Create a Provider Component
interface ThemeProviderProps {
  children: React.ReactNode;
  themeValue: string;
}

function ThemeProvider({ children, themeValue }: ThemeProviderProps) {
  return (
    <ThemeContext.Provider value={{ theme: themeValue }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Step 3: Create a Custom Hook to use the Context
function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

// Step 4: Use the Hook in Components (No prop drilling needed!)
function Button() {
  const { theme } = useTheme();
  return (
    <button style={{ backgroundColor: theme === "dark" ? "#333" : "#fff" }}>
      Click me
    </button>
  );
}

function Nav() {
  return (
    <nav>
      <Button />
    </nav>
  );
}

function Header() {
  return (
    <header>
      <Nav />
    </header>
  );
}

function ContextAPISolution({ theme }: { theme: string }) {
  return (
    <ThemeProvider themeValue={theme}>
      <Fragment>
        <h1>Context API Solution</h1>
        <p>Notice how components don't need to pass 'theme' prop anymore!</p>
        <Header />
      </Fragment>
    </ThemeProvider>
  );
}

export default ContextAPISolution;
