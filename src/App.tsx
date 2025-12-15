// src/App.tsx
import React from 'react';
import './App.css';
import FaultyTerminal from './components/FaultyTerminal';
import CardNav from './components/CardNav';
import logo from './logo.png';
import { LayoutTextFlip } from './components/ui/layout-text-flip';




type CardNavLink = {
  label: string;
  href?: string;
  ariaLabel?: string;
};

type CardNavItem = {
  label: string;
  bgColor: string;
  textColor: string;
  links: CardNavLink[];
};

const items: CardNavItem[] = [
  {
    label: "About",
    bgColor: "#0D0716",
    textColor: "#fff",
    links: [
      { label: "Company", href: "#company", ariaLabel: "About Company" },
      { label: "Careers", href: "#careers", ariaLabel: "About Careers" }
    ]
  },
  {
    label: "Projects",
    bgColor: "#170D27",
    textColor: "#fff",
    links: [
      { label: "Featured", href: "#featured", ariaLabel: "Featured Projects" },
      { label: "Case Studies", href: "#cases", ariaLabel: "Project Case Studies" }
    ]
  },
  {
    label: "Contact",
    bgColor: "#271E37",
    textColor: "#fff",
    links: [
      { label: "Email", href: "mailto:hello@example.com", ariaLabel: "Email us" },
      { label: "Twitter", href: "https://twitter.com", ariaLabel: "Twitter" },
      { label: "LinkedIn", href: "https://linkedin.com", ariaLabel: "LinkedIn" }
    ]
  }
];

function App() {

    const [active, setActive] = React.useState<string | null>(null);

  
  return (
    <div id="app-root" style={{ width: '100vw', height: '100vh' }}>
      {/* CardNav is a sibling so it layers above the faulty terminal via z-index */}
      <CardNav
        logo={logo}
        logoAlt="Company Logo"
        items={items}
        baseColor="#fff"
        menuColor="#d1d1d1ff"
        buttonBgColor="#032e5eff"
        buttonTextColor="#fff"
        ease="power3.out"
      />
     <div className="navbar-menu-wrapper" aria-hidden={false}>

</div>

<div className="layout-text-flip-wrapper">
  <LayoutTextFlip  />
</div>






      <div className="faulty-terminal-container">
        <FaultyTerminal
          scale={3}
          gridMul={[2, 1]}
          digitSize={1.2}
          timeScale={1}
          pause={false}
          scanlineIntensity={0.5}
          glitchAmount={0.5}
          flickerAmount={0.5}
          noiseAmp={1}
          chromaticAberration={0}
          dither={0}
          curvature={0.3}
          tint="#81F18A"
          mouseReact={true}
          mouseStrength={0.5}
          pageLoadAnimation={false}
          brightness={0.4}
        />
      </div>
    </div>
  );
}

export default App;
