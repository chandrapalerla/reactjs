import { Fragment } from "react";

/**
 * ALTERNATIVE SOLUTION: Component Composition
 * 
 * Instead of passing props through intermediate components,
 * we can compose components in a way that avoids prop drilling.
 * 
 * The idea: Pass the components that need the theme directly as children,
 * rather than having intermediate components pass props down.
 */

interface ThemedButtonProps {
  theme: string;
}

function ThemedButton({ theme }: ThemedButtonProps) {
  return (
    <button style={{ backgroundColor: theme === "dark" ? "#333" : "#fff" }}>
      Click me
    </button>
  );
}

// Instead of Nav receiving theme and passing it to Button,
// we pass the Button component to Nav
interface NavProps {
  children: React.ReactNode;
}

function Nav({ children }: NavProps) {
  return <nav>{children}</nav>;
}

interface HeaderProps {
  children: React.ReactNode;
}

function Header({ children }: HeaderProps) {
  return <header>{children}</header>;
}

function ComponentCompositionSolution({ theme }: { theme: string }) {
  return (
    <Fragment>
      <h1>Component Composition Solution</h1>
      <p>Components receive children instead of specific props</p>
      <Header>
        <Nav>
          <ThemedButton theme={theme} />
        </Nav>
      </Header>
    </Fragment>
  );
}

export default ComponentCompositionSolution;
