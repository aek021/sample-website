interface TelemkoLogoProps {
  variant?: "dark" | "light";
}

export function TelemkoLogo({ variant = "dark" }: TelemkoLogoProps) {
  const subtitleColor = variant === "light" ? "text-white/75" : "text-foreground/75";

  return (
    <span className="inline-flex flex-col leading-none select-none">
      <span className="text-[28px] font-extrabold tracking-[-0.04em] text-telemko-red sm:text-[30px]">
        Telemko
      </span>
      <span
        className={`mt-1 text-[8.5px] font-medium uppercase tracking-[0.28em] ${subtitleColor}`}
      >
        Monitoring Assets
      </span>
    </span>
  );
}
