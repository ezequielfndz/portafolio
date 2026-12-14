import { useEffect, useState } from "react";

const TYPE_MS = 85;
const DELETE_MS = 45;
const HOLD_MS = 1600;
const GAP_MS = 350;

function TypedText({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = words[index];
    let delay;
    let next;

    if (!deleting && text === word) {
      delay = HOLD_MS;
      next = () => setDeleting(true);
    } else if (deleting && text === "") {
      delay = GAP_MS;
      next = () => {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      };
    } else if (deleting) {
      delay = DELETE_MS;
      next = () => setText(word.slice(0, text.length - 1));
    } else {
      delay = TYPE_MS;
      next = () => setText(word.slice(0, text.length + 1));
    }

    const id = setTimeout(next, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index, words]);

  return (
    <span className="hero-typed" aria-hidden="true">
      {text}
      <span className="typed-caret"></span>
    </span>
  );
}

export default TypedText;