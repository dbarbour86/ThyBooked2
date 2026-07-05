# Problem Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, scroll-activated problem section matching the supplied reference and interaction specification.

**Architecture:** A lightweight Vite page renders semantic statement markup, a focused JavaScript observer module owns activation behavior, and CSS owns the visual treatment and slash animation. Vitest with JSDOM verifies the observer contract before production behavior is implemented.

**Tech Stack:** Vite, vanilla JavaScript, CSS, Vitest, JSDOM

---

### Task 1: Bootstrap the Prototype

**Files:**
- Create: Vite starter files in the project root
- Modify: `package.json`

- [ ] **Step 1:** Run the Product Design prototype bootstrap script against the workspace.
- [ ] **Step 2:** Install dependencies using the available Windows Node runtime.
- [ ] **Step 3:** Add Vitest and JSDOM as development dependencies.

### Task 2: Specify Observer Behavior

**Files:**
- Create: `src/problem-section.test.js`
- Create: `src/problem-section.js`

- [ ] **Step 1:** Write failing tests asserting center-band observer configuration and active-class toggling.
- [ ] **Step 2:** Run the focused test and confirm failure because the behavior module is missing.
- [ ] **Step 3:** Implement `initProblemStatements` with an injected observer constructor.
- [ ] **Step 4:** Run tests and confirm they pass.

### Task 3: Build the Section

**Files:**
- Modify: `index.html`
- Modify: `src/main.js`
- Modify: `src/style.css`

- [ ] **Step 1:** Write failing DOM assertions for all three exact statements.
- [ ] **Step 2:** Run the tests and confirm the missing markup failure.
- [ ] **Step 3:** Add semantic markup, responsive charcoal layout, inactive and active type states, and the animated slash accent.
- [ ] **Step 4:** Run all tests and confirm they pass.

### Task 4: Verify Fidelity

**Files:**
- Create: `design-qa.md`
- Create: `artifacts/problem-section-desktop.png`
- Create: `artifacts/problem-section-mobile.png`

- [ ] **Step 1:** Build the production bundle.
- [ ] **Step 2:** Start the local preview and capture desktop and mobile states.
- [ ] **Step 3:** Compare the source and implementation at matching crops, then fix P0, P1, and P2 issues.
- [ ] **Step 4:** Record the passing QA result with evidence paths.

## Self-Review

The plan covers exact copy, observer behavior, visual states, responsive layout, reduced motion, production build, and visual QA. It contains no unresolved placeholders. The observer API and active class names remain consistent across tests and implementation.
