# Prop Drilling in React - Complete Guide

## What is Prop Drilling?

Prop drilling (also called "threading") occurs when you pass props through multiple levels of components that don't actually need those props, just to get them to a deeper component that does need them.

### Example Problem:
```
App (has theme) 
  ↓ passes theme
Header (doesn't use theme)
  ↓ passes theme
Nav (doesn't use theme)
  ↓ passes theme
Button (uses theme)
```

## Why is it a Problem?

1. **Code Maintenance**: Hard to refactor component tree
2. **Unclean Interfaces**: Components have props they don't use
3. **Tight Coupling**: Components depend on parent structure
4. **Readability**: Harder to understand data flow

## Solutions

### 1. ✅ Context API (Recommended for Most Cases)

**Best for:** Global values that don't change often (theme, user info, language)

**Advantages:**
- Built into React (no additional libraries)
- Perfect for 1-3 nested components
- Simple to implement
- Good performance for stable values

**When to Use:**
- Application theme
- User authentication
- Language/localization
- Global UI state

**Example Flow:**
```
ThemeProvider (sets up context)
  ↓ All children can access theme via useTheme()
Header (doesn't prop drill)
  ↓
Nav (doesn't prop drill)
  ↓
Button (accesses theme directly via hook)
```

### 2. 🔧 Component Composition

**Best for:** Flexible, reusable component architectures

**Advantages:**
- No context overhead
- Props remain explicit
- Easier to test
- Good for library components

**When to Use:**
- Reusable UI components
- When you want explicit prop dependencies
- Building component libraries

**Key Idea:**
Pass components as children instead of passing data through intermediate components.

### 3. 📦 State Management Libraries

**Best for:** Complex global state with frequent updates

**Libraries:**
- Redux
- Zustand
- Recoil
- Jotai

**Advantages:**
- Powerful DevTools
- Predictable state updates
- Good for complex state logic

**When to Use:**
- E-commerce apps with shopping cart
- Complex forms with validation
- Real-time collaboration
- Multiple interconnected state slices

### 4. 📍 Lifting State Carefully

**Best for:** Local component hierarchies

**The Idea:** Only lift state as high as needed, not to the root.

**Example:**
```
Form
  ↓ (lift state here if needed)
FormSection
  ↓ (not all the way to App!)
Input
```

## Quick Decision Guide

| Scenario | Solution |
|----------|----------|
| Theme, language, auth | Context API |
| Reusable components | Composition |
| Complex form with validation | Lift State (or Context) |
| E-commerce with cart | Redux / Zustand |
| Small app (<5 levels) | Props + Composition |
| Large app with many updates | Redux / Zustand |

## Best Practices

1. **Use Context API for global UI state** (theme, modal state)
2. **Use Component Composition for reusable components**
3. **Don't over-engineer** - simple prop passing is fine for 2-3 levels
4. **Keep Context values stable** - they cause re-renders on change
5. **Split Contexts** - separate concerns (Theme, User, Notifications)

## File Examples

1. **PropDrillingProblem.tsx** - Shows the problem
2. **ContextAPISolution.tsx** - Context API solution
3. **ComponentCompositionSolution.tsx** - Composition solution
4. **PropDrillingDemo.tsx** - Interactive comparison

Run `PropDrillingDemo` to see all three approaches in action!
