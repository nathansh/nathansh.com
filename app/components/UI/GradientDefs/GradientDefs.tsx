// Shared SVG gradient so icon fills and strokes can use url(#grad). Kept in sync with
// --grad in style/variables.scss.
const GradientDefs = () => {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute' }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff1f8e" />
          <stop offset="0.35" stopColor="#ff2d95" />
          <stop offset="0.7" stopColor="#de3fc9" />
          <stop offset="1" stopColor="#b23cf0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default GradientDefs;
