import { useEffect, useState } from "react";

const Timer = () => {
  const [secound, setSecound] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecound(secound + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secound]);
  console.log(secound);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      Time: {secound}s
    </div>
  );
};

export default Timer;
