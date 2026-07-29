export default function Child({ onIncrement }) {
  return <button onClick={onIncrement}>Increment Counter</button>;
}

// Explanation:
// The child receives the parent's increment function as a prop and calls it
// when the button is clicked.
