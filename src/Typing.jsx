import React, { useEffect, useRef } from "react";
import Typed from "typed.js";

const Typing = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["TEXT GRADIENTS"],
      typeSpeed: 100,
      backSpeed: 50,
      startDelay: 1000,
      loop: false, // Faqat bir marta yozadi
      showCursor: false // Kursorni yashiradi
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className="text-center mt-20">
      <h1 className="text-6xl font-bold">
        <span className="bg-gradient-to-r from-pink-500 via-yellow-500 to-blue-500 text-transparent bg-clip-text">
          <span ref={el} />
        </span>
      </h1>
      <p className="mt-4 text-gray-400 text-lg">Make your headlines stand out</p>
    </div>
  );
};

export default Typing;