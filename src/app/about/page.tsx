// pages/about.tsx
import { FC } from 'react';
import Image from 'next/image';

const About: FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center text-center px-4">
      <header className="bg-purple-600 text-white w-full py-12">
        <h1 className="text-4xl font-bold">About Us</h1>
        <p className="text-lg mt-2">Learn more about who we are</p>
      </header>

      <main className="max-w-2xl mt-12 space-y-6">
        <div className="flex flex-col items-center">
          <Image
            src="/catoo.jpg" // 👈 Make sure you have this image in your /public folder
            alt="Team Photo"
            width={400}
            height={300}
            className="rounded-lg shadow-md"
          />
        </div>

        <p className="text-gray-700 text-lg">
          We are a passionate team building simple and effective web experiences using modern tools
          like Next.js, TypeScript, and Tailwind CSS. Our mission is to make web development easier
          and more accessible for everyone.
        </p>
      </main>

      <footer className="bg-gray-800 text-white py-4 mt-12 w-full">
        <p className="text-sm">© 2025 About Page - All rights reserved</p>
      </footer>
    </div>
  );
};

export default About;
