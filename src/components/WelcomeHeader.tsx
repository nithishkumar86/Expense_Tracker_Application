interface WelcomeHeaderProps {
  /** Omitted when the name could not be loaded; the page still keeps its h1. */
  name?: string;
}

export function WelcomeHeader({ name }: WelcomeHeaderProps) {
  return (
    <h1 className="text-[28px] font-bold leading-[1.2] text-text md:text-4xl">
      {name ? `Welcome back, ${name}!` : "Welcome back!"}
    </h1>
  );
}
