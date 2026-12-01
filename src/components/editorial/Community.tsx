import type { CommunityMember } from "@/data/community";
import { blog, collaborators, followers } from "@/data/community";
import { formatDate } from "@/data/mock-articles";
import Image from "next/image";

interface AvatarProps {
  member: CommunityMember;
  decorative?: boolean;
  className?: string;
}

function Avatar({ member, decorative = false, className = "" }: AvatarProps) {
  return (
    <span
      className={`block shrink-0 overflow-hidden rounded-full border border-line bg-wash ${className}`}
    >
      {member.avatarUrl ? (
        <Image
          src={member.avatarUrl}
          alt={decorative ? "" : member.name}
          width={96}
          height={96}
          loading="eager"
          className="size-full object-cover"
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="flex size-full items-center justify-center font-mono text-[10px] text-muted"
          >
            {member.initials}
          </span>
          {decorative ? null : <span className="sr-only">{member.name}</span>}
        </>
      )}
    </span>
  );
}

function TeamBlock() {
  return (
    <section aria-labelledby="equipo-title">
      <h2
        id="equipo-title"
        className="flex items-center gap-2 font-mono text-[11px] font-medium text-signal"
      >
        <span aria-hidden="true" className="h-1 w-1 bg-signal" />
        Equipo
      </h2>

      <ul className="mt-4 divide-y divide-line border-y border-line">
        {collaborators.map((person) => (
          <li key={person.id} className="flex items-center gap-3 py-3">
            <Avatar member={person} decorative className="size-10" />
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-semibold leading-tight tracking-[-0.015em] text-ink">
                {person.name}
              </span>
              <span className="mt-1 block font-mono text-[11px] leading-none text-muted">
                {person.role}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FollowersBlock({ compact = false }: { compact?: boolean }) {
  const followerLabel = blog.followers === 1 ? "seguidor" : "seguidores";

  return (
    <section aria-labelledby="seguidores-title">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="seguidores-title"
          className="flex items-center gap-2 font-mono text-[11px] font-medium text-signal"
        >
          <span aria-hidden="true" className="h-1 w-1 bg-signal" />
          Seguidores
        </h2>
        <p className="font-mono text-[11px] text-muted tabular-nums">
          {blog.followers} {followerLabel}
        </p>
      </div>

      <ul
        className={`mt-4 grid gap-2 ${
          compact
            ? "grid-cols-5"
            : "grid-cols-7 sm:grid-cols-13 lg:grid-cols-7 xl:grid-cols-13"
        }`}
      >
        {followers.map((person) => (
          <li key={person.id} title={person.name} className="min-w-0">
            <Avatar member={person} className="aspect-square w-full" />
          </li>
        ))}
      </ul>

      <a
        href={blog.followUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-5 inline-flex min-h-11 items-center justify-center bg-signal px-5 text-[13px] font-medium text-on-signal transition-opacity duration-200 hover:opacity-90 ${
          compact ? "w-full" : "w-full sm:w-auto"
        }`}
      >
        Suscribirse
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>

      <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
        Flujo oficial de Blogger. Dato consultado el{" "}
        {formatDate(blog.followersUpdatedAt)}.
      </p>
    </section>
  );
}

interface CommunityProps {
  /**
   * `sidebar` apila los bloques en la columna lateral de la portada.
   * `panel` los presenta como cierre editorial del artículo.
   */
  variant?: "panel" | "sidebar";
}

export function Community({ variant = "panel" }: CommunityProps) {
  if (variant === "sidebar") {
    return (
      <div className="space-y-10">
        <TeamBlock />
        <FollowersBlock compact />
      </div>
    );
  }

  return (
    <section
      aria-label="Comunidad de la bitácora"
      className="mt-16 border border-line border-t-2 border-t-signal bg-surface"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-6 py-4 sm:px-8">
        <p className="font-mono text-[11px] text-signal">Comunidad</p>
        <p className="font-mono text-[11px] text-muted tabular-nums">
          {collaborators.length} colaboradores · {blog.followers} seguidores
        </p>
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="px-6 py-7 sm:px-8">
          <TeamBlock />
        </div>
        <div className="border-t border-line px-6 py-7 sm:px-8 lg:border-t-0 lg:border-l">
          <FollowersBlock />
        </div>
      </div>
    </section>
  );
}
