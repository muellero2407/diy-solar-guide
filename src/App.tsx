/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SectionFoundations } from './components/SectionFoundations';
import { SectionLegal } from './components/SectionLegal';
import { SectionMontage } from './components/SectionMontage';
import { SectionToolsAndBuying } from './components/SectionToolsAndBuying';
import { SectionInquiryForm } from './components/SectionInquiryForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SectionFoundations />
        <SectionLegal />
        <SectionMontage />
        <SectionToolsAndBuying />
        <SectionInquiryForm />
      </main>
      <Footer />
    </div>
  );
}
