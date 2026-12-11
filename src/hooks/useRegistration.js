import { useSyncExternalStore } from "react";
import { edition } from "../data/edition";

const subscribeToNothing = () => () => {};

// The registration form's URL once registration is open, or null before.
//
// It opens at edition.registrationOpens, by the visitor's clock. The static
// build and hydration use the server value (closed unless registrationOpens
// is null), so they match; then the visitor's clock decides. With
// `npm run dev`, ?registration-open in the URL shows it open already.
export function useRegistrationForm() {
  const { ticketForm, registrationOpens } = edition;
  const open = useSyncExternalStore(
    subscribeToNothing,
    () =>
      !registrationOpens ||
      Date.now() >= Date.parse(registrationOpens) ||
      (import.meta.env.DEV &&
        new URLSearchParams(window.location.search).has("registration-open")),
    () => !registrationOpens
  );
  return open ? ticketForm : null;
}
