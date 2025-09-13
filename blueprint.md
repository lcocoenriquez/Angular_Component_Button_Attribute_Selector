# Project Blueprint

## Overview

This is a simple Angular application.

## Style, Design, and Features

*   **HelloWorld Component**: Displays a simple "¡Hola mundo!" message.
*   **HighlightText Directive**: A directive that can be used as an attribute to highlight text.
*   **FancyBox Component**: A component that displays a blue bordered box.
*   **InputChecker Directive**: A directive that adds a message next to any `<input>` that is not of type `password`.

## Current Task: Add a custom reset button component

### Plan

1.  **Create `ResetButton` Component**: Create a new standalone component at `src/app/reset-button/reset-button.component.ts`.
    *   Use the selector `button[type="reset"]` to target reset buttons.
    *   Ensure it uses `ChangeDetectionStrategy.OnPush`.
    *   Add the template `<p>Este es un botón de reset personalizado</p>`.
2.  **Integrate into `AppComponent`**:
    *   Update `src/app/app.ts` to import the new `ResetButton` component.
    *   Update `src/app/app.html` to add a `<button type="reset"></button>` element.
3.  **Verify**: Run `ng build` to confirm the application builds correctly.
