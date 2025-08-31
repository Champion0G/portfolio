import { cn } from "@/lib/utils";

export function GitLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 128 128"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#f05033"
        d="M124.2 59.8L68.2 3.8a11.9 11.9 0 0 0-16.8 0l-47.6 47.6a11.9 11.9 0 0 0 0 16.8l47.6 47.6a11.9 11.9 0 0 0 16.8 0l56-56a11.9 11.9 0 0 0 0-16.8zM92.5 92.2a9.6 9.6 0 1 1-13.6-13.6 9.7 9.7 0 0 1 13.6 13.6zm0-35.3a9.6 9.6 0 1 1 0-13.6h13.6a9.6 9.6 0 1 1 0 13.6zM64 64a9.6 9.6 0 1 1 13.6 0l-13.6 13.6a9.6 9.6 0 0 1 0-13.6z"
      />
    </svg>
  );
}
