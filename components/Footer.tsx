
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 mt-8">
      <div className="container mx-auto px-4 md:px-8 py-4 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} FitTrack AI. All Rights Reserved.</p>
        <p>Powered by AI, designed for your fitness journey.</p>
      </div>
    </footer>
  );
};

export default Footer;
