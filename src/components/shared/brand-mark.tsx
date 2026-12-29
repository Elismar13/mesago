import Link from "next/link";
import { Store } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  href?: string;
  subtitle?: string;
  className?: string;
}

export function BrandMark({
  href = "/",
  subtitle,
  className,
}: BrandMarkProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground transition-transform duration-150 group-hover:scale-[1.03]">
        <Store className="size-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg tracking-tight text-foreground">
          MesaGo
        </span>
        {subtitle ? (
          <span className="text-xs text-muted-foreground mt-0.5">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
