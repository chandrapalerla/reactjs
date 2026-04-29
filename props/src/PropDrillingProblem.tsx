import { Fragment } from "react";

/**
 * PROBLEM: Prop Drilling
 * 
 * The theme prop is passed through multiple levels of components (App -> Header -> Nav -> Button)
 * even though only the Button component uses it. This is called "prop drilling".
 * 
 * This makes the code hard to maintain and refactor.
 */

interface ButtonProps {
  theme: string;
}

function Button({ theme }: ButtonProps) {
  return (
    <button style={{ backgroundColor: theme === "dark" ? "#333" : "#fff" }}>
      Click me
    </button>
  );
}

interface NavProps {
  theme: string;
}

function Nav({ theme }: NavProps) {
  return (
    <nav>
      <Button theme={theme} />
    </nav>
  );
}

interface HeaderProps {
  theme: string;
}

function Header({ theme }: HeaderProps) {
  return (
    <header>
      <Nav theme={theme} />
    </header>
  );
}

interface AppProps {
  theme: string;
}

function PropDrillingProblem({ theme }: AppProps) {
  return (
    <Fragment>
      <h1>Prop Drilling Problem Example</h1>
      <p>Notice how 'theme' prop is passed through Header → Nav → Button</p>
      <Header theme={theme} />
    </Fragment>
  );
}

export default PropDrillingProblem;
