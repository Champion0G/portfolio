import { cn } from "@/lib/utils";

export function ExpoLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12Z"
        fill="currentColor"
      />
      <path
        d="M6.205 5.869c.39 0 .707.317.707.708v10.84a.708.708 0 0 1-1.415 0V6.577c0-.39.318-.708.708-.708Zm5.789 0a.708.708 0 0 1 .708.708v2.875a.708.708 0 1 1-1.415 0V6.577a.708.708 0 0 1 .707-.708Zm0 11.547a.708.708 0 0 0-.707-.708.708.708 0 0 0-.708.708v.708a.708.708 0 1 0 1.415 0v-.708ZM7.62 11.28a.708.708 0 1 0 0 1.415h8.76a.708.708 0 1 0 0-1.415H7.62Z"
        fill="#fff"
      />
    </svg>
  );
}
