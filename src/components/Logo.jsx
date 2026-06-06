function Logo({ className = "" }) {
  return (
    <span className={`logo ${className}`}>
      <svg
        className="logo__icon"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M4 14L16 4l12 10v12a2 2 0 01-2 2H6a2 2 0 01-2-2V14z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M12 28V18h8v10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="logo__text">
        <span className="logo__name">AMANI VILLAGE</span>
        <span className="logo__tag">of Hope</span>
      </span>
    </span>
  );
}

export default Logo;
