import Seo from '../Seo.jsx'

export default function Datenschutz() {
  return (
    <section className="legal-page">
      <Seo
        title="Datenschutzerklärung – Valanto"
        description="Datenschutzerklärung der Website valanto.ch: welche Daten wir bearbeiten, Hosting in der Schweiz und Ihre Rechte nach revDSG."
        path="/datenschutz/"
      />
      <div className="inner legal-page__inner">
        <h1>Datenschutzerklärung</h1>
        <p className="legal-page__stand">Stand: Januar 2027</p>

        <h2>1. Verantwortliche</h2>
        <p>Verantwortlich für die Datenbearbeitung auf dieser Website ist:</p>
        <p>
          Valanto
          <br />
          Felsbergstrasse 2
          <br />
          8625 Gossau
          <br />
          Schweiz
          <br />
          E-Mail: <a href="mailto:info@valanto.ch">info@valanto.ch</a>
        </p>

        <h2>2. Welche Daten wir bearbeiten</h2>
        <p>Beim Besuch dieser Website bearbeiten wir folgende Personendaten:</p>
        <p>
          Server-Logdaten: IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene
          Seiten, Browser-Typ und Betriebssystem. Diese Daten fallen beim Betrieb der
          Website technisch an und dienen der Sicherheit und Stabilität.
        </p>
        <p>
          Kontaktdaten: Wenn Sie uns per E-Mail oder Kontaktformular kontaktieren,
          bearbeiten wir die von Ihnen mitgeteilten Angaben (Name, allenfalls Firma,
          E-Mail-Adresse, Nachricht), um Ihre Anfrage zu beantworten. Anfragen über
          das Kontaktformular und unsere Antworten darauf speichern wir in der
          Valanto-Applikation. Der E-Mail-Versand erfolgt über unseren E-Mail-Server.
        </p>

        <h2>3. Zweck und Rechtsgrundlage</h2>
        <p>
          Wir bearbeiten diese Daten, um die Website sicher zu betreiben, Anfragen zu
          beantworten und unser Angebot zu verbessern. Die Bearbeitung stützt sich auf
          unser berechtigtes Interesse am Betrieb, an der Sicherheit und an der
          Weiterentwicklung der Website sowie – bei Kontaktanfragen – auf die
          Anbahnung einer Geschäftsbeziehung.
        </p>

        <h2>4. Hosting und Datenübermittlung ins Ausland</h2>
        <p>
          Diese Website wird bei der Infomaniak SA mit Sitz in Genf (Schweiz)
          betrieben. Die beim Besuch anfallenden Server-Logdaten werden auf Servern
          in der Schweiz bearbeitet und gespeichert.
        </p>
        <p>
          Für einzelne technische Dienste setzen wir Anbieter mit Sitz im Ausland
          ein, insbesondere Cloudflare Inc. (USA) für die Namensauflösung (DNS).
          Dabei können einzelne technische Daten ins Ausland übermittelt werden. Solche
          Übermittlungen stützen sich auf anerkannte Garantien, insbesondere das
          Swiss-U.S. Data Privacy Framework bzw. Standardvertragsklauseln.
        </p>

        <h2>5. Cookies</h2>
        <p>
          Diese Website verwendet keine Cookies und keine Webanalyse.
        </p>

        <h2>6. Weitergabe an Dritte</h2>
        <p>
          Wir geben Personendaten nur weiter, wenn dies zur Erfüllung der genannten
          Zwecke erforderlich ist (z. B. an unsere Hosting-Dienstleister)
          oder wir gesetzlich dazu verpflichtet sind. Ein Verkauf von Personendaten
          findet nicht statt.
        </p>

        <h2>7. Aufbewahrung</h2>
        <p>
          Wir bearbeiten Personendaten nur so lange, wie es für die genannten Zwecke
          erforderlich ist. Server-Logdaten werden in der Regel nach 90 Tagen
          gelöscht. Anfragen über das Kontaktformular löschen wir in der Applikation
          12 Monate nach der Erledigung, zusammen mit unseren Antworten. E-Mails zu
          Ihrer Anfrage bewahren wir so lange auf, wie es die Bearbeitung und
          Nachvollziehbarkeit erfordert. In Datensicherungen können gelöschte Daten
          für eine begrenzte Zeit weiter enthalten sein.
        </p>

        <h2>8. Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft über die zu Ihrer Person bearbeiteten
          Daten, auf Berichtigung unrichtiger Daten, auf Löschung sowie auf Herausgabe
          bzw. Übertragung Ihrer Daten, soweit das Gesetz dies vorsieht. Wenden Sie
          sich dazu an <a href="mailto:info@valanto.ch">info@valanto.ch</a>. Zuständige
          Aufsichtsbehörde in der Schweiz ist der Eidgenössische Datenschutz- und
          Öffentlichkeitsbeauftragte (EDÖB).
        </p>

        <h2>9. Änderungen</h2>
        <p>
          Wir können diese Datenschutzerklärung jederzeit anpassen. Es gilt die
          jeweils auf dieser Website publizierte Fassung.
        </p>
      </div>
    </section>
  )
}
