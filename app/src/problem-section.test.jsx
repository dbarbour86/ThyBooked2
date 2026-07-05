// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "./App.jsx";
import { initNavigation } from "./navigation.js";
import { initProblemStatements } from "./problem-section.js";

describe("problem statement observer", () => {
  it("uses a narrow center band and activates only intersecting statements", () => {
    document.body.innerHTML = `
      <h2 data-problem-statement></h2>
      <h2 data-problem-statement></h2>
    `;

    let callback;
    let options;
    const observed = [];
    class FakeObserver {
      constructor(nextCallback, nextOptions) {
        callback = nextCallback;
        options = nextOptions;
      }
      observe(element) {
        observed.push(element);
      }
      disconnect() {}
    }

    initProblemStatements(document, FakeObserver);
    const statements = [...document.querySelectorAll("[data-problem-statement]")];
    callback([
      { target: statements[0], isIntersecting: true },
      { target: statements[1], isIntersecting: false },
    ]);

    expect(options).toEqual({ root: null, rootMargin: "-42% 0px -42% 0px", threshold: 0 });
    expect(observed).toEqual(statements);
    expect(statements[0].classList.contains("is-active")).toBe(true);
    expect(statements[1].classList.contains("is-active")).toBe(false);
  });

  it("removes the active state when a statement leaves the center band", () => {
    document.body.innerHTML = `<h2 class="is-active" data-problem-statement></h2>`;
    let callback;
    class FakeObserver {
      constructor(nextCallback) { callback = nextCallback; }
      observe() {}
      disconnect() {}
    }

    initProblemStatements(document, FakeObserver);
    const statement = document.querySelector("[data-problem-statement]");
    callback([{ target: statement, isIntersecting: false }]);

    expect(statement.classList.contains("is-active")).toBe(false);
  });
});

describe("problem section markup", () => {
  it("renders all three exact problem statements", () => {
    const html = renderToStaticMarkup(<App />);
    const container = document.createElement("div");
    container.innerHTML = html;
    const statements = [...container.querySelectorAll("[data-problem-statement]")]
      .map((element) => element.textContent.replace(/\s+/g, " ").trim());

    expect(statements).toEqual([
      "YOUR REPUTATION IS INVISIBLE.",
      "YOUR WEBSITE IS A PAPERWEIGHT.",
      "YOUR LEADS GO SOMEWHERE ELSE.",
    ]);
  });
});

describe("full landing page", () => {
  it("renders every major section and the local hero artwork", () => {
    const html = renderToStaticMarkup(<App />);
    const container = document.createElement("div");
    container.innerHTML = html;

    expect(container.querySelector("[data-site-header]")).not.toBeNull();
    expect(container.querySelector("#hero")).not.toBeNull();
    expect(container.querySelector("#problem")).not.toBeNull();
    expect(container.querySelector("#method")).not.toBeNull();
    expect(container.querySelector("#diagnostic")).not.toBeNull();
    expect(container.querySelector("#proof")).not.toBeNull();
    expect(container.querySelector("#contact")).not.toBeNull();
    expect(container.querySelector("footer")).not.toBeNull();
    expect(container.querySelector('.hero__art[src="/assets/booking-vortex.png"]')).not.toBeNull();
  });

  it("uses valid in-page destinations for visible links", () => {
    const html = renderToStaticMarkup(<App />);
    const container = document.createElement("div");
    container.innerHTML = html;
    const links = [...container.querySelectorAll("a[href^='#']")];

    expect(links.length).toBeGreaterThan(5);
    links.forEach((link) => {
      expect(container.querySelector(link.getAttribute("href"))).not.toBeNull();
    });
  });
});

describe("mobile navigation", () => {
  it("toggles from the menu button and closes after a nav link is selected", () => {
    document.body.innerHTML = `
      <header data-site-header>
        <button data-menu-toggle aria-expanded="false"></button>
        <nav data-site-nav><a href="#method">Method</a></nav>
      </header>
    `;

    const cleanup = initNavigation(document);
    const header = document.querySelector("[data-site-header]");
    const button = document.querySelector("[data-menu-toggle]");
    const link = document.querySelector("[data-site-nav] a");

    button.click();
    expect(header.classList.contains("is-menu-open")).toBe(true);
    expect(button.getAttribute("aria-expanded")).toBe("true");

    link.click();
    expect(header.classList.contains("is-menu-open")).toBe(false);
    expect(button.getAttribute("aria-expanded")).toBe("false");
    cleanup();
  });
});
