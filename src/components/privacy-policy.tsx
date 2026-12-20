import { datenschutz, kontakt, wortmarke } from "@/config";
import { localePath, type Locale } from "@/i18n";

export function PrivacyPolicy({ locale }: { locale: Locale }) {
  return locale === "de" ? <GermanPolicy /> : <EnglishPolicy />;
}

function GermanPolicy() {
  return (
    <PolicySection title="Datenschutzerklärung">
      <Heading>Verantwortlicher</Heading>
      <Contact />
      <Heading>Hosting und Server-Logs</Heading>
      <p>
        Diese Website wird bei {datenschutz.hoster} gehostet. Beim Abruf verarbeitet der
        Hoster technisch notwendige Verbindungsdaten. Grundlage ist unser berechtigtes
        Interesse an einem sicheren und stabilen Betrieb (Art. 6 Abs. 1 lit. f DSGVO).
        Wir selbst führen diese Logs nicht mit anderen Daten zusammen.
      </p>
      <Heading>Hochschul-Login und Cookies</Heading>
      <p>
        Wenn du ausdrücklich den Hochschul-Login verwendest, verarbeitet unser
        SAML-Dienst die von der Universität übermittelten Anmeldeattribute. Wir fragen nur
        eine pseudonyme Kennung, deine E-Mail-Adresse und deine Hochschulzugehörigkeit an.
        Für die sichere Anmeldung setzen wir kurzlebige, technisch notwendige
        HttpOnly-Cookies; sie werden weder für Tracking noch für Werbung verwendet.
      </p>
      <Heading>Newsletter</Heading>
      <p>
        Wir betreiben keine Mailingliste und keinen Newsletter. Eine Anmeldung mit deiner
        E-Mail-Adresse ist auf dieser Website nicht möglich; Kontakt läuft über die oben
        genannte Adresse oder den Mitgliederbereich.
      </p>
      <Heading>Reichweitenmessung</Heading>
      <p>Wir setzen derzeit keine Analyse- oder Tracking-Werkzeuge ein.</p>
      <Heading>Deine Rechte</Heading>
      <p>
        Du hast insbesondere Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung,
        Datenübertragbarkeit und Widerspruch nach Art. 15–21 DSGVO. Wende dich dafür an die
        oben genannte Adresse. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde
        beschweren.
      </p>
    </PolicySection>
  );
}

function EnglishPolicy() {
  return (
    <PolicySection title="Privacy policy">
      <p className="legal__hinweis">
        This is a convenience translation. The legally binding version is the{" "}
        <a className="link" href={localePath("de", "datenschutz")}>
          German privacy policy
        </a>.
      </p>
      <Heading>Controller</Heading>
      <Contact />
      <Heading>Hosting and server logs</Heading>
      <p>
        This website is hosted by {datenschutz.hoster}. The host processes technically
        necessary connection data when the site is accessed. The basis is our legitimate
        interest in a secure and stable operation (Art. 6(1)(f) GDPR). We do not combine
        these logs with other data.
      </p>
      <Heading>University login and cookies</Heading>
      <p>
        If you explicitly use the university login, our SAML service processes the login
        attributes supplied by the university. We request only a pseudonymous identifier,
        your email address, and your university affiliation. Short-lived, technically
        necessary HttpOnly cookies secure the login; they are not used for tracking or ads.
      </p>
      <Heading>Newsletter</Heading>
      <p>
        We run no mailing list and no newsletter. You cannot sign up with your email
        address on this website; contact runs through the address above or the members
        area.
      </p>
      <Heading>Analytics</Heading>
      <p>We currently use no analytics or tracking tools.</p>
      <Heading>Your rights</Heading>
      <p>
        You have the rights to access, rectification, erasure, restriction, portability,
        and objection under Articles 15–21 GDPR. Contact the address above to exercise them.
        You may also lodge a complaint with a data-protection supervisory authority.
      </p>
    </PolicySection>
  );
}

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="section" aria-labelledby="privacy-headline">
      <div className="section__inner">
        <div className="legal">
          <h1 className="section-headline legal__head" id="privacy-headline">{title}</h1>
          <div className="legal__body">{children}</div>
        </div>
      </div>
    </section>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="legal__titel">{children}</h2>;
}

function Contact() {
  return (
    <p>
      {wortmarke.lang}<br />
      <a className="link" href={`mailto:${kontakt.mail}`}>{kontakt.mail}</a>
    </p>
  );
}
