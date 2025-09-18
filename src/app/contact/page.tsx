"use client";
import React from "react";

const ContactPage: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-6">
        we can contact you <span className="font-semibold">email@aqsa.com</span>
      </p>
      <a href="/" className="text-blue-600 hover:underline">
        this is my simple next js project
      </a>
    </main>
  );
};

export default ContactPage;
