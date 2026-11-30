// @packages
import { useState } from "react";

// @app
import { checkDrumModelSession } from "@/app/experiments/onnx-runtime-check";

export function App() {
  const [isRunning, setIsRunning] = useState(false);

  async function handleTest() {
    if (isRunning) return;

    setIsRunning(true);

    try {
      await checkDrumModelSession();
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <main>
      <h1>MILONGA</h1>

      <button onClick={handleTest} disabled={isRunning}>
        {isRunning ? "Processing..." : "Test drum separation"}
      </button>
    </main>
  );
}
