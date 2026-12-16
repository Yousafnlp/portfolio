import React from "react";

import Navbar from "../../components/Navbar";
import CursorGlow from "../../components/CursorGlow";
import CentralSection from "../../components/CentralSection";

const Main = () => {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#060608]">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-[28rem] left-1/2 -translate-x-1/2 w-[70rem] h-[48rem] rounded-full bg-[radial-gradient(closest-side,rgba(214,184,138,0.12),transparent)]" />
        <div className="absolute top-[40%] -left-[20rem] w-[40rem] h-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(120,119,198,0.06),transparent)]" />
      </div>
      <CursorGlow />
      <Navbar />
      <div className="relative z-10">
        <CentralSection />
      </div>
    </main>
  );
};

export default Main;
