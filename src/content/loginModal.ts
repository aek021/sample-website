// components/LoginModal.tsx content: every user-visible string moved out of the markup.

export const LOGIN_MODAL_CONTENT = {
  clientPortal: "Client Portal",
  signInToTelemko: "Sign in to Telemko",
  closeLoginModal: "Close login modal",
  workEmail: "Work Email",
  nameCompanyCom: "name@company.com",
  password: "Password",
  enterYourPassword: "Enter your password",
  login: "Login",
} as const;

export type LOGIN_MODALContent = typeof LOGIN_MODAL_CONTENT;

export const LOGIN_MODAL_MESSAGES = {
  demoNotice:
    "It's just a test for my Internship so there is no any login id created just the interface.",
} as const;
