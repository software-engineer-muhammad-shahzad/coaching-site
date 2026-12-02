import Link from "next/link";
import type { ComponentProps } from "react";
import { bookingHref, bookingLabel } from "@/content/site";

type TalkLinkProps = Pick<ComponentProps<typeof Link>, "className" | "onClick">;

export function TalkLink({ className, onClick }: TalkLinkProps) {
  return (
    <Link
      href={bookingHref}
      onClick={onClick}
      className={className ? `talk-link ${className}` : "talk-link"}
    >
      <span className="talk-link-label">{bookingLabel}</span>
      <span aria-hidden="true" className="talk-link-icon">
        <span className="talk-link-bubble">
          <span />
          <span />
          <span />
        </span>
      </span>
    </Link>
  );
}
