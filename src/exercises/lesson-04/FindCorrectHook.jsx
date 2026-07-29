// TOPIC: Choose the correct tool: useRef vs useState
// TASK: Make sure the button text updates when it is clicked
import { useState } from 'react';

export default function FindCorrectHook() {
  const [clickCount, setClickCount] = useState(0);

  function handleClick() {
    setClickCount((currentCount) => currentCount + 1);
  }

  return (
    <div>
      <h2>useRef vs useState Decision</h2>
      <button onClick={handleClick}>{clickCount} Clicks</button>
    </div>
  );
}

// Explanation:
// useState is correct because the count is displayed on the page. Calling its
// setter makes React render again and show the new number. useRef would remember
// a number, but changing it would not update the button text.
