import React from "react";
import book from "/src/assets/book.png";

function Banner() {
  return (
    <div className="max-w-screen-2xl mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10 items-center">
      
      {/* Left Section */}
      <div className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-32 space-y-8">
        <h1 className="text-4xl font-bold leading-snug">
          Hello!{" "}
          <span style={{ color: "#ff6600" }}>
            Welcome to a place where learning never stops
          </span>{" "}
          — let’s discover something new every day.
        </h1>

        <p className="text-lg text-gray-700">
          We believe learning should be exciting, simple, and inspiring. This is
          your space to explore ideas, ask questions, and grow at your own pace.
          Together, let’s make learning more than a habit — let’s make it a
          lifestyle.
        </p>

        {/* Gmail Input Field */}
        <div className="space-y-3">
          <label className="input flex items-center gap-2 border rounded-md p-2">
            <svg
              className="h-5 opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l9 6 9-6M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
              />
            </svg>
            <input
              type="email"
              className="grow outline-none"
              placeholder="Enter your Gmail"
            />
          </label>
        </div>

        <button className="btn mt-6 btn-secondary">Get Started</button>
      </div>

      {/* Right Section (Image) */}
      <div className="order-1 w-full md:w-1/2 flex justify-center">
        <img src={book} className="w-80 md:w-96" alt="Book illustration" />
      </div>
    </div>
  );
}

export default Banner;
