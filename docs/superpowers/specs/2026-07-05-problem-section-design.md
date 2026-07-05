# Thy Booked Problem Section Design

## Purpose

Create a dramatic scroll chapter that turns three business-growth failures from muted observations into stark, unavoidable statements.

## Visual Direction

- Deep charcoal viewport with generous vertical space.
- Three uppercase, condensed sans-serif statements at editorial scale.
- Inactive statements use 15% white; the statement nearest the viewport center becomes absolute white.
- Each active statement receives a thin, sharp red diagonal slash that draws into place.
- Composition follows the supplied reference while preserving the requested Thy Booked palette and premium minimalism.

## Interaction

An Intersection Observer watches each statement using a narrow center band. Entering the band activates that statement; leaving returns it to muted white. A single active statement is preferred when observer events overlap. Reduced-motion users receive the final accent state without animation.

## Responsive Behavior

The type scales fluidly with `clamp()`. Desktop statements occupy an assertive but readable measure; narrow screens reduce the line length and slash travel while retaining the vertical rhythm. The section must not overflow horizontally.

## Accessibility

The statements remain real heading text, contrast is sufficient in the active state, and animation respects `prefers-reduced-motion`.

## Verification

Automated tests cover content, observer activation, deactivation, and reduced-motion-friendly CSS. Browser verification checks desktop and mobile composition against the reference.
