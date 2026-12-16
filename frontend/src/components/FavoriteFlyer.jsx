import { useEffect } from "react";

function FavoriteFlyer({ flyer, onComplete }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 850);

    return () => window.clearTimeout(timer);
  }, [flyer, onComplete]);

  if (!flyer) {
    return null;
  }
