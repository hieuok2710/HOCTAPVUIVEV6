import React, { useEffect, useState } from 'react';

const SnowEffect: React.FC = () => {
  const [snowflakes, setSnowflakes] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const flakes = [];
    const numberOfFlakes = 30; // Số lượng bông tuyết

    for (let i = 0; i < numberOfFlakes; i++) {
      const left = Math.random() * 100;
      const animationDuration = Math.random() * 5 + 5; // 5s - 10s
      const animationDelay = Math.random() * 5;
      const fontSize = Math.random() * 10 + 10; // 10px - 20px
      const opacity = Math.random() * 0.5 + 0.3;

      flakes.push(
        <div
          key={i}
          className="snowflake"
          style={{
            left: `${left}%`,
            animationDuration: `${animationDuration}s`,
            animationDelay: `${animationDelay}s`,
            fontSize: `${fontSize}px`,
            opacity: opacity,
          }}
        >
          ❄
        </div>
      );
    }
    setSnowflakes(flakes);
  }, []);

  return <>{snowflakes}</>;
};

export default SnowEffect;