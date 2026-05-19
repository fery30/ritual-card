import { RitualKnot } from "./RitualKnot";

type IdentityCardProps = {
  handle: string;
  role: string;
  region: string;
  memberSince: string;
  address?: string;
  placeholder?: boolean;
};

export function IdentityCard({
  handle,
  role,
  region,
  memberSince,
  address,
  placeholder = false,
}: IdentityCardProps) {
  const avatarSeed = address ?? handle ?? "ritual";
  const avatarUrl = `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(avatarSeed)}&backgroundColor=206148`;

  return (
    <article
      className={`ritual-card${placeholder ? " ritual-card--placeholder" : ""}`}
    >
      <div className="ritual-card__lanyard" aria-hidden />

      <div className="ritual-card__watermark">
        <RitualKnot />
      </div>

      <header className="ritual-card__header">
        <h1>RITUAL</h1>
        <p>IDENTITY CARD</p>
      </header>

      <div className="ritual-card__avatar-wrap">
        <div className="ritual-card__avatar-inner">
          <img
            src={avatarUrl}
            alt=""
            className="ritual-card__avatar"
            width={120}
            height={120}
          />
        </div>
      </div>

      <h2 className="ritual-card__handle">{handle || "— — —"}</h2>

      <dl className="ritual-card__meta">
        <div className="ritual-card__meta-row">
          <dt>PERAN</dt>
          <dd>{role || "—"}</dd>
        </div>
        <div className="ritual-card__meta-row">
          <dt>WILAYAH</dt>
          <dd>{region || "—"}</dd>
        </div>
        <div className="ritual-card__meta-row">
          <dt>ANGGOTA SEJAK</dt>
          <dd>{memberSince || "—"}</dd>
        </div>
      </dl>

      <div className="ritual-card__chip" aria-hidden title="Ritual Chip">
        <RitualKnot />
      </div>
    </article>
  );
}
