// pages/index.tsx
import { FC } from 'react';

const Home: FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center">
      <header className="bg-blue-600 text-white w-full py-12">
        <h1 className="text-4xl font-bold">Welcome to My Simple Home Page</h1>
        <p className="text-lg mt-2">Built with Next.js, TypeScript, and Tailwind CSS</p>
      </header>

      <main className="flex flex-col items-center justify-center flex-grow space-y-6 mt-12 px-6">
        <p className="text-xl text-gray-700">
          This is a simple Next.js project. It's designed to be fast and easy to use.
        </p>

        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
          <button className="bg-gray-300 text-black px-6 py-3 rounded-lg hover:bg-gray-400 transition">
            Learn More
          </button>
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-4 mt-12">
        <p className="text-sm">© 2025 My Simple Website</p>
      </footer>
    </div>
  );
};

export default Home;
