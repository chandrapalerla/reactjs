# React JS Complete Topics Guide

## 1. Fundamentals
- Imperative Programming: Used in Core java, C,C++

Step by step control: You explicitly tell the program each step.
Example:
	const numbers = [1, 2, 3, 4];
	const doubled = [];
	for (let i = 0; i < numbers.length; i++) {
	  doubled.push(numbers[i] * 2);
	}
console.log(doubled);

- Declarative Programming: Used in React, SQL, Functional Programming

You tell what you want, not how to do it.
Example:
		const numbers = [1, 2, 3, 4];
		const doubled = numbers.map(n => n * 2);
		console.log(doubled);
		
- Functional Programming
 
 Functional programming is a style of programming that emphasizes the evaluation of expressions rather than the execution of commands. 
 It is basically a subset of declarative programming and is sometimes defined in opposition to object-oriented programming (OOP) and procedural programming
 
- Pure Functions
	Always returns the same output for the same input
	Has no side effects (does not modify external variables, DOM, API, etc.)
	
- Higher-Order Functions

 A function that accepts a function as an argument, or returns a function, is known as a higher-order function
 The most frequently used example of a higher-order function is a callback function:
myBtn.addEventListener("click", function (e) {
  console.log(`Click event: ${e}`);
});

- What is React?
	A JavaScript library for building user interfaces, especially component-based SPAs.
	UI is broken into reusable components
	Uses declarative programming
	
	Advantages of React:
	1. Lightweight Core and Flexible Ecosystem
	2. Stable API and Backward Compatibility
	3. Strong Browser Support
	4. Tooling and Editor Independence (Visual Studio Code,Web Storm)
	5. Component‑Driven Architecture: Components allow you to split the UI into small, independent, and reusable pieces. Each component encapsulates its own structure, logic, and behavior
	
- SPA vs MPA

	SPA → Fast, smooth UX: Loads one HTML page,Updates content dynamically (no full reload). Gmail, React Apps
	MPA → Better SEO (traditionally): Each request loads a new HTML page. tradinational websites

- React project Setup

	Using Create React App (CRA)
		npx create-react-app my-app
		cd my-app
		npm start
	Using Vite for React
		Vite (pronounced "veet") is a modern alternative to CRA that focuses on speed and simplicity. 
		It uses native ES Modules during development for faster builds and a more efficient workflow.
		npm create vite@latest my-app --template react
		cd my-app
		npm install
		npm run dev
		
- Virtual DOM : The Virtual DOM (Document Object Model) is a lightweight, in-memory representation of the actual DOM. React creates this virtual copy of the DOM to 				optimize updates and improve performance.
				Instead of directly modifying the real DOM when changes occur, React updates the Virtual DOM first. After that, it calculates the differences between the current Virtual DOM and the new one, determines the minimal changes needed, and applies only those updates to the real DOM. This process is known as reconciliation.
- How the Virtual DOM Works
				React creates a Virtual DOM tree (a lightweight JavaScript object representation of the UI).
				When changes occur (e.g., state or props updates), React:
				Generates a new Virtual DOM tree.
				Compares it with the old Virtual DOM tree using a diffing algorithm.
				Calculates the minimal set of changes (additions, updates, deletions).
				Only the calculated changes are applied to the real DOM.
- Reconciliation in Detail
             The process of updating the real DOM based on changes in the Virtual DOM is called reconciliation. Key features of this process include:
			 1.  Batch Updates: React groups multiple updates together and applies them all at once to reduce the number of real DOM updates. This minimizes 					repaints and improves performance.
			 2. Diffing Algorithm: React uses an efficient algorithm to compare two Virtual DOM trees:
				If the root elements are of different types, the old tree is completely replaced.
				If the elements have the same type, React updates only the changed attributes and content.
			3. Keys for Efficient Updates
				When working with lists, React uses the key prop to identify elements. This helps React match elements between renders more efficiently:
				Without a key, React might unnecessarily re-render unchanged elements.
				With a key, React knows which elements have moved, been added, or been removed.
- Elements
  React elements are plain JavaScript objects that describe what should appear on the UI.
	  Example:
	  const element = React.createElement(
	  "h1",
	  { className: "title" },
	  "Hello Komali"
	);
- JSX (JavaScript XML)
   JSX is a syntax sugar that lets you write HTML-like code inside JavaScript.
	   const element = <h1 className="title">Hello Komali</h1>;
	   Easier and more readable than createElement
- Babel
		A JavaScript compiler that converts modern JS (ES6+, JSX) into browser-compatible JavaScript.
		Example: 
		// JSX
		const el = <h1>Hello</h1>;
		// Babel converts to
		const el = React.createElement("h1", null, "Hello");

- Component-Based Architecture

## 2. Components
- Functional Components: These are JavaScript functions that accept "props" as an argument and return JSX to define the UI. They are lightweight and have become 						  the industry standard with the introduction of React Hooks.
						 Regular Function Exmaple: Function Greeting(){
						 retrun <h1> Hello , Komali </h1>
						 }
						 
						 Arrow Function Example: 
						 const Greeting =>(){
						 return <h1>Hello , Komali</h1>
						 };
						 
- Class Components : These are ES6 classes that extend React.Component. They were historically used to manage state and lifecycle methods, though they are less 					common in modern development.
					Class Component Extend with React.Component:
					import React from "react";
					class Greeting extends React.Component{
					  render(){
					  return <h1>hello , Komlai</h1>
					}
					Class Component Extend with React.pureComponent:
					import React from "react";
					class Greeting extends React.pureComponent{
					  render(){
					  return <h1>hello , Komlai</h1>
					}
Final Recommendation
		Use Arrow Function Components + Hooks for almost everything today.
		
		Feature				React.Component			React.PureComponent
		Re-render behavior	Always re-renders		Re-renders only if data changes
		Comparison			No comparison			Shallow comparison
		Performance			Less optimized			More optimized
React components use props (short for "properties") to pass data from a parent component to a child, and state to manage local data that changes over time.

- Fragments
		React Fragments let you group multiple JSX elements without adding an extra DOM node (like a <div>).
		React components must return a single parent element.
		Fragments solve this without polluting the DOM.
		You can use either the short syntax <>...</> or the long form <React.Fragment>...</React.Fragment>. Both produce the same result.
		The key difference is that no extra <div> is added to the real DOM.
		Benefits of Fragments:
			Fewer unnecessary DOM nodes
			Better performance for large applications
			Cleaner and more semantic JSX
			Less work for the Virtual DOM
			
Component Types:
		1.Parent and child:
				In React, parent and child components are just components that are connected through composition and props.
				Parent component → holds data / logic
				Child component → receives data via props and displays it
		2.Layout component
		3.Error Buondaries
		4.Higher- order Components: A Higher-Order Component is a function that takes a component and returns a new component with enhanced functionality.
					For legacy we can use HOC, new React Projects use Hooks
		5.Modal Component in React: React Portals
## 3. Props & State
- Props
		They are read-only and hold information passed from a parent component to its corresponding child.
		Props are a read-only JavaScript object passed from a parent component to a child.
		A child component must never modify its own props.
		Use destructuring in function arguments for cleaner, more readable code.
		Use the rest/spread operator (...rest) to forward remaining props to underlying elements.
- Prop drilling
		Prop Drilling = Passing props through multiple intermediate components just to reach a deeply nested child
		How do you avoid prop drilling :
					Context API
					Component composition
					State management libraries (Redux, Zustand)
					Lifting state carefully
- Render props
      A Render Prop is a simple and powerful React pattern used for sharing logic between components. 
	  It involves passing a function as a prop to a component, where the function dictates how the component should render.
	  use cases: 
			 You need to share behavior between components without duplicating code.
			 You want to make components highly customizable for rendering.
			You are dealing with complex logic (e.g., animations, form handling, or data fetching) that multiple components can share.

- State: State is a component’s memory that controls how the UI looks and behaves over time.
	Benefits of State
		Applications become easier to understand
		Reduced complexity
		Stateless components become reusable
		Encourages building many small, simple components

- State vs Props
														Props	State
		Can get initial value from parent component?	Yes		Yes
		Can be changed by parent component?	    		Yes		No
		Can set default values inside component?		Yes		Yes
		Can change inside component?					No		Yes
		Can set initial value for child components?		Yes		Yes
- Lifting State Up
- PropTypes : PropTypes is a runtime type-checking mechanism in React used to validate the props passed to components. It helps catch bugs during development by 			   warning you if the wrong data type is passed.
npm install prop-types
		Common PropTypes
			1. Primitive Types: string, number, object, array, bool, func
			2. Array of specific type
				Example: Component.propTypes = {
						  users: PropTypes.arrayOf(PropTypes.string)
						};
			3. Object with specific shape:
				Example: Component.propTypes = {
						  user: PropTypes.shape({
							name: PropTypes.string,
							age: PropTypes.number
						  })
						};
			4. Strict object shape (no extra fields allowed)
			    Example: Component.propTypes = {
						  user: PropTypes.exact({
							name: PropTypes.string,
							age: PropTypes.number
						  })
						};
			5. One of (Enum)
				 Example: Component.propTypes = {
						  status: PropTypes.oneOf(['success', 'error', 'loading'])
						};

## 4. Lifecycle Methods (Class Components)
- Mounting (componentDidMount)
- Updating (componentDidUpdate)
- Unmounting (componentWillUnmount)

## 5. Hooks (Modern React)
- useState
- useEffect
- useContext
- useReducer
- useMemo
- useCallback
- useRef
- Custom Hooks
- useActionState
- useFormStatus
- useOptimistic
- use

## 6. Event Handling
- Synthetic Events
- Event Binding

## 7. Conditional Rendering
- if/else
- ternary operator
- && operator

## 8. Lists & Keys
- Rendering Lists
- Keys importance

## 9. Forms Handling
- Controlled Components
- Uncontrolled Components
- Form Validation

## 10. Styling
- Important things
		Global Name spacing: Make sure your classes, IDs, and styles do not override or conflict with other styles
		Dependencies : React itself is lightweight, but styling solutions often require additional libraries or packages.
		Reusability : Ensure that your styles are reusable and scalable.
		Dead-code elimination: Avoid keeping styles that are no longer used.
- CSS : You write normal .css files and import them into components.
	Example:
	 .tittle{
		color: blue;
		font-size: 24px;
	 }
	
- Inline Styling: Used for dynamic styles
	Example:
			 <div
			  style={{
				color: isActive ? 'green' : 'red',
				fontSize: '20px'
			  }}
			>
			  Hello
			</div>
		  );
- CSS Modules : Avoids global CSS conflicts by making styles local to the component.
	Example:
		/* Button.module.css */
		.btn {
		  background-color: blue;
		  color: white;
		}
		
		import styles from './Button.module.css';
		function Button() {
		  return <button className={styles.btn}>Click</button>;
		}
- Styled Components((CSS-in-JS – very popular) : Used heavily in modern React apps
	npm install styled-components
- SCSS / SASS (Preprocessor styling)
	Features: Variables, Nesting,Mixins
	Example: 
	$primary: blue;
	.button {
	  background: $primary;
	  &:hover {
		background: darkblue;
	  }
	}
- Emotion (Modern CSS-in-JS alternative)
   Similar to styled-components but faster
   Example: 
			/** @jsxImportSource @emotion/react */
			import { css } from '@emotion/react';
			const style = css`
			  color: hotpink;
			`;
			function App() {
			  return <div css={style}>Hello</div>;
			}
- Tailwind CSS: Utility-first CSS framework
 Pros
	Very fast development
	No CSS files needed
	Highly responsive design support
	Best for modern UI (used in production apps, SaaS, startups)
 Cons
	HTML looks cluttered
	Learning curve for utility classes
	
	Example:
		function App() {
		  return (
			<button className="bg-blue-500 text-white p-3 rounded hover:bg-blue-700">
			  Click
			</button>
		  );
		}
- CSS-in-JS (JSS/Emotion): styles as JavaScript objects with unique generated class names; powerful but adds dependencies and build complexity.
- Styled Components: styles co-located with JSX via tagged template literals; excellent TypeScript support and automatic critical CSS.
- Tailwind CSS: utility-first, no custom class names required, built-in purging for production — fastest to learn once you know the utilities.
- Component Libraries (MUI, Ant Design, shadcn/ui): fastest way to ship consistent UI, but deep customisation is costly.
## 11. Routing
- React Router
- Route, Link, NavLink
- Dynamic Routing
- Nested Routes

## 12. State Management
- Context API
- Redux
- Redux Toolkit
- Zustand
- Recoil

## 13. API Integration
- Fetch API
- Axios
- Async/Await
- Error Handling

## 14. Performance Optimization
- React.memo
- useMemo
- useCallback
- Lazy Loading
- Code Splitting

## 15. Testing
- Jest
- React Testing Library
- Unit Testing

## 16. Advanced Concepts
- Portals
- Error Boundaries
- Suspense
- Concurrent Rendering

## 17. Security
- XSS Protection
- Sanitization

## 18. Build & Deployment
- Create React App
- Vite
- Environment Variables
- Production Build
- Deployment (Netlify, Vercel)

## 19. TypeScript with React
- Props typing
- State typing
- Interfaces & Types

## 20. Best Practices
- Folder Structure
- Reusable Components
- Code Splitting
- Clean Code

---

## Bonus (Interview Important)
- Virtual DOM vs Shadow DOM
- Hooks vs Class Components
- Redux vs Context API
- useEffect dependencies
- Key prop importance

---

## Real-World Topics (3–5 Years Experience)
- Micro Frontends
- SSR (Next.js)
- SEO Optimization
- Authentication (JWT, OAuth)
- Role-based UI
- Error Logging (Sentry)
- Performance Monitoring

---

## Project Ideas
- Task Manager App
- E-commerce UI
- Chat Application
- Dashboard with Charts

---

**End of React JS Topics Guide**
