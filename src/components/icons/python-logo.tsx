import { cn } from "@/lib/utils";

export function PythonLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 128 128"
      xmlns="http://www.w3.org/2000/svg"
    >
        <path fill="#3776AB" d="M64 0v27.3h18.4A27.3 27.3 0 0 0 64 0z"/>
        <path fill="#3776AB" d="M64 128v-27.3h18.4a27.3 27.3 0 0 1-18.4 27.3z"/>
        <path fill="#FFD43B" d="M0 64h27.3v18.4A27.3 27.3 0 0 1 0 64z"/>
        <path fill="#FFD43B" d="M128 64h-27.3v18.4A27.3 27.3 0 0 0 128 64z"/>
        <g>
            <path fill="#FFD43B" d="M64 27.3V64h36.7c0-15-9.7-27.4-22.6-32.3l-1.6-.6h-12.5z"/>
            <path fill="#3776AB" d="M64 100.7V64H27.3c0 15 9.7 27.4 22.6 32.3l1.6.6h12.5z"/>
        </g>
        <path fill="#FFD43B" d="M27.3 64V27.3H64c15 0 27.4 9.7 32.3 22.6l.6 1.6V64H27.3z"/>
        <path fill="#3776AB" d="M100.7 64v36.7H64c-15 0-27.4-9.7-32.3-22.6l-.6-1.6V64h70.2z"/>
    </svg>
  );
}
