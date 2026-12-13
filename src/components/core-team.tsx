import type { Locale } from "@/i18n";

const team = [
  { name: "Armin", photo: "/team/armin.webp", mail: "armin@tuequant.de" },
  { name: "Sebastian", photo: "/team/sebastian.webp", mail: "basti@tuequant.de" },
  { name: "Rana", photo: "/team/rana.webp", mail: "rana@tuequant.de" },
  { name: "Maurice", photo: null, mail: "maurice@tuequant.de" },
];

export function CoreTeam({ locale }: { locale: Locale }) {
  return (
    <section className="section" id="team" aria-labelledby="team-headline">
      <div className="section__inner">
        <h2 className="section-headline" id="team-headline">
          {locale === "de" ? "Kernteam" : "Core team"}
        </h2>
        <ul className="team" role="list">
          {team.map(({ name, photo, mail }) => (
            <li key={name}>
              {photo ? (
                <img className="team__portrait" src={photo} alt="" loading="lazy" />
              ) : (
                <span className="team__portrait" aria-hidden="true">{name[0]}</span>
              )}
              {name}
              <a className="team__mail" href={`mailto:${mail}`}>
                {mail}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
