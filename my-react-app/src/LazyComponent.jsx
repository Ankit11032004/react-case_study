import React from 'react'

const LazyComponent = () => {
  return (
    <div className="lazy-component">
      <h3>This is a Lazy Loaded Component</h3>
      <p>This component was loaded on demand using React.lazy() and Suspense. This demonstrates code splitting in action.</p>
      <p>Check the Network tab in DevTools to see the separate chunk being loaded when you click the button.</p>
    </div>
  )
}

export default LazyComponent
