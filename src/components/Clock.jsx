import { useEffect, useState } from "react";

const Clock = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // Clean up interval on unmount
  }, []);

  return (
    <div className="flex flex-col items-center text-white">
      <h1 className="text-5xl md:text-7xl font-bold">
        {currentTime.toLocaleTimeString()}
      </h1>
      <p className="text-sm md:text-md font-medium">
        {currentTime.toLocaleDateString()}
      </p>
    </div>
  );
};

export default Clock;
