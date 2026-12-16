/**
 * The "JAI EXPORT / ENTERPRISES" wordmark used in the navbar and footer.
 * Both lines share the same serif face, cap height and width, with a gap between them
 * of about one third of the cap height (matches the brand artwork).
 */
export default function BrandWordmark({
  className = "block h-[26px] w-auto shrink-0 min-[400px]:h-8 sm:h-10 lg:h-[46px]",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 98"
      className={className}
      style={{ fontFamily: '"Times New Roman", Tinos, Times, "Liberation Serif", serif' }}
    >
      <text
        x="2"
        y="42"
        fontSize="60"
        fontWeight="400"
        fill="#FBAA00"
        textLength="396"
        lengthAdjust="spacingAndGlyphs"
      >
        JAI EXPORT
      </text>
      <text
        x="2"
        y="95"
        fontSize="60"
        fontWeight="400"
        fill="#579515"
        textLength="396"
        lengthAdjust="spacingAndGlyphs"
      >
        ENTERPRISES
      </text>
    </svg>
  );
}
