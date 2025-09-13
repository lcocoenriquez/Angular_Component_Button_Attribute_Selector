# Project Blueprint

## Overview

This is a simple Angular application.

## Style, Design, and Features

*   **HelloWorld Component**: Displays a simple "¡Hola mundo!" message.
*   **HighlightText Component**: A component that can be used as an attribute to highlight text.
*   **FancyBox Component**: A component that displays a blue bordered box.

## Current Task: Fix "InputChecker" to display message

### Plan

1.  **Identify Issue**: The `InputChecker` component's template does not render because `<input>` elements are void and cannot contain child content.
2.  **Convert to Directive**: Change `InputChecker` from a `@Component` to a `@Directive` which is the correct way to add behavior or additional DOM elements alongside a host element.
3.  **Create `InputChecker` directive**: Modify the file `src/app/input-checker/input-checker.component.ts` and rename it to `src/app/input-checker/input-checker.directive.ts`.
4.  **Implement Directive Logic**:
    *   Use the same selector `input:not([type="password"])`.
    *   Use `ElementRef` and `Renderer2` to programmatically create the `<p>` element and insert it after the host `<input>` element.
    *   Make the directive standalone.
5.  **Integrate into `AppComponent`**:
    *   Update the import in `src/app/app.ts` to import the `InputChecker` directive.
6.  **Verify**: The `app.html` remains the same. Run a build to ensure it works.
