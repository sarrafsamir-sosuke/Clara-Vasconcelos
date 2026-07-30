export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M48 18 C34 15 22 25 22 38 C22 44 26 48 32 50 C27 54 27 58 31 61 C24 65 19 71 21 79 C23 86 31 90 40 88 C40 79 37 69 33 61 C32 58 32 55 35 52 C29 48 25 43 26 36 C27 27 36 20 48 18 Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
