// components/LoginModal.tsx content: every user-visible string moved out of the markup.

export const LOGIN_MODAL_CONTENT = {
  eyebrow: "Client Portal",
  title: "Sign in to Telemko",
  closeAriaLabel: "Close login modal",
  emailLabel: "Work Email",
  emailPlaceholder: "name@company.com",
  passwordLabel: "Password",
  passwordPlaceholder: "Enter your password",
  submitLabel: "Login",
} as const;

export type LoginModalContent = typeof LOGIN_MODAL_CONTENT;

export const LOGIN_MODAL_MESSAGES = {
  demoNotice:
    "It's just a test for my Internship so there is no any login id created just the interface.",
} as const;
