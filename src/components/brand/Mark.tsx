type MarkProps = {
  className?: string;
};

export default function Mark({ className }: MarkProps) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="4.5" width="4" height="23" rx="2" fill="currentColor" />
      <rect
        x="11.5"
        y="4.5"
        width="7"
        height="4"
        rx="2"
        fill="currentColor"
        opacity="0.5"
      />
      <rect
        x="11.5"
        y="14"
        width="11"
        height="4"
        rx="2"
        fill="currentColor"
        opacity="0.75"
      />
      <rect
        x="11.5"
        y="23.5"
        width="15.5"
        height="4"
        rx="2"
        fill="currentColor"
      />
    </svg>
  );
}
