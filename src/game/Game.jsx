import React, { useState, useEffect, useRef } from "react";
import "./game.css";

export default function Game() {
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(true);

  let birdY = 150;
  let velocity = 0;
  const gravity = 0.5;

  let pipes = [
    { x: 300, height: 80 },
    { x: 500, height: 120 },
  ];

  const flap = () => {
    velocity = -7;
  };

  const resetGame = () => {
    birdY = 150;
    velocity = 0;
    pipes = [
      { x: 300, height: 80 },
      { x: 500, height: 120 },
    ];
    setRunning(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const loop = () => {
      ctx.clearRect(0, 0, 320, 200);

      // Update bird
      velocity += gravity;
      birdY += velocity;

      // Draw bird
      ctx.fillStyle = "#00eaff";
      ctx.fillRect(40, birdY, 20, 20);

      // Pipes movement + collision
      pipes.forEach(pipe => {
        pipe.x -= 2;

        // recycle pipe
        if (pipe.x < -50) {
          pipe.x = 320;
          pipe.height = Math.random() * 120 + 40;
        }

        // draw pipes
        ctx.fillStyle = "#ff2e88";
        ctx.fillRect(pipe.x, 0, 40, pipe.height); // top
        ctx.fillRect(pipe.x, pipe.height + 60, 40, 300); // bottom

        // collision detection
        if (
          pipe.x < 60 &&
          pipe.x > 20 &&
          (birdY < pipe.height || birdY > pipe.height + 60)
        ) {
          setRunning(false);
        }
      });

      // ground / ceiling
      if (birdY > 180 || birdY < 0) setRunning(false);

      if (running) {
        requestAnimationFrame(loop);
      } else {
        ctx.fillStyle = "white";
        ctx.font = "16px Arial";
        ctx.fillText("GAME OVER", 110, 100);
        ctx.fillText("Click to Restart", 95, 130);
      }
    };

    requestAnimationFrame(loop);
  }, [running]);

  return (
    <div
      className="game-wrapper"
      onClick={() => (running ? flap() : resetGame())}
    >
      <canvas ref={canvasRef} width={320} height={200} />
    </div>
  );
}
