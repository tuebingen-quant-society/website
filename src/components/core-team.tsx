import type { Locale } from "@/i18n";

const team = [
  { name: "Armin", photo: "/team/armin.webp" },
  { name: "Sebastian", photo: "/team/sebastian.webp" },
  { name: "Rana", photo: "/team/rana.webp" },
  { name: "Maurice", photo: null },
];

export function CoreTeam({ locale }: { locale: Locale }) {
  return (
    <section className="section" id="team" aria-labelledby="team-headline">
      <div className="section__inner">
        <h2 className="section-headline" id="team-headline">
          {locale === "de" ? "Kernteam" : "Core team"}
        </h2>
        <ul className="team" role="list">
          {team.map(({ name, photo }) => (
            <li key={name}>
              {photo ? (
                <img className="team__portrait" src={photo} alt="" loading="lazy" />
              ) : (
                <span className="team__portrait" aria-hidden="true">{name[0]}</span>
              )}
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
