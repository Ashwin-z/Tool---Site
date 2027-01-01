/**
 * German invoice generator: /de/rechnung-erstellen.
 *
 * A plain PDF invoice. It is not an E-Rechnung (XRechnung / ZUGFeRD), and the
 * page says when that matters. Four tax choices: 19 %, 7 %, Kleinunternehmer
 * (§ 19 UStG, prints the required note and hides the tax fields) and reverse
 * charge for services to businesses in other EU countries.
 *
 * Facts checked on 2027-01-01:
 *  - Pflichtangaben: § 14 Abs. 4 UStG; Kleinbetragsrechnung up to 250 € gross:
 *    § 33 UStDV; "Leistungsdatum entspricht Rechnungsdatum" and the calendar
 *    month are enough for the date of supply (§ 31 Abs. 4 UStDV; IHK Ulm, IHK Gera).
 *  - Kleinunternehmer since 1 Jan 2025 (JStG 2024): at most 25.000 € previous
 *    year and 100.000 € current year (net); the sale that crosses 100.000 € is
 *    already taxable (Abschn. 19.2 Abs. 2 UStAE; IHK München, IHK Regensburg).
 *    In the founding year the limit is 25.000 €. Their sales are tax-exempt and
 *    the invoice must say that the exemption for Kleinunternehmer applies
 *    (§ 34a Satz 1 Nr. 5 UStDV). No fixed wording: BMF 18.03.2025 accepts any
 *    clear reference, even "steuerfreier Kleinunternehmer" (DATEV, DHZ).
 *    Kleinunternehmer never have to issue E-Rechnungen (§ 34a UStDV).
 *  - E-Rechnung for domestic B2B: everyone must be able to receive since
 *    1 Jan 2025; issuing is required from 1 Jan 2027 for businesses with more
 *    than 800.000 € total turnover in 2026, from 1 Jan 2028 for all others.
 *    Up to 800.000 €: paper, or PDF with the recipient's consent, until the end
 *    of 2027 (§ 27 Abs. 38 UStG; DIHK, IHK Stuttgart). Exempt for good:
 *    Kleinunternehmer, Kleinbetragsrechnungen, B2C. A plain PDF is never an E-Rechnung.
 *  - Reverse charge for B2B services to other EU countries: note
 *    "Steuerschuldnerschaft des Leistungsempfängers" and both VAT numbers
 *    (§ 14a Abs. 1 und 5 UStG).
 *  - Keeping invoices: 8 years since 1 Jan 2025 (§ 14b Abs. 1 UStG, BEG IV).
 *  - Invoice to a business within six months; fine up to 5.000 € (§ 14 Abs. 2 UStG, § 26a UStG).
 * Kept general on purpose: final invoices after progress payments (Abschn. 14.8
 * UStAE), intra-EU supplies of goods, construction services, Austria and Switzerland.
 */
import type { DocUi } from "@/lib/doc-ui";
import type { LocalizedDocPage } from "@/lib/es-docs";
import { DE_UI } from "@/lib/de-docs";

export const DE_INVOICE_UI: DocUi = {
  ...DE_UI,
  countryQuestion: "Wie berechnen Sie die Umsatzsteuer?",
  countries: [
    {
      id: "ust19",
      label: "19 % USt.",
      currency: "EUR",
      taxLabel: "USt.",
      taxRate: 19,
      taxIdLabel: "Steuernummer",
      taxIdFieldLabel: "Steuernummer oder USt-IdNr.",
      withholdingLabel: "",
      note: "Regelsteuersatz für die meisten Waren und Dienstleistungen. Die Rechnung zeigt Zwischensumme (netto), 19 % Umsatzsteuer und den Gesamtbetrag. Für einen Kunden außerhalb der EU setzen Sie den Steuersatz auf 0 (siehe Fragen unten).",
    },
    {
      id: "ust7",
      label: "7 % USt.",
      currency: "EUR",
      taxLabel: "USt.",
      taxRate: 7,
      taxIdLabel: "Steuernummer",
      taxIdFieldLabel: "Steuernummer oder USt-IdNr.",
      withholdingLabel: "",
      note: "Ermäßigter Satz, nur für bestimmte Umsätze, etwa Bücher und Zeitungen, die meisten Lebensmittel oder die Einräumung von Urheberrechten (z. B. Nutzungsrechte an Texten). Im Zweifel gilt 19 %.",
    },
    {
      id: "ku",
      label: "Kleinunternehmer (§ 19 UStG)",
      currency: "EUR",
      taxLabel: "USt.",
      taxRate: 0,
      noTax: true,
      taxIdLabel: "Steuernummer",
      taxIdFieldLabel: "Steuernummer oder USt-IdNr.",
      withholdingLabel: "",
      printedNote: "Steuerbefreiung für Kleinunternehmer nach § 19 UStG: Im Rechnungsbetrag ist keine Umsatzsteuer enthalten.",
      note: "Für Umsatz bis 25.000 € im Vorjahr und bis 100.000 € im laufenden Jahr (netto). Es wird keine Umsatzsteuer ausgewiesen, und der Pflichthinweis auf die Steuerbefreiung wird unter den Betrag gedruckt.",
    },
    {
      id: "rc",
      label: "EU-Kunde (Reverse Charge)",
      currency: "EUR",
      taxLabel: "USt.",
      taxRate: 0,
      noTax: true,
      // Printed as "USt-IdNr." only when the number looks like one (taxIdKinds), so a Steuernummer is not mislabelled.
      taxIdLabel: "Steuernummer",
      taxIdFieldLabel: "USt-IdNr.",
      withholdingLabel: "",
      printedNote: "Steuerschuldnerschaft des Leistungsempfängers (Reverse Charge).",
      note: "Für Dienstleistungen an Unternehmen in einem anderen EU-Land: Der Kunde führt die Umsatzsteuer in seinem Land ab. Tragen Sie Ihre USt-IdNr. und die des Kunden ein. Nicht für Privatkunden und nicht für Warenlieferungen.",
    },
  ],
  variantQuestion: "Was stellen Sie in Rechnung?",
  variants: [
    {
      id: "leistung",
      label: "Dienstleistung / Freelance",
      docTitle: "RECHNUNG",
      note: "Für Design, Texte, Programmierung, Beratung, Handwerk und andere Leistungen. Beschreiben Sie Art und Umfang so genau, dass der Kunde die Rechnung ohne Rückfrage versteht.",
      lines: [""],
      placeholder: "z. B. Logo-Entwicklung, 3 Entwürfe, 2 Korrekturschleifen",
    },
    {
      id: "waren",
      label: "Warenverkauf",
      docTitle: "RECHNUNG",
      note: "Eine Position je Artikel, mit Menge und Einzelpreis. Versandkosten gehören in „Versand / Sonstiges“.",
      lines: [""],
      placeholder: "z. B. Keramiktasse, handgemacht, 300 ml",
    },
    {
      id: "monatlich",
      label: "Monatliche Abrechnung",
      docTitle: "RECHNUNG",
      note: "Für wiederkehrende Leistungen wie Website-Pflege, Unterricht oder Buchhaltung. Ändern Sie unter „Bemerkungen“ das Leistungsdatum in den Leistungszeitraum, z. B. den abgerechneten Monat.",
      lines: ["Leistungen im {month}"],
      placeholder: "z. B. Social-Media-Betreuung, 12 Beiträge",
    },
    {
      id: "abschlag",
      label: "Abschlagsrechnung",
      docTitle: "ABSCHLAGSRECHNUNG",
      note: "Für Anzahlungen und Teilzahlungen bei größeren Aufträgen. Nennen Sie Auftrag und Anteil in der Beschreibung. Die Schlussrechnung führt später alle Leistungen auf und zieht die Abschläge ab; mit Umsatzsteuer muss dabei auch die Steuer der Abschläge abgesetzt werden (Abschnitt 14.8 UStAE).",
      lines: ["1. Abschlag, 30 % des Auftragswerts"],
      placeholder: "z. B. 2. Abschlag, Badsanierung Müller",
    },
  ],
};

export const DE_INVOICE: LocalizedDocPage = {
  path: "/de/rechnung-erstellen",
  checked: "Zuletzt geprüft: Januar 2027",
  config: {
    slug: "de/rechnung-erstellen",
    kind: "invoice",
    name: "Rechnung erstellen",
    shortDesc: "Rechnung mit Umsatzsteuer, als Kleinunternehmer oder mit Reverse Charge schreiben und als PDF herunterladen.",
    docTitle: "RECHNUNG",
    numberLabel: "Rechnungsnr.",
    numberPrefix: "RE-",
    dateLabel: "Rechnungsdatum",
    dueLabel: "Zahlbar bis",
    dueDays: 14,
    fromLabel: "Von",
    toLabel: "An",
    showPrices: true,
    showPayment: true,
    paidStamp: false,
    taxIdProminent: false,
    defaultTaxLabel: "USt.",
    defaultTaxRate: 19,
    defaultCurrency: "EUR",
    defaultPaymentMethod: "Überweisung",
    defaultNotes: "Leistungsdatum: entspricht dem Rechnungsdatum.\nVielen Dank für Ihren Auftrag!",
    defaultTerms:
      "Zahlbar innerhalb von 14 Tagen ohne Abzug.\n\nBankverbindung:\nKontoinhaber: ______________________\nIBAN: ______________________________\nBIC: ____________\n\nBitte geben Sie die Rechnungsnummer als Verwendungszweck an.",
    metaTitle: "Rechnung erstellen kostenlos, auch für Kleinunternehmer",
    metaDescription:
      "Rechnung online erstellen, ohne Anmeldung: mit 19 % oder 7 % USt., als Kleinunternehmer mit § 19-Hinweis oder mit Reverse Charge. Alle Pflichtangaben, PDF sofort.",
    h1: "Rechnung erstellen: kostenlos als PDF",
    intro:
      "Tragen Sie Ihre Daten, den Kunden und Ihre Leistungen ein, wählen Sie 19 %, 7 %, Kleinunternehmer oder Reverse Charge, und laden Sie die Rechnung als PDF herunter. Pflichthinweise wie der zur Kleinunternehmerregelung werden automatisch gedruckt. Ein PDF passt für Privatkunden, Kunden im Ausland und Kleinunternehmer; wann Geschäftskunden in Deutschland eine E-Rechnung verlangen, steht weiter unten.",
    keywords: [
      "rechnung erstellen",
      "rechnung erstellen kostenlos",
      "rechnung schreiben",
      "rechnung online erstellen",
      "kleinunternehmer rechnung",
      "rechnung pdf",
      "rechnungsgenerator",
      "rechnungsvorlage",
    ],
    mustInclude: [
      "Vollständiger Name und Anschrift von Ihnen und von Ihrem Kunden.",
      "Ihre Steuernummer oder Ihre Umsatzsteuer-Identifikationsnummer (USt-IdNr.).",
      "Rechnungsdatum und eine fortlaufende Rechnungsnummer, die nur einmal vergeben wird, z. B. RE-2027-001.",
      "Menge und handelsübliche Bezeichnung der Waren oder Art und Umfang der Leistung.",
      "Zeitpunkt der Lieferung oder Leistung. Der Kalendermonat genügt; fällt er auf das Rechnungsdatum, reicht der Satz „Leistungsdatum entspricht dem Rechnungsdatum“.",
      "Das Entgelt ohne Umsatzsteuer, nach Steuersätzen getrennt, und jede vorab vereinbarte Minderung wie Rabatt oder Skonto.",
      "Steuersatz und Steuerbetrag, oder der Hinweis, warum keine Umsatzsteuer berechnet wird (Kleinunternehmer, Reverse Charge, steuerfreie Leistung).",
    ],
    faqs: [
      {
        q: "Ist der Rechnungsgenerator wirklich kostenlos?",
        a: "Ja, ohne Anmeldung, ohne Abo und ohne Wasserzeichen. Die kleine Zeile „Erstellt mit ToolMint“ in der Fußzeile lässt sich mit einem Häkchen abschalten. Das PDF entsteht in Ihrem Browser; Ihre Angaben werden nicht an einen Server geschickt.",
      },
      {
        q: "Wie schreibe ich eine Rechnung als Kleinunternehmer?",
        a: "Wählen Sie „Kleinunternehmer (§ 19 UStG)“. Die Rechnung weist dann keine Umsatzsteuer aus und druckt den Hinweis, dass die Steuerbefreiung für Kleinunternehmer gilt. Dieser Hinweis ist seit 2025 Pflicht (§ 34a UStDV); eine bestimmte Formulierung schreibt das Finanzamt nicht vor. Kleinunternehmer ist, wer im Vorjahr höchstens 25.000 € und im laufenden Jahr höchstens 100.000 € Umsatz hat, im Gründungsjahr höchstens 25.000 €. Schon der Umsatz, mit dem die Grenze im laufenden Jahr überschritten wird, ist umsatzsteuerpflichtig: Ab dieser Rechnung wählen Sie „19 % USt.“ oder „7 % USt.“.",
      },
      {
        q: "Reicht ab 2027 noch eine PDF-Rechnung, oder brauche ich eine E-Rechnung?",
        a: "Das hängt vom Kunden und von Ihrem Umsatz ab. Für Privatkunden, für Kunden im Ausland und für Kleinbetragsrechnungen bis 250 € bleibt das PDF erlaubt. Kleinunternehmer müssen nie E-Rechnungen ausstellen. Bei Rechnungen an Unternehmen in Deutschland gilt: Wer 2026 mehr als 800.000 € Gesamtumsatz hatte, muss seit dem 1. Januar 2027 E-Rechnungen (XRechnung oder ZUGFeRD) schicken. Wer darunter lag, darf 2027 noch Papier oder, mit Zustimmung des Kunden, ein PDF verwenden. Ab dem 1. Januar 2028 gilt die Pflicht für alle übrigen Unternehmen. Dieser Generator erstellt ein normales PDF, keine E-Rechnung.",
      },
      {
        q: "Was gilt für kleine Beträge bis 250 €?",
        a: "Für eine Kleinbetragsrechnung bis 250 € brutto genügen Name und Anschrift des Leistenden, das Rechnungsdatum, Menge und Art der Leistung, der Betrag einschließlich Steuer und der Steuersatz (§ 33 UStDV). Angaben zum Kunden, Rechnungsnummer und Steuernummer sind dann nicht nötig, schaden aber auch nicht.",
      },
      {
        q: "Wie funktioniert Reverse Charge bei einem Kunden in der EU?",
        a: "Erbringen Sie eine Dienstleistung an ein Unternehmen in einem anderen EU-Land, schuldet meist der Kunde die Umsatzsteuer in seinem Land. Wählen Sie „EU-Kunde (Reverse Charge)“: Die Rechnung weist keine Umsatzsteuer aus und druckt „Steuerschuldnerschaft des Leistungsempfängers“. Pflicht sind Ihre USt-IdNr. und die des Kunden; prüfen Sie die Nummer des Kunden vorher beim Bundeszentralamt für Steuern. Den Umsatz melden Sie außerdem in der Zusammenfassenden Meldung. Für Warenlieferungen in die EU gilt ein anderer Hinweis (steuerfreie innergemeinschaftliche Lieferung).",
      },
      {
        q: "Was schreibe ich, wenn der Kunde außerhalb der EU sitzt?",
        a: "Dienstleistungen an Unternehmen außerhalb der EU, etwa in der Schweiz, in Großbritannien oder den USA, sind in der Regel nicht in Deutschland steuerbar. Wählen Sie dann „19 % USt.“, setzen Sie den Steuersatz auf 0 und schreiben Sie unter „Bemerkungen“ zum Beispiel „Nicht im Inland steuerbare Leistung“. Für manche Leistungen, etwa an Grundstücken oder bei Veranstaltungen, gelten andere Regeln; fragen Sie im Zweifel Ihre Steuerberatung.",
      },
      {
        q: "Wie nummeriere ich meine Rechnungen richtig?",
        a: "Jede Nummer darf nur einmal vorkommen, und die Folge soll lückenlos nachvollziehbar sein, z. B. RE-2027-001, RE-2027-002. Sie dürfen mehrere Nummernkreise führen, etwa einen pro Jahr. Nach jedem Download schlägt der Generator auf diesem Gerät die nächste Nummer vor, wenn „Meine Angaben speichern“ aktiv ist.",
      },
      {
        q: "Wie lange muss ich Rechnungen aufbewahren?",
        a: "Acht Jahre, gerechnet ab dem Ende des Jahres, in dem die Rechnung ausgestellt wurde (§ 14b UStG, seit 2025; vorher zehn Jahre). Das gilt für Rechnungen, die Sie schreiben, und für die, die Sie erhalten. Dieser Generator speichert keine Rechnungen: Legen Sie jedes PDF selbst ab.",
      },
      {
        q: "Was ist der Unterschied zwischen Angebot, Rechnung und Quittung?",
        a: "Das Angebot nennt den Preis, bevor der Auftrag beginnt, und ist noch keine Zahlungsaufforderung. Die Rechnung rechnet die erbrachte Leistung ab und fordert zur Zahlung auf. Die Quittung bestätigt, dass Geld, meist bar, schon eingegangen ist. Eine Rechnung kann zugleich als Quittung dienen, wenn Sie „Betrag bar erhalten“ mit Datum und Unterschrift vermerken.",
      },
      {
        q: "Kann ich die Rechnung auch für Österreich oder die Schweiz verwenden?",
        a: "Die Bedienung schon, die Steuerhinweise nicht: Sie sind für Deutschland geschrieben. In Österreich gelten 20 % Umsatzsteuer und eine eigene Kleinunternehmerregelung, in der Schweiz die Mehrwertsteuer mit 8,1 % Normalsatz und der Franken. Tragen Sie Steuersatz, Währung und den passenden Hinweis dann selbst ein.",
      },
    ],
    related: [],
  },
  badges: "Kostenlos · Ohne Anmeldung · Ohne Wasserzeichen · Mit § 19-Hinweis · Auch am Handy",
  breadcrumbHome: "Startseite",
  howTo: {
    name: "So erstellen Sie eine Rechnung online",
    steps: [
      { name: "Umsatzsteuer wählen", text: "19 %, 7 %, Kleinunternehmer oder EU-Kunde mit Reverse Charge. Steuersatz und Pflichthinweis passen sich an." },
      { name: "Art der Rechnung wählen", text: "Dienstleistung, Warenverkauf, monatliche Abrechnung oder Abschlagsrechnung. Überschrift und Vorschläge ändern sich mit." },
      { name: "Ihre Daten und den Kunden eintragen", text: "Name, Anschrift, Steuernummer oder USt-IdNr. Auf Wunsch mit Logo und eigener Farbe." },
      { name: "Leistungen und Bankverbindung ergänzen", text: "Eine Position je Leistung oder Artikel. Prüfen Sie das Leistungsdatum unter „Bemerkungen“ und tragen Sie Ihre IBAN ein." },
      { name: "PDF herunterladen und senden", text: "Vorschau prüfen, PDF herunterladen und per E-Mail schicken. Bewahren Sie eine Kopie acht Jahre auf." },
    ],
  },
  mustIncludeTitle: "Pflichtangaben einer Rechnung (§ 14 UStG)",
  mustIncludeIntro:
    "Eine Rechnung über 250 € brutto muss nach § 14 Abs. 4 UStG diese Angaben enthalten. Fehlt etwas, kann Ihr Kunde die Vorsteuer nicht abziehen und bittet um eine korrigierte Rechnung. Das Formular hat für jede Angabe ein Feld:",
  example: {
    title: "Beispiel: Rechnung einer Kleinunternehmerin",
    intro: "Lena, freiberufliche Fotografin in Leipzig und Kleinunternehmerin, rechnet im Januar ein Shooting für eine Agentur ab:",
    rows: [
      { label: "Mitarbeiterporträts, Shooting vor Ort (4 Std. × 95,00 €)", value: "380,00 €" },
      { label: "Bildbearbeitung (20 Fotos × 6,00 €)", value: "120,00 €" },
      { label: "Gesamtbetrag", value: "500,00 €", strong: true },
    ],
    after: [
      "Unter dem Betrag steht „Steuerbefreiung für Kleinunternehmer nach § 19 UStG: Im Rechnungsbetrag ist keine Umsatzsteuer enthalten.“ Dazu kommen Lenas Steuernummer, die Rechnungsnummer RE-2027-004, der Satz zum Leistungsdatum und ihre IBAN.",
      "Wäre Lena nicht Kleinunternehmerin, stünde dort: Zwischensumme 500,00 €, USt. 19 % 95,00 €, Gesamtbetrag 595,00 €. Als Kleinunternehmerin muss sie auch 2028 keine E-Rechnung ausstellen; an die Agentur darf sie ein PDF schicken, wenn die Agentur damit einverstanden ist.",
    ],
  },
  countries: {
    title: "Welche Rechnung für welchen Fall?",
    intro: "Was auf die Rechnung gehört und ob ein PDF genügt, hängt von Ihrem Steuerstatus und vom Kunden ab. Die häufigsten Fälle:",
    headers: ["Fall", "Umsatzsteuer", "Pflichthinweis", "PDF erlaubt?"],
    rows: [
      ["Regelbesteuert, Kunde ist Privatperson", "19 % oder 7 %", "Kein besonderer Hinweis", "Ja"],
      [
        "Regelbesteuert, Kunde ist Unternehmen in Deutschland",
        "19 % oder 7 %, getrennt ausgewiesen",
        "Kein besonderer Hinweis",
        "2027 nur bei höchstens 800.000 € Umsatz 2026 und mit Zustimmung des Kunden; ab 2028 E-Rechnung",
      ],
      ["Kleinunternehmer (§ 19 UStG)", "Keine", "Steuerbefreiung für Kleinunternehmer", "Ja, an Unternehmen mit deren Zustimmung; nie E-Rechnungspflicht"],
      ["Dienstleistung an Unternehmen in der EU", "Keine deutsche", "Steuerschuldnerschaft des Leistungsempfängers, beide USt-IdNr.", "Ja"],
      ["Dienstleistung an Unternehmen außerhalb der EU", "Meist keine", "z. B. „Nicht im Inland steuerbare Leistung“", "Ja"],
      ["Kleinbetragsrechnung bis 250 € brutto", "Steuersatz angeben, Betrag brutto", "Kein besonderer Hinweis", "Ja, auch an Unternehmen"],
    ],
    note: "Vereinfachte Übersicht, keine Steuerberatung. Bauleistungen, Warenlieferungen in die EU und steuerfreie Umsätze nach § 4 UStG haben eigene Regeln.",
  },
  legal: {
    title: "Rechnung, Umsatzsteuer und E-Rechnung: was 2027 gilt",
    paragraphs: [
      "Die Pflichtangaben stehen in § 14 Abs. 4 UStG, für Kleinbetragsrechnungen bis 250 € in § 33 UStDV und für Kleinunternehmer seit 2025 in § 34a UStDV. An Unternehmen müssen Sie innerhalb von sechs Monaten nach der Leistung eine Rechnung ausstellen, an Privatkunden nur in bestimmten Fällen, etwa bei Arbeiten an einem Grundstück. Wer die Rechnung nicht oder zu spät ausstellt, riskiert ein Bußgeld bis 5.000 €.",
      "Seit dem 1. Januar 2025 müssen alle Unternehmen in Deutschland E-Rechnungen empfangen können. Ausstellen müssen sie diese für Umsätze an andere Unternehmen im Inland schrittweise: seit dem 1. Januar 2027 Unternehmen mit mehr als 800.000 € Gesamtumsatz im Jahr 2026, ab dem 1. Januar 2028 alle übrigen. Eine E-Rechnung ist ein strukturierter Datensatz nach der Norm EN 16931, etwa XRechnung oder ZUGFeRD. Ein normales PDF, auch das von dieser Seite, ist keine E-Rechnung. Dauerhaft ausgenommen sind Kleinunternehmer, Kleinbetragsrechnungen bis 250 € und Rechnungen an Privatkunden.",
      "Rechnungen bewahren Sie acht Jahre auf (§ 14b UStG). Diese Seite gibt allgemeine Informationen und ersetzt keine Steuerberatung. Wenn Sie unsicher sind, fragen Sie Ihre Steuerberatung oder Ihre IHK.",
    ],
  },
  faqTitle: "Häufige Fragen",
  relatedTitle: "Weitere Werkzeuge",
  related: [
    { href: "/tools/quotation-generator", name: "Angebot erstellen (Englisch)", desc: "Preis und Gültigkeit vor Auftragsbeginn festhalten; später mit einem Klick in eine Rechnung übernehmen." },
    { href: "/tools/receipt-generator", name: "Quittung erstellen (Englisch)", desc: "Zahlungseingang bestätigen, z. B. bei Barzahlung." },
    { href: "/templates/invoice-template-excel", name: "Rechnungsvorlage für Excel (Englisch)", desc: "Excel-Datei, die Summen selbst berechnet, mit Rechnungsliste und Zahlungsstatus." },
    { href: "/tools/invoice-generator", name: "Invoice Generator (Englisch)", desc: "Die englische Version für Kunden, die kein Deutsch lesen." },
  ],
};
