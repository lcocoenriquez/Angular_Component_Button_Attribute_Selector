# Project Blueprint

## Overview

This is a simple Angular application.

## Style, Design, and Features

*   **HelloWorld Component**: Displays a simple "¡Hola mundo!" message.
*   **HighlightText Component**: A component that can be used as an attribute to highlight text.

## Current Task: Add "FancyBox" component

### Plan

1.  **Create `FancyBox` component**: Generate a new standalone component at `src/app/fancy-box/fancy-box.component.ts`.
2.  **Implement Component Logic**:
    *   Set the selector to `.fancy-box`.
    *   Use the template `<div style="border: 2px solid blue; padding: 10px">Caja bonita</div>`.
    *   Apply `ChangeDetectionStrategy.OnPush`.
3.  **Integrate into `AppComponent`**:
    *   Import `FancyBox` component into `src/app/app.ts`.
    *   Add `FancyBox` to the `imports` array of `AppComponent`.
4.  **Update `AppComponent` Template**:
    *   Add a `div` with the `fancy-box` class to `src/app/app.html` to display the new component.
