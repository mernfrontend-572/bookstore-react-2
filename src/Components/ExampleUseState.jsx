import { useState } from "react";

const ExampleUseState = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const incrementCount = () => {
    setCount(count + step);
  };

  const decrementCount = () => {
    if (count > 0) {
      setCount(count - step);
    }
  };

  const resetCount = () => {
    setCount(0);
  };

  const changeValue = (e) => {
    setStep(Number(e?.target?.value));
  };
  console.log(step);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-lg p-8 w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">useState Counter</h1>

        <p className="text-6xl font-bold my-6">{count}</p>

        <div className="flex gap-2 justify-center mb-4">
          <button
            onClick={decrementCount}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            − {step}
          </button>
          <button
            onClick={resetCount}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Reset
          </button>
          <button
            onClick={incrementCount}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            + {step}
          </button>
        </div>

        <label className="text-sm text-gray-600">
          Step:{" "}
          <input
            type="number"
            min="1"
            defaultValue={1}
            onChange={changeValue}
            className="w-16 border rounded px-2 py-1 text-center"
          />
        </label>
      </div>
    </div>
  );
};

export default ExampleUseState;
