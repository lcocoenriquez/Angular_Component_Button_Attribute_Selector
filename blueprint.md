# Project Blueprint

## Overview

This is a simple Angular application.

## Style, Design, and Features

*   **HelloWorld Component**: Displays a simple "¡Hola mundo!" message.
*   **HighlightText Directive**: A directive that can be used as an attribute to highlight text.
*   **FancyBox Component**: A component that displays a blue bordered box.
*   **InputChecker Directive**: A directive that adds a message next to any `<input>` that is not of type `password`.
*   **ResetButton Component**: A component that enhances any `<button type="reset">`.
*   **AlertBox Component**: A flexible component that can be used as an element (`<alert-box>`) or an attribute (`[alert]`).
*   **UserCard Component**: A component that displays a simple user card.

## Current Task: Add a DownloadButton component

### Plan

1.  **Create `DownloadButton` Component**: Create a new standalone component at `src/app/download-button/download-button.component.ts`.
    *   Use the selector `button[app-download]`.
    *   Ensure it uses `ChangeDetectionStrategy.OnPush`.
    *   Add the template `⬇ Descargar`.
2.  **Integrate into `AppComponent`**:
    *   Update `src/app/app.ts` to import the new `DownloadButton` component.
    *   Update `src/app/app.html` to include the `<button app-download></button>` element.
3.  **Verify**: Run `ng build` to confirm the application builds correctly.
