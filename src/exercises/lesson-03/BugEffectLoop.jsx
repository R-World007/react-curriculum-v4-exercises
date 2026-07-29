//src/exercises/lesson-03/BugEffectLoop.jsx

/* 
  BUG #1 — Effect Issue 

  This component uses useState and useEffect to update a value.
  The effect is running on every render, which causes the
  component to behave incorrectly.
  */

import { useEffect, useState } from 'react';

export default function BugEffectLoop() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // This state update is intentional: the exercise requires one update on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCount((currentCount) => currentCount + 1);
  }, []);

  return <p>Bug 1 Count: {count}</p>;
}

// Explanation:
// Without the empty dependency array, the effect ran after every render. Each
// run changed the count and caused another render. The empty array makes the
// effect run only once, when the component first appears on the page.
