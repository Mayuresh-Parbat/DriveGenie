import { useEffect } from "react";

function FavoriteFlyer({ flyer, onComplete }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 850);

    return () => window.clearTimeout(timer);
  }, [flyer, onComplete]);

  if (!flyer) {
    return null;
  }
  
  return (
    <span
      className="favorite-flyer"
      style={{
        left: `${flyer.startX}px`,
        top: `${flyer.startY}px`,
        "--fly-x": `${flyer.endX - flyer.startX}px`,
        "--fly-y": `${flyer.endY - flyer.startY}px`,
      }}
      aria-hidden="true"
    >
      ♥
    </span>
  );
}

export default FavoriteFlyer;
