# Project Blueprint

## Overview

This is a simple Angular application.

## Style, Design, and Features

*   **HelloWorld Component**: Displays a simple "¡Hola mundo!" message.
*   **HighlightText Directive**: A directive that can be used as an attribute to highlight text.
*   **FancyBox Component**: A component that displays a blue bordered box.
*   **InputChecker Directive**: A directive that adds a message next to any `<input>` that is not of type `password`.
*   **ResetButton Component**: A component that enhances any `<button type="reset">`.

## Current Task: Add a flexible alert component

### Plan

1.  **Create `AlertBox` Component**: Create a new standalone component at `src/app/alert-box/alert-box.component.ts`.
    *   Use the selector `alert-box, [alert]` to allow for both element and attribute usage.
    *   Ensure it uses `ChangeDetectionStrategy.OnPush`.
    *   Add the template `<div style="color: red">⚠ Alerta</div>`.
2.  **Integrate into `AppComponent`**:
    *   Update `src/app/app.ts` to import the new `AlertBox` component.
    *   Update `src/app/app.html` to include both `<alert-box></alert-box>` and `<div alert></div>` to demonstrate both selectors.
3.  **Verify**: Run `ng build` to confirm the application builds correctly.
