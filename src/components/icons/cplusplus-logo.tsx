import { cn } from "@/lib/utils";

export function CPlusPlusLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 128 128"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#00599c"
        d="M64 0a64 64 0 1 0 64 64A64.07 64.07 0 0 0 64 0Zm39.23 67.29h-25v25h-9.5V67.29h-25v-9.5h25v-25h9.5v25h25Z"
      />
      <path
        fill="#004482"
        d="M112.73 57.79h-25v-25h-9.5v25h-25v9.5h25v25h9.5v-25h25Z"
      />
    </svg>
  );
}
