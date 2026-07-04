import React from "react";

interface DeviceMockupProps {
  children: React.ReactNode;
}

export default function DeviceMockup({ children }: DeviceMockupProps) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-radial from-purple-50 via-indigo-50 to-pink-50 overflow-hidden selection:bg-purple-200 relative">
      
      {/* Decorative large background blobs for depth */}
      <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float-slow -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float-medium -z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-64 md:w-80 h-64 md:h-80 bg-lavender-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-fast -z-10 pointer-events-none" />

      {/* Core App View - occupying the entire viewport */}
      <div className="flex-1 w-full flex flex-col relative overflow-hidden">
        {children}
      </div>
    </div>
  );
}

