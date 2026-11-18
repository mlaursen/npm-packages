const FORM_SUBMIT_ROLES = new Set(["checkbox", "radio", "switch"]);

export interface HandleKeyboardClickEventOptions {
  event: Pick<KeyboardEvent, "key" | "preventDefault">;
  target: HTMLElement;
  disabled?: boolean;
  internals?: ElementInternals;
}

/**
 * @returns true if the keyboard event was handled by this function.
 */
export function handleKeyboardClickEvent(
  options: HandleKeyboardClickEventOptions,
): boolean {
  const { event, target, disabled, internals } = options;
  if (event.key !== "Enter" && event.key !== " ") {
    return false;
  }

  if (disabled) {
    return true;
  }

  if (
    event.key === "Enter" &&
    internals?.role &&
    FORM_SUBMIT_ROLES.has(internals.role)
  ) {
    internals.form?.requestSubmit();
    return true;
  }

  // do not scroll the page
  if (event.key === " ") {
    event.preventDefault();
  }

  // since I won't remember this, for some reason `this.click()` won't work
  // like how it did for React so a new event must be dispatched.
  target.dispatchEvent(
    new MouseEvent("click", {
      bubbles: true,
      composed: true,
      cancelable: true,
    }),
  );
  return true;
}
