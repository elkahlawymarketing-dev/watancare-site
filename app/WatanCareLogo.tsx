const heights = { sm: 56, md: 76, lg: 110 };
const RATIO = 953 / 666; // natural aspect ratio of the logo image

export function WatanCareLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const h = heights[size];
  return (
    <div
      role="img"
      aria-label="وطن كير - Watan Care"
      style={{
        height: h,
        width: h * RATIO,
        backgroundImage: "url('/watancare-logo.jpeg?v=3')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    />
  );
}
