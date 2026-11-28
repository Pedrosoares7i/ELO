const sizes = {
  sm: "text-xl",
  md: "text-2xl",
};

type LogoProps = {
  size?: keyof typeof sizes;
};

export function Logo({ size = "md" }: LogoProps) {
  return (
    <span className={`font-semibold leading-none tracking-[-0.09em] ${sizes[size]}`}>
      elo
    </span>
  );
}
