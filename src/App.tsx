/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Areas } from "./components/Areas";
import { Portfolio } from "./components/Portfolio";
import { About } from "./components/About";
import { Process } from "./components/Process";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D1B2A] font-sans text-[#0D1B2A]">
      <Header />
      <main>
        <Hero />
        <Areas />
        <Portfolio />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
