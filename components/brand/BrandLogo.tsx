import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  compact?: boolean;
};

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <Image
      src="/brand-logo.svg"
      alt="BRAND"
      width={640}
      height={220}
      className={cn(compact ? "h-9 w-auto" : "h-12 w-auto", className)}
      priority
    />
  );
}
