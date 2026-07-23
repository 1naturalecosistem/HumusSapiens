import "@/App.css";
import { LangProvider } from "@/lib/i18n";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ChiSiamo from "@/components/ChiSiamo";
import Agricampeggio from "@/components/Agricampeggio";
import BeeHumus from "@/components/BeeHumus";
import RAccolti from "@/components/RAccolti";
import IlLuogo from "@/components/IlLuogo";
import Contatti from "@/components/Contatti";

function App() {
  return (
    <LangProvider>
      <SmoothScroll>
        <div className="App relative bg-[#F5F3E9]">
          <div className="grain-overlay" aria-hidden="true" />
          <Header />
          <main>
            <Hero />
            <ChiSiamo />
            <Agricampeggio />
            <BeeHumus />
            <RAccolti />
            <IlLuogo />
            <Contatti />
          </main>
        </div>
      </SmoothScroll>
    </LangProvider>
  );
}

export default App;
