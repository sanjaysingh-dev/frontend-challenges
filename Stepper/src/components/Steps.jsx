import React from "react";

const Steps = ({ step, milestone, setMileStone }) => {
  return (
    <div className="flex flex-col items-center gap-5">
      <div
        className={`border rounded-full h-8 w-8 flex items-center justify-center cursor-pointer
          ${
            step < milestone
              ? "bg-green-500 text-white border-green-500"
              : step === milestone
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-gray-200 text-black border-gray-300"
          }`}
        onClick={() => {
          setMileStone(step);
        }}
      >
        {step < milestone ? "✓" : step}
      </div>
      <div>
        {step === 1
          ? "Contact Details"
          : step === 2
            ? "Shipping Address"
            : step === 3
              ? "Payment"
              : "Delivered"}
      </div>
    </div>
  );
};

export default Steps;
