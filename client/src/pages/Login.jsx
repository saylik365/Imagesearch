import React from "react";

const Login = () => {
  const start = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <div className="bg-gray-900/70 border border-gray-700 rounded-2xl shadow-lg p-10 backdrop-blur-md text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-blue-400 mb-4 tracking-wide">
          Image Search App
        </h1>
        <p className="text-gray-300 mb-8 text-sm">
          Login with your Google account to start exploring images!
        </p>
        <button
          onClick={start}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:from-indigo-600 hover:to-blue-500 transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          <i className="fab fa-google mr-2"></i> Login with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
