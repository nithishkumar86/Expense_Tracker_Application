interface WelcomeHeaderProps {
  name: string;
}

export function WelcomeHeader({ name }: WelcomeHeaderProps) {
  return (
    <h1 className="text-[28px] font-bold leading-[1.2] text-text md:text-4xl">
      Welcome back, {name}!
    </h1>
  );
}
