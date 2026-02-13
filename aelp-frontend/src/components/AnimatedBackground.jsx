// import "../styles/animatedBg.css";

// export default function AnimatedBackground() {
//   return (
//     <div className="bg-container">

//       <div className="bg-blob blob1"></div>
//       <div className="bg-blob blob2"></div>
//       <div className="bg-blob blob3"></div>
//       <div className="bg-blob blob4"></div>

//     </div>
//   );
// }

import { useEffect } from "react";
import "../styles/animatedBg.css";

export default function AnimatedBackground() {

  useEffect(() => {
    const glow = document.querySelector(".mouse-glow");

    const move = (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="bg-wrapper">

      {/* grid */}
      <div className="grid-bg"></div>

      {/* mouse glow */}
      <div className="mouse-glow"></div>

    </div>
  );
}
