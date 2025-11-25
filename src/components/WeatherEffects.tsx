import { useEffect, useState } from "react";

interface WeatherEffectsProps {
  weatherCondition: string;
  timeOfDay: string;
}

export function WeatherEffects({
  weatherCondition,
  timeOfDay,
}: WeatherEffectsProps) {
  const [particles, setParticles] = useState<React.ReactElement[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: React.ReactElement[] = [];
      const weather = weatherCondition.toLowerCase();

      // Rain effect
      if (weather === "rain") {
        for (let i = 0; i < 50; i++) {
          const delay = Math.random() * 2;
          const left = Math.random() * 100;
          const duration = 0.5 + Math.random() * 0.5;

          newParticles.push(
            <div
              key={`rain-${i}`}
              className="rain-drop"
              style={{
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            />
          );
        }
      }

      // Snow effect
      else if (weather === "snow") {
        for (let i = 0; i < 30; i++) {
          const delay = Math.random() * 5;
          const left = Math.random() * 100;
          const duration = 3 + Math.random() * 2;
          const size = 2 + Math.random() * 3;

          newParticles.push(
            <div
              key={`snow-${i}`}
              className="snow-flake"
              style={{
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                width: `${size}px`,
                height: `${size}px`,
              }}
            />
          );
        }
      }

      // Stars for night time
      else if (
        timeOfDay === "night" &&
        (weather === "clear" || weather === "clouds")
      ) {
        for (let i = 0; i < 40; i++) {
          const top = Math.random() * 50;
          const left = Math.random() * 100;
          const delay = Math.random() * 3;
          const duration = 2 + Math.random() * 3;
          const size = 1 + Math.random() * 2;

          newParticles.push(
            <div
              key={`star-${i}`}
              className="star"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                width: `${size}px`,
                height: `${size}px`,
              }}
            />
          );
        }
      }

      // Gentle clouds
      else if (weather === "clouds" || weather === "mist") {
        for (let i = 0; i < 3; i++) {
          const top = 10 + Math.random() * 30;
          const delay = Math.random() * 10;
          const duration = 20 + Math.random() * 10;

          newParticles.push(
            <div
              key={`cloud-${i}`}
              className="floating-cloud"
              style={{
                top: `${top}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            />
          );
        }
      }

      setParticles(newParticles);
    };

    generateParticles();
  }, [weatherCondition, timeOfDay]);

  return (
    <div className="weather-effects-container">
      {particles}
      <style>{`
        .weather-effects-container {
          position: fixed;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        /* Rain drops */
        .rain-drop {
          position: absolute;
          top: -10px;
          width: 2px;
          height: 20px;
          background: linear-gradient(180deg, rgba(255,255,255,0.3), rgba(174,194,224,0.5));
          animation: rain-fall linear infinite;
          border-radius: 999px;
        }

        @keyframes rain-fall {
          to {
            transform: translateY(100vh);
          }
        }

        /* Snow flakes */
        .snow-flake {
          position: absolute;
          top: -10px;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
          animation: snow-fall linear infinite;
          box-shadow: 0 0 3px rgba(255, 255, 255, 0.5);
        }

        @keyframes snow-fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }

        /* Stars */
        .star {
          position: absolute;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
          animation: star-twinkle ease-in-out infinite;
          box-shadow: 0 0 3px rgba(255, 255, 255, 0.8);
        }

        @keyframes star-twinkle {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
        }

        /* Floating clouds */
        .floating-cloud {
          position: absolute;
          left: -200px;
          width: 150px;
          height: 60px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 100px;
          animation: cloud-float linear infinite;
          filter: blur(30px);
        }

        @keyframes cloud-float {
          to {
            transform: translateX(calc(100vw + 200px));
          }
        }
      `}</style>
    </div>
  );
}
