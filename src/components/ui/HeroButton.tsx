"use client";
import React, { useEffect } from "react";
import "./hero-button.css";

export const HeroButton: React.FC = () => {
  useEffect(() => {
    // Dynamically import Tweakpane only on client
    import("https://cdn.skypack.dev/tweakpane@4.0.4").then(({ Pane }) => {
      const config = {
        theme: "light",
        debug: false,
      };

      const ctrl = new Pane({
        title: "config",
        expanded: true,
      });

      const update = () => {
        document.documentElement.dataset.theme = config.theme;
        document.documentElement.dataset.debug = String(config.debug);
      };

      const sync = (event: any) => {
        if (
          !document.startViewTransition ||
          event.target.controller.view.labelElement.innerText !== "theme"
        ) {
          return update();
        }
        document.startViewTransition(() => update());
      };

      ctrl.addBinding(config, "debug", {
        label: "debug",
      });

      ctrl.addBinding(config, "theme", {
        label: "theme",
        options: {
          system: "system",
          light: "light",
          dark: "dark",
        },
      });

      ctrl.on("change", sync);
      update();
    });
  }, []);

  return (
    <div className="hero-button-wrapper">
      <div className="control">
        <div className="control__track">
          <div className="indicator"></div>
          <label htmlFor="free">Free</label>
          <input
            className="sr-only"
            type="radio"
            name="tier"
            id="free"
            defaultChecked
          />
          <div className="premium">
            <div className="indicator"></div>
            <label htmlFor="solo">
              <span>Solo</span>
              <span className="sr-only">Premium Solo</span>
            </label>
            <input className="sr-only" type="radio" name="tier" id="solo" />
            <label htmlFor="team">
              <span>Team</span>
              <span className="sr-only">Premium Team</span>
            </label>
            <input className="sr-only" type="radio" name="tier" id="team" />
          </div>
        </div>
      </div>

      <a
        className="bear-link"
        href="https://twitter.com/intent/follow?screen_name=jh3yy"
        target="_blank"
        rel="noreferrer noopener"
      >
        <svg
          className="w-9"
          viewBox="0 0 969 955"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="161.191"
            cy="320.191"
            r="133.191"
            stroke="currentColor"
            strokeWidth="20"
          ></circle>
          <circle
            cx="806.809"
            cy="320.191"
            r="133.191"
            stroke="currentColor"
            strokeWidth="20"
          ></circle>
          <circle
            cx="695.019"
            cy="587.733"
            r="31.4016"
            fill="currentColor"
          ></circle>
          <circle
            cx="272.981"
            cy="587.733"
            r="31.4016"
            fill="currentColor"
          ></circle>
          <path
            d="M564.388 712.083C564.388 743.994 526.035 779.911 483.372 779.911C440.709 779.911 402.356 743.994 402.356 712.083C402.356 680.173 440.709 664.353 483.372 664.353C526.035 664.353 564.388 680.173 564.388 712.083Z"
            fill="currentColor"
          ></path>
          <rect
            x="310.42"
            y="448.31"
            width="343.468"
            height="51.4986"
            fill="#FF1E1E"
          ></rect>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M745.643 288.24C815.368 344.185 854.539 432.623 854.539 511.741H614.938V454.652C614.938 433.113 597.477 415.652 575.938 415.652H388.37C366.831 415.652 349.37 433.113 349.37 454.652V511.741L110.949 511.741C110.949 432.623 150.12 344.185 219.845 288.24C289.57 232.295 384.138 200.865 482.744 200.865C581.35 200.865 675.918 232.295 745.643 288.24Z"
            fill="currentColor"
          ></path>
        </svg>
      </a>
    </div>
  );
};
