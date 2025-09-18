"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <img
        src="https://via.placeholder.com/600x300"
        alt="Sample"
        className="rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-700 mb-6">
        This is a simple Next.js 15 + TypeScript + Tailwind CSS project.
      </p>
      <nav className="flex gap-4">
        <a href="/contact" className="text-blue-600 hover:underline">
          contact us
        </a>
      </nav>
    </main>
  );
};

export default HomePage;
