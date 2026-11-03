interface WelcomeHeaderProps {
  name: string;
}

export function WelcomeHeader({ name }: WelcomeHeaderProps) {
  return (
    <h1 className="text-[28px] font-bold leading-tight text-text md:text-4xl">
      Welcome Back, {name}!
    </h1>
  );
}
