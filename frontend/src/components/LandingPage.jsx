import React from "react";
import TickerBar from "@/components/TickerBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ArticleGrid from "@/components/ArticleGrid";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const LandingPage = () => {
  return (
    <div
      data-testid="tnn-landing"
      className="min-h-screen bg-[var(--tnn-black)] text-white"
      id="top"
    >
      <TickerBar />
      <Header />
      <main>
        <Hero />
        <ArticleGrid />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
