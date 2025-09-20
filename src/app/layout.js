// src/app/layout.js
// This is the root layout that wraps every page in our app
// It includes the sidebar and sets up the overall structure

import './globals.css';
import Sidebar from '../components/Sidebar';

export const metadata = {
  title: 'Tally - Inventory Management',
  description: 'Simple inventory management system',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 font-sans antialiased">
        {/* Main container with flex layout */}
        <div className="flex h-screen">
          {/* Sidebar - fixed width, can collapse */}
          <Sidebar />
          
          {/* Main content area - takes remaining space */}
          <main className="flex-1 overflow-auto">
            {/* This is where individual pages will render */}
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}