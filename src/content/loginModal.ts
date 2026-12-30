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
    "Demo portal preview — please contact your Telemko account manager for live credentials.",
} as const;
