import './App.css'
import { useState } from 'react'
import Greeting from './Greeting'
import PropDrillingDemo from './PropDrillingDemo'
import RenderPropsDemo from './RenderPropsDemo'
import RenderPropsVsHooksComparison from './RenderPropsVsHooks'

function App() {
  const [activeDemo, setActiveDemo] = useState<'greeting' | 'prop-drilling' | 'render-props' | 'comparison'>('greeting')

  return (
    <main className="app-container">
      <h1>React Props & Patterns</h1>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setActiveDemo('greeting')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: activeDemo === 'greeting' ? '#4CAF50' : '#ddd',
            color: activeDemo === 'greeting' ? '#fff' : '#000',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Props Basics
        </button>
        <button
          onClick={() => setActiveDemo('prop-drilling')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: activeDemo === 'prop-drilling' ? '#4CAF50' : '#ddd',
            color: activeDemo === 'prop-drilling' ? '#fff' : '#000',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Prop Drilling
        </button>
        <button
          onClick={() => setActiveDemo('render-props')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: activeDemo === 'render-props' ? '#4CAF50' : '#ddd',
            color: activeDemo === 'render-props' ? '#fff' : '#000',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Render Props
        </button>
        <button
          onClick={() => setActiveDemo('comparison')}
          style={{
            padding: '10px 20px',
            backgroundColor: activeDemo === 'comparison' ? '#4CAF50' : '#ddd',
            color: activeDemo === 'comparison' ? '#fff' : '#000',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Render Props vs Hooks
        </button>
      </div>

      <hr style={{ margin: '20px 0' }} />

      {activeDemo === 'greeting' && (
        <div>
          <h2>Props Basics</h2>
          <Greeting
            name="Ava"
            message="Props let you pass data from a parent component to a child component."
          />

          <Greeting
            name="Noah"
            message="This is a simple reusable component using typed props in TypeScript."
          />
        </div>
      )}

      {activeDemo === 'prop-drilling' && <PropDrillingDemo />}

      {activeDemo === 'render-props' && <RenderPropsDemo />}

      {activeDemo === 'comparison' && <RenderPropsVsHooksComparison />}
    </main>
  )
}

export default App
