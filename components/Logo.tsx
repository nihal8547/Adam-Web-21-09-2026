import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Image-based logo. Replace /logo.png in the public folder to update.
 */
export default function Logo({
  invert = false,
  className,
}: {
  invert?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Adam Technical Services W.L.L. — home"
      className={cn("relative z-20 inline-flex items-center gap-1.5 cursor-pointer group", className)}
    >
      <Image
        src="/logo.png"
        alt="Adam Technical Services W.L.L. Logo"
        width={140}
        height={46}
        className={cn("h-9 sm:h-10 w-auto object-contain transition-all", invert && "brightness-0 invert")}
        priority
      />
    </Link>
  );
}
