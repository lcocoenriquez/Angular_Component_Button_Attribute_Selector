# Project Blueprint

## Overview

This is a simple Angular application.

## Style, Design, and Features

*   **HelloWorld Component**: Displays a simple "¡Hola mundo!" message.
*   **HighlightText Component**: A component that can be used as an attribute to highlight text.
*   **FancyBox Component**: A component that displays a blue bordered box.

## Current Task: Add "InputChecker" component

### Plan

1.  **Create `InputChecker` component**: Generate a new standalone component at `src/app/input-checker/input-checker.component.ts`.
2.  **Implement Component Logic**:
    *   Set the selector to `input:not([type="password"])`.
    *   Use the template `<p>Este input NO es contraseña</p>`.
    *   Apply `ChangeDetectionStrategy.OnPush`.
3.  **Integrate into `AppComponent`**:
    *   Import `InputChecker` component into `src/app/app.ts`.
    *   Add `InputChecker` to the `imports` array of `AppComponent`.
4.  **Update `AppComponent` Template**:
    *   Add `<input type="text">` and `<input type="password">` to `src/app/app.html` to demonstrate the new component.
