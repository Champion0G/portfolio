import { cn } from "@/lib/utils";

export function ExpoLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fillRule="evenodd"
      clipRule="evenodd"
      strokeLinejoin="round"
      strokeMiterlimit="2"
    >
      <path
        d="M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0z"
        fill="currentColor"
      />
      <path
        d="M6.205 5.869c.39 0 .707.317.707.708v10.84a.708.708 0 01-1.415 0V6.577c0-.39.318-.708.708-.708zM11.994 5.869a.708.708 0 01.708.708v2.875a.708.708 0 11-1.415 0V6.577a.708.708 0 01.707-.708zm0 11.547a.708.708 0 00-.707-.708.708.708 0 00-.708.708v.708a.708.708 0 101.415 0v-.708zM7.62 11.28a.708.708 0 100 1.415h8.76a.708.708 0 100-1.415H7.62z"
        fill="#fff"
      />
    </svg>
  );
}
