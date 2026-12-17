import type { McpContent } from '@/data/mcp-types'

export const mcp: McpContent = {
  labels: {
    eyebrow: 'Fleet MCP',
    description:
      'Fleet MCP verbindet Ihre Standorte mit dem KI-Assistenten, den Ihr Team bereits nutzt. Stellen Sie eine Frage in normaler Sprache, und Fleet antwortet mit Live-Daten.',
    connected: 'Mit Fleet verbunden',
    repair: {
      nav: ['Anlagenkosten', 'Standortleistung', 'Wartung diesen Monat'],
      columns: ['Anlage', 'Standort', 'Reparaturen', 'Kosten', 'Empfehlung'],
      replace: 'Ersetzen',
      repair: 'Reparieren',
      phoneRepairs: 'Reparaturen, letzte 12 Monate',
      phoneQuote: 'Angebot für Ersatz',
      progressNote: 'Die Reparaturen haben {percent} % der Ersatzkosten erreicht',
      recommendation: 'Empfehlung: ersetzen',
    },
    due: {
      columns: ['Standort', 'Was fällig ist', 'Frist', 'Wenn es sich verzögert'],
      days: {
        thu: 'Fällig Do.',
        fri: 'Fällig Fr.',
        sat: 'Fällig Sa.',
      },
    },
  },
  pages: {
    overview: [
      {
        kind: 'kpi',
        title: 'Sehen Sie, was die Instandhaltung jeden Standort wirklich kostet',
        question:
          'Welchen Anteil am Umsatz macht die geplante Instandhaltung bei aktueller Belegung im gesamten Portfolio aus?',
        source: 'Fleet · Vermietung, Umsatz und geplante Instandhaltung · 14 Standorte',
        answer:
          'Über 14 Standorte mit 89 % Belegung beansprucht die geplante Instandhaltung 6,1 % des Monatsumsatzes.',
        stats: [
          {
            label: 'Belegung',
            value: '89 %',
            note: '612 von 688 Einheiten vermietet',
          },
          {
            label: 'Monatsumsatz',
            value: '$3,9M',
            note: 'Mieten und Nebenkosten',
          },
          {
            label: 'Geplante Instandhaltung',
            value: '$238.000',
            note: 'Geplante Arbeiten, dieser Monat',
          },
          {
            label: 'Anteil am Umsatz',
            value: '6,1 %',
            note: 'Instandhaltung ÷ Umsatz',
          },
        ],
      },
    ],
    webAndMobile: [
      {
        kind: 'repair',
        title: 'Antworten vor Ort, nicht nur am Schreibtisch',
        question:
          'Zu welchen Anlagen wurden meine Techniker in diesem Quartal am häufigsten gerufen?',
        source: 'Fleet · Mobile Arbeitsaufträge, letzte 90 Tage',
        answer:
          'Drei Anlagen verursachen 58 % der Einsätze in diesem Quartal. Die Druckerhöhungsanlage in Riverside sollte ersetzt werden:',
        rows: [
          {
            name: 'Druckerhöhungsanlage P-1',
            site: 'Riverside Residences',
            count: 7,
            cost: '$12,900',
            replace: true,
          },
          {
            name: 'Parkhausschranke B-2',
            site: 'Northgate Mall',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: 'Lobbytürantrieb D-4',
            site: 'Tower B',
            count: 4,
            cost: '$3,100',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir die Druckerhöhungsanlage in Riverside reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie P-1',
          repairs: '$21,700',
          quote: '$34,000',
          progress: 64,
          reason:
            'Die Techniker verzeichneten 7 Einsätze in 90 Tagen wegen desselben Dichtungsschadens. Ein Ersatz kostet weniger als ein weiteres Jahr Reparaturen.',
        },
      },
    ],
    integrations: [
      {
        kind: 'kpi',
        title: 'Eine Frage über alle verbundenen Systeme hinweg',
        question:
          'Welchen Anteil am Umsatz hatte die Instandhaltung in Harbour Point letzten Monat, auf Basis unserer ERP- und Vermietungsdaten?',
        source: 'Fleet · ERP-Rechnungen, Vermietungssystem und Arbeitsaufträge · Harbour Point',
        answer:
          'Aus Ihren ERP-Rechnungen und Vermietungsdaten ergibt sich: Die Instandhaltung machte letzten Monat 7,0 % des Umsatzes in Harbour Point aus.',
        stats: [
          {
            label: 'Belegung',
            value: '92 %',
            note: 'Aus Ihrem Vermietungssystem',
          },
          {
            label: 'Monatsumsatz',
            value: '$412.000',
            note: 'Aus Ihrem ERP',
          },
          {
            label: 'Instandhaltungskosten',
            value: '$28.800',
            note: 'Rechnungen, den Arbeitsaufträgen zugeordnet',
          },
          {
            label: 'Anteil am Umsatz',
            value: '7,0 %',
            note: 'Instandhaltung ÷ Umsatz',
          },
        ],
      },
    ],
    runnerAi: [
      {
        kind: 'repair',
        title: 'Hören Sie auf, für Reparaturen zu zahlen, wo ein Austausch fällig ist',
        question: 'Welche Anlagen kosten uns am meisten an Reparaturen?',
        source: 'Fleet · Arbeitsaufträge + Anlagenkosten, letzte 90 Tage',
        answer:
          'Drei Anlagen machen 61 % der Reparaturkosten in diesem Quartal aus. Die Kältemaschine in Harbour Point sollte ersetzt werden:',
        rows: [
          {
            name: 'Kältemaschine CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: 'Rolltreppe E-1',
            site: 'Northgate Mall',
            count: 4,
            cost: '$9,750',
            replace: false,
          },
          {
            name: 'Lüftungsgerät AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir die Kältemaschine in Harbour Point reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            'Beim aktuellen Tempo übersteigen die Reparaturen die Ersatzkosten in etwa 4 Monaten. 6 Einsätze in 90 Tagen, immer derselbe Verdichterfehler.',
        },
      },
    ],
    fleetMail: [
      {
        kind: 'due',
        title: 'Sehen Sie, welche Dienstleisterantworten Arbeiten aufhalten',
        question:
          'Welche Dienstleisterangebote warten noch auf Antwort, und welche Aufträge verzögern sich, wenn bis zum Wochenende keine kommt?',
        source: 'Fleet · Fleet Mail-Verläufe und offene Arbeitsaufträge',
        answer:
          '3 Angebote sind unbeantwortet. Kommt bis Samstag keine Antwort, verzögern sich 3 Aufträge:',
        rows: [
          {
            site: 'Tower B',
            item: 'Angebot Dachabdichtung',
            due: 'thu',
            impact: 'Die Reparatur verpasst das Schönwetterfenster',
          },
          {
            site: 'Northgate Mall',
            item: 'Angebot Rolltreppenhandlauf',
            due: 'fri',
            impact: 'Die Rolltreppe bleibt übers Wochenende gesperrt',
          },
          {
            site: 'Harbour Point',
            item: 'Angebot Kühlturmreinigung',
            due: 'fri',
            impact: 'Die Legionellenreinigung verpasst ihren Termin',
          },
        ],
      },
    ],
    workflowBuilder: [
      {
        kind: 'due',
        title: 'Freigaben erkennen, bevor sie einen Workflow aufhalten',
        question:
          'Welche Freigaben warten in unseren Workflows, und was steht still, wenn bis zum Wochenende niemand freigibt?',
        source: 'Fleet · Workflows, die auf Freigabe warten',
        answer: '4 Freigaben stehen aus. Ohne Freigabe bis Samstag sind 3 Standorte betroffen:',
        rows: [
          {
            site: 'Harbour Point',
            item: 'Heißarbeitserlaubnis für den Technikraum',
            due: 'thu',
            impact: 'Die Reparatur der Kälteleitungen kann nicht beginnen',
          },
          {
            site: 'Northgate Mall',
            item: 'Unterweisung für 2 Reinigungskräfte',
            due: 'fri',
            impact: 'Die Grundreinigung am Wochenende ist unterbesetzt',
          },
          {
            site: 'Tower B',
            item: 'Bestellung für Aufzugsteile',
            due: 'fri',
            impact: 'Aufzug L2 bleibt außer Betrieb',
          },
        ],
      },
    ],
    preventiveMaintenance: [
      {
        kind: 'due',
        title: 'Geplante Wartung darf nicht ins Wochenende rutschen',
        question:
          'Welche geplanten Wartungsaufgaben sind vor dem Wochenende noch offen, und was passiert, wenn sie sich verzögern?',
        source: 'Fleet · Wartungsplan, diese Woche',
        answer:
          '5 Wartungsaufgaben sind vor Samstag noch offen. Verzögern sie sich, sind 3 Standorte betroffen:',
        rows: [
          {
            site: 'Harbour Point',
            item: 'Quartalswartung Kältemaschine',
            due: 'fri',
            impact: 'Die Garantiebedingung wird verletzt',
          },
          {
            site: 'Tower B',
            item: 'Test der Notbeleuchtung',
            due: 'thu',
            impact: 'Im Brandschutzprotokoll entsteht eine Lücke',
          },
          {
            site: 'Northgate Mall',
            item: 'Wöchentlicher Probelauf Sprinklerpumpe',
            due: 'fri',
            impact: 'Der Prüfnachweis für den Versicherer ist unvollständig',
          },
        ],
      },
    ],
    reactiveMaintenance: [
      {
        kind: 'repair',
        title: 'Erkennen Sie die wiederkehrenden Fehler hinter Ihren Störungsaufträgen',
        question: 'Welche Anlagen tauchen immer wieder als Störungsaufträge auf?',
        source: 'Fleet · Störungsaufträge, letzte 90 Tage',
        answer:
          'Drei Anlagen haben in diesem Quartal 17 Störungsaufträge ausgelöst. Das Gebläsekonvektorgerät in Tower B sollte ersetzt werden:',
        rows: [
          {
            name: 'Gebläsekonvektor FCU-12',
            site: 'Tower B',
            count: 8,
            cost: '$7,900',
            replace: true,
          },
          {
            name: 'Rolltor RS-3',
            site: 'Westport DC',
            count: 5,
            cost: '$4,600',
            replace: false,
          },
          {
            name: 'WC-Spülventile',
            site: 'Northgate Mall',
            count: 4,
            cost: '$1,800',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir FCU-12 in Tower B reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie FCU-12',
          repairs: '$11,400',
          quote: '$14,500',
          progress: 79,
          reason:
            '8 Störungsaufträge in 90 Tagen wegen desselben Motorfehlers. Zwei weitere Reparaturen würden die Kosten eines neuen Geräts übersteigen.',
        },
      },
    ],
    analyticsReporting: [
      {
        kind: 'kpi',
        title: 'Kosten pro Standort mit einer Frage auswerten',
        question:
          'Was hat die Störungsbeseitigung in diesem Quartal pro Quadratmeter an jedem Standort gekostet?',
        source: 'Fleet · Arbeitsaufträge, Rechnungen und Flächen · 14 Standorte',
        answer:
          'Die Störungsbeseitigung kostete in diesem Quartal durchschnittlich $4,20 pro Quadratmeter, 12 % weniger als im Vorquartal.',
        stats: [
          {
            label: 'Störungsaufträge',
            value: '1.284',
            note: 'Über 14 Standorte',
          },
          {
            label: 'Kosten Störungen',
            value: '$486.000',
            note: 'Rechnungen, den Aufträgen zugeordnet',
          },
          {
            label: 'Fläche',
            value: '115.700 m²',
            note: 'Vermietbare Fläche',
          },
          {
            label: 'Kosten pro m²',
            value: '$4,20',
            note: '12 % weniger als im Vorquartal',
          },
        ],
      },
    ],
    assetManagement: [
      {
        kind: 'repair',
        title: 'Erkennen Sie, wann der Erhalt einer Anlage teurer ist als ihr Ersatz',
        question: 'Welche Anlagen kosten uns am meisten an Reparaturen?',
        source: 'Fleet · Anlagenregister + Reparaturkosten, letzte 12 Monate',
        answer:
          'Drei Anlagen machen 54 % der Reparaturkosten in diesem Jahr aus. Der Kessel in Tower B sollte ersetzt werden:',
        rows: [
          {
            name: 'Kessel B-1',
            site: 'Tower B',
            count: 9,
            cost: '$22,600',
            replace: true,
          },
          {
            name: 'Aufzug L2',
            site: 'Harbour Point',
            count: 5,
            cost: '$11,300',
            replace: false,
          },
          {
            name: 'Generator G-1',
            site: 'Westport DC',
            count: 3,
            cost: '$5,400',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir den Kessel in Tower B reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie B-1',
          repairs: '$22,600',
          quote: '$41,000',
          progress: 55,
          reason:
            'Der Kessel ist 19 Jahre alt und ist in diesem Jahr 9-mal ausgefallen. Innerhalb von 8 Monaten übersteigen die Reparaturen die Ersatzkosten.',
        },
      },
    ],
    documentManagement: [
      {
        kind: 'due',
        title: 'Verpassen Sie keine Zertifikatsverlängerung',
        question:
          'Welche Zertifikate und Genehmigungen laufen vor dem Wochenende ab, und was passiert, wenn sie verfallen?',
        source: 'Fleet · Dokumentenregister und Ablaufdaten',
        answer: '3 Dokumente laufen vor Samstag ab. Verfallen sie, sind 3 Standorte betroffen:',
        rows: [
          {
            site: 'Tower B',
            item: 'Prüfbescheinigung Aufzug',
            due: 'fri',
            impact: 'Aufzug L2 muss außer Betrieb genommen werden',
          },
          {
            site: 'Northgate Mall',
            item: 'Wartungsnachweis Brandmeldeanlage',
            due: 'thu',
            impact: 'Der Versicherungsschutz ist gefährdet',
          },
          {
            site: 'Harbour Point',
            item: 'Prüfung Druckbehälter',
            due: 'fri',
            impact: 'Die Kesselanlage darf rechtlich nicht betrieben werden',
          },
        ],
      },
    ],
    auditTracking: [
      {
        kind: 'kpi',
        title: 'Beantworten Sie Prüferfragen mit einer Frage',
        question:
          'Wie viele gesetzliche Prüfungen haben wir letztes Quartal fristgerecht erledigt, und wo gibt es Lücken?',
        source: 'Fleet · Audit-Log, Prüfungen und Abnahmen · 14 Standorte',
        answer:
          '97,8 % der gesetzlichen Prüfungen wurden letztes Quartal fristgerecht abgenommen. 9 waren verspätet, alle an zwei Standorten.',
        stats: [
          {
            label: 'Fällige Prüfungen',
            value: '412',
            note: 'Über 14 Standorte',
          },
          {
            label: 'Fristgerecht abgenommen',
            value: '403',
            note: 'Mit Fotos und Abnahme',
          },
          {
            label: 'Verspätet',
            value: '9',
            note: 'Tower B und Westport DC',
          },
          {
            label: 'Termintreue',
            value: '97,8 %',
            note: 'Fristgerecht abgenommene Prüfungen',
          },
        ],
      },
    ],
    cafm: [
      {
        kind: 'repair',
        title: 'Hören Sie auf, für Reparaturen zu zahlen, wo ein Austausch fällig ist',
        question: 'Welche Gebäudesysteme kosten uns am meisten an Reparaturen?',
        source: 'Fleet · CAFM-Arbeitsaufträge + Anlagenkosten, letzte 90 Tage',
        answer:
          'Drei Anlagen machen 57 % der Reparaturkosten in diesem Quartal aus. Die Kältemaschine in Harbour Point sollte ersetzt werden:',
        rows: [
          {
            name: 'Kältemaschine CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: 'Aufzug L2',
            site: 'Tower B',
            count: 4,
            cost: '$8,900',
            replace: false,
          },
          {
            name: 'Lüftungsgerät AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir die Kältemaschine in Harbour Point reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            'Beim aktuellen Tempo übersteigen die Reparaturen die Ersatzkosten in etwa 4 Monaten. 6 Einsätze in 90 Tagen, immer derselbe Verdichterfehler.',
        },
      },
      {
        kind: 'due',
        title: 'Halten Sie jedes Gebäude bis ins Wochenende regelkonform',
        question:
          'Welche gesetzlichen Prüfungen sind vor dem Wochenende fällig, und was passiert, wenn sie versäumt werden?',
        source: 'Fleet · Prüfplan, diese Woche',
        answer:
          '4 gesetzliche Prüfungen sind vor Samstag fällig. Werden sie versäumt, sind 3 Standorte betroffen:',
        rows: [
          {
            site: 'Tower B',
            item: 'Prüfung Brandschutztüren, Etagen 4–8',
            due: 'fri',
            impact: 'Die Brandschutzbewertung meldet einen Verstoß',
          },
          {
            site: 'Harbour Point',
            item: 'Legionellen-Temperaturkontrolle',
            due: 'thu',
            impact: 'Im Trinkwasserprotokoll entsteht eine Lücke',
          },
          {
            site: 'Northgate Mall',
            item: 'Gassicherheitsprüfung, Food-Court',
            due: 'fri',
            impact: 'Die Food-Court-Küchen dürfen nicht öffnen',
          },
        ],
      },
    ],
    pms: [
      {
        kind: 'kpi',
        title: 'Steuern Sie Ausgaben als Anteil an der Miete',
        question:
          'Welchen Anteil an der Miete macht die Instandhaltung bei aktueller Belegung in unseren Wohnanlagen aus?',
        source: 'Fleet · Mietverträge, Mietliste und Instandhaltung · 6 Wohnanlagen',
        answer:
          'Bei 94 % Belegung beansprucht die Instandhaltung in diesem Monat 8,2 % der Miete in Ihren 6 Wohnanlagen.',
        stats: [
          {
            label: 'Belegung',
            value: '94 %',
            note: '451 von 480 Einheiten vermietet',
          },
          {
            label: 'Monatsmiete',
            value: '$1,08M',
            note: 'Mietliste, dieser Monat',
          },
          {
            label: 'Instandhaltung',
            value: '$88.600',
            note: 'Geplant und Störungen',
          },
          {
            label: 'Anteil an der Miete',
            value: '8,2 %',
            note: 'Instandhaltung ÷ Miete',
          },
        ],
      },
    ],
    workOrders: [
      {
        kind: 'due',
        title: 'Sehen Sie, welche Arbeitsaufträge ihr SLA verfehlen',
        question: 'Welche offenen Arbeitsaufträge verletzen vor dem Wochenende ihr SLA?',
        source: 'Fleet · Offene Arbeitsaufträge und SLA-Timer',
        answer:
          '3 Arbeitsaufträge verletzen vor Samstag ihr SLA, wenn sie heute niemand übernimmt:',
        rows: [
          {
            site: 'Tower B',
            item: 'Brandschutztür schließt nicht, Etage 6',
            due: 'thu',
            impact: 'Dringendes SLA verletzt, Brandrisiko bleibt bestehen',
          },
          {
            site: 'Harbour Point',
            item: 'Niederdruckalarm Kältemaschine',
            due: 'fri',
            impact: 'SLA mit hoher Priorität verletzt',
          },
          {
            site: 'Northgate Mall',
            item: 'Niedriger Wasserdruck in den Toiletten',
            due: 'fri',
            impact: 'Mieterbeschwerden nehmen weiter zu',
          },
        ],
      },
    ],
    fieldService: [
      {
        kind: 'due',
        title: 'Planen Sie die Außeneinsätze der Woche nach Fälligkeit',
        question:
          'Welche Außeneinsätze sind vor dem Wochenende fällig, und welche Standorte sind betroffen, wenn die Techniker es nicht schaffen?',
        source: 'Fleet · Technikerpläne und offene Einsätze',
        answer:
          '6 Außeneinsätze sind vor Samstag fällig. Werden sie versäumt, sind 3 Standorte betroffen:',
        rows: [
          {
            site: 'Westport DC',
            item: 'Hydraulikwartung Überladebrücke',
            due: 'thu',
            impact: 'Zwei Ladetore werden geschlossen',
          },
          {
            site: 'Northgate Mall',
            item: 'Sicherheitsprüfung Rolltreppe',
            due: 'fri',
            impact: 'Rolltreppe E-1 muss stillgelegt werden',
          },
          {
            site: 'Bayview Hotel',
            item: 'Reinigung Küchenabluft',
            due: 'fri',
            impact: 'Die Küche fällt bei der Brandschutzprüfung durch',
          },
        ],
      },
    ],
    tenants: [
      {
        kind: 'kpi',
        title: 'Sehen Sie, wie Mieteranfragen den Umsatz beeinflussen',
        question:
          'Wie viele Mieteranfragen haben wir letzten Monat im Zielzeitraum erledigt, und welchen Anteil der Nebenkosten haben sie gekostet?',
        source: 'Fleet · Mieteranfragen, Nebenkosten und Arbeitsaufträge · 6 Standorte',
        answer:
          '92 % der Mieteranfragen wurden letzten Monat im Zielzeitraum erledigt und kosteten 3,4 % der Nebenkosteneinnahmen.',
        stats: [
          {
            label: 'Mieteranfragen',
            value: '846',
            note: 'Über 6 Standorte',
          },
          {
            label: 'Im Zielzeitraum erledigt',
            value: '778',
            note: 'Innerhalb der vereinbarten Reaktionszeiten',
          },
          {
            label: 'Kosten der Anfragen',
            value: '$41.300',
            note: 'Arbeit und Material',
          },
          {
            label: 'Anteil an den Nebenkosten',
            value: '3,4 %',
            note: 'Kosten ÷ Nebenkosteneinnahmen',
          },
        ],
      },
    ],
    facilityManagement: [
      {
        kind: 'repair',
        title: 'Hören Sie auf, für Reparaturen zu zahlen, wo ein Austausch fällig ist',
        question:
          'Welche Anlagen an unseren Kundenstandorten kosten uns am meisten an Reparaturen?',
        source: 'Fleet · Arbeitsaufträge + Anlagenkosten, letzte 90 Tage',
        answer:
          'Drei Anlagen machen in diesem Quartal 60 % der Reparaturkosten Ihrer Verträge aus. Die Kältemaschine in Tower B sollte ersetzt werden:',
        rows: [
          {
            name: 'Kältemaschine CH-1',
            site: 'Tower B',
            count: 7,
            cost: '$19,800',
            replace: true,
          },
          {
            name: 'Aufzug L1',
            site: 'Harbour Point',
            count: 4,
            cost: '$8,400',
            replace: false,
          },
          {
            name: 'Feuerlöschpumpe FP-2',
            site: 'Westport DC',
            count: 3,
            cost: '$4,900',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir dem Kunden den Ersatz der Kältemaschine in Tower B empfehlen?',
          source: 'Fleet · Anlagenhistorie CH-1',
          repairs: '$38,200',
          quote: '$64,000',
          progress: 60,
          reason:
            'In etwa 5 Monaten übersteigen die Reparaturen die Ersatzkosten. Eine Ersatzempfehlung sichert Ihr SLA für diesen Vertrag.',
        },
      },
      {
        kind: 'due',
        title: 'Halten Sie jeden Vertrag bis ins Wochenende im Plan',
        question:
          'Welche Vertragsleistungen sind vor dem Wochenende fällig, und welche Kunden sind betroffen, wenn sie sich verzögern?',
        source: 'Fleet · Vertragspläne und SLAs',
        answer:
          '5 Vertragsleistungen sind vor Samstag fällig. Verzögern sie sich, sind 3 Kunden betroffen:',
        rows: [
          {
            site: 'Tower B',
            item: 'Monatlicher Lasttest Generator',
            due: 'fri',
            impact: 'Vertrags-KPI in diesem Monat verfehlt',
          },
          {
            site: 'Harbour Point',
            item: 'Quartalswartung Aufzug',
            due: 'thu',
            impact: 'Der Kundenbericht zeigt eine überfällige Aufgabe',
          },
          {
            site: 'Westport DC',
            item: 'Wöchentlicher Test Brandmeldeanlage',
            due: 'fri',
            impact: 'Der Prüfnachweis für den Versicherer ist unvollständig',
          },
        ],
      },
    ],
    retail: [
      {
        kind: 'due',
        title: 'Machen Sie jedes Einkaufszentrum fit für den Wochenendansturm',
        question:
          'Welche Aufgaben müssen vor dem Wochenende erledigt sein, und welche Einkaufszentren sind betroffen, wenn sie sich verzögern?',
        source: 'Fleet · Wartungsplan der Einkaufszentren und Roboterflotte',
        answer:
          '4 Aufgaben sind vor Samstag fällig. Verzögern sie sich, sind 3 Einkaufszentren betroffen:',
        rows: [
          {
            site: 'Northgate Mall',
            item: 'Wartung von 2 Bodenreinigungsrobotern',
            due: 'fri',
            impact: 'Die nächtliche Bodenreinigung fällt aus',
          },
          {
            site: 'Eastfield Centre',
            item: 'Sicherheitsprüfung Rolltreppe E-3',
            due: 'thu',
            impact: 'Die Hauptrolltreppe ist am Samstag gesperrt',
          },
          {
            site: 'Harbour Walk',
            item: 'Reinigung Fettabscheider Food-Court',
            due: 'fri',
            impact: 'Die Food-Court-Küchen dürfen nicht öffnen',
          },
        ],
      },
      {
        kind: 'repair',
        title: 'Hören Sie auf, für Reparaturen zu zahlen, wo ein Austausch fällig ist',
        question: 'Welche Anlagen in unseren Einkaufszentren kosten uns am meisten an Reparaturen?',
        source: 'Fleet · Arbeitsaufträge + Anlagenkosten, letzte 90 Tage',
        answer:
          'Drei Anlagen machen 63 % der Reparaturkosten in diesem Quartal aus. Rolltreppe E-1 in Northgate sollte ersetzt werden:',
        rows: [
          {
            name: 'Rolltreppe E-1',
            site: 'Northgate Mall',
            count: 7,
            cost: '$21,600',
            replace: true,
          },
          {
            name: 'Parkhausschranke B-2',
            site: 'Eastfield Centre',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: 'Lüftungsgerät Food-Court AHU-2',
            site: 'Harbour Walk',
            count: 3,
            cost: '$5,800',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir Rolltreppe E-1 in Northgate reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie E-1',
          repairs: '$41,500',
          quote: '$96,000',
          progress: 43,
          reason:
            'E-1 war in diesem Quartal 7-mal an Wochenenden gesperrt, Ihren umsatzstärksten Tagen. Jede Sperrung hält Kunden vom Obergeschoss fern.',
        },
      },
    ],
    hospitality: [
      {
        kind: 'kpi',
        title: 'Sehen Sie, was die Instandhaltung pro belegtem Zimmer kostet',
        question:
          'Was kostet uns die Instandhaltung bei der Belegung dieses Monats pro belegtem Zimmer im Bayview Hotel?',
        source: 'Fleet · Belegung, Umsatz und Instandhaltung · Bayview Hotel',
        answer:
          'Bei 81 % Belegung kostet die Instandhaltung $9,40 pro belegter Zimmernacht, 4,6 % des Logisumsatzes.',
        stats: [
          {
            label: 'Belegung',
            value: '81 %',
            note: '7.290 Zimmernächte verkauft',
          },
          {
            label: 'Logisumsatz',
            value: '$1,49M',
            note: 'Dieser Monat',
          },
          {
            label: 'Instandhaltung',
            value: '$68.500',
            note: 'Geplant und Störungen',
          },
          {
            label: 'Pro belegtem Zimmer',
            value: '$9,40',
            note: '4,6 % des Logisumsatzes',
          },
        ],
      },
      {
        kind: 'due',
        title: 'Halten Sie jedes Zimmer für die Anreisen am Wochenende bereit',
        question:
          'Welche Zimmer und Einrichtungen müssen vor dem Wochenende repariert werden, und was passiert, wenn sie nicht bereit sind?',
        source: 'Fleet · Zimmerstatus, Arbeitsaufträge und Roboterflotte',
        answer: '4 Mängel müssen vor Samstag behoben werden. Andernfalls sind 3 Hotels betroffen:',
        rows: [
          {
            site: 'Bayview Hotel',
            item: '12 Zimmer mit Klimaanlagenfehler',
            due: 'fri',
            impact: 'Die Zimmer können am Wochenende nicht verkauft werden',
          },
          {
            site: 'Harbour Point Suites',
            item: 'Wartung Lieferroboter',
            due: 'thu',
            impact: 'Der Zimmerservice läuft wieder über das Personal',
          },
          {
            site: 'Marina Resort',
            item: 'Reparatur Poolpumpe',
            due: 'fri',
            impact: 'Der Pool bleibt am Wochenende geschlossen',
          },
        ],
      },
    ],
    healthcareEducation: [
      {
        kind: 'due',
        title: 'Halten Sie kritische Bereiche bis ins Wochenende regelkonform',
        question:
          'Welche kritischen Prüfungen sind in unseren Kliniken und auf unseren Campus vor dem Wochenende fällig?',
        source: 'Fleet · Prüfplan und Arbeitsaufträge',
        answer:
          '4 kritische Prüfungen sind vor Samstag fällig. Werden sie versäumt, sind 3 Standorte betroffen:',
        rows: [
          {
            site: 'St. Mary’s Hospital',
            item: 'Prüfung OP-Lüftung',
            due: 'fri',
            impact: 'Zwei Operationssäle werden geschlossen',
          },
          {
            site: 'Westlake Campus',
            item: 'Wöchentlicher Test Brandmeldeanlage',
            due: 'thu',
            impact: 'Wohnheime fallen bei der Brandschutzprüfung durch',
          },
          {
            site: 'Riverside Clinic',
            item: 'Druckprüfung medizinische Gase',
            due: 'fri',
            impact: 'Ambulante Eingriffe werden verschoben',
          },
        ],
      },
      {
        kind: 'repair',
        title: 'Hören Sie auf, für Reparaturen zu zahlen, wo ein Austausch fällig ist',
        question:
          'Welche Anlagen in unseren Kliniken und auf unseren Campus kosten uns am meisten an Reparaturen?',
        source: 'Fleet · Arbeitsaufträge + Anlagenkosten, letzte 90 Tage',
        answer:
          'Drei Anlagen machen 59 % der Reparaturkosten in diesem Quartal aus. Der Dampfkessel im St. Mary’s sollte ersetzt werden:',
        rows: [
          {
            name: 'Dampfkessel SB-1',
            site: 'St. Mary’s Hospital',
            count: 6,
            cost: '$24,300',
            replace: true,
          },
          {
            name: 'Aufzug L3',
            site: 'Westlake Campus',
            count: 4,
            cost: '$7,600',
            replace: false,
          },
          {
            name: 'Kältemaschine CH-1',
            site: 'Riverside Clinic',
            count: 3,
            cost: '$6,900',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir den Dampfkessel im St. Mary’s reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie SB-1',
          repairs: '$48,900',
          quote: '$85,000',
          progress: 58,
          reason:
            'Der Kessel versorgt Sterilisation und Heizung. 6 Ausfälle in 90 Tagen, und jeder verzögert die OP-Pläne.',
        },
      },
    ],
    logistics: [
      {
        kind: 'due',
        title: 'Halten Sie jedes Ladetor bis ins Wochenende in Bewegung',
        question:
          'Welche Geräte sind vor dem Wochenende zur Wartung fällig, und welche Lager sind betroffen, wenn sie ausbleibt?',
        source: 'Fleet · Lagertechnik und Wartungsplan',
        answer: '5 Geräte sind vor Samstag fällig. Ohne Wartung sind 3 Standorte betroffen:',
        rows: [
          {
            site: 'Westport DC',
            item: '3 Überladebrücken',
            due: 'fri',
            impact: 'Drei Ladetore werden geschlossen',
          },
          {
            site: 'Eastgate Hub',
            item: 'Schnelllauftor, Tor 4',
            due: 'thu',
            impact: 'Das Kühllager verliert Temperatur',
          },
          {
            site: 'Northside Warehouse',
            item: 'Sprinkler-Durchflusstest',
            due: 'fri',
            impact: 'Der Prüfnachweis für den Versicherer ist unvollständig',
          },
        ],
      },
    ],
    hvacLifts: [
      {
        kind: 'repair',
        title: 'Hören Sie auf, für Reparaturen zu zahlen, wo ein Austausch fällig ist',
        question: 'Welche Aufzüge und Klimageräte kosten uns am meisten an Reparaturen?',
        source: 'Fleet · Aufzugs- und Klima-Arbeitsaufträge, letzte 90 Tage',
        answer:
          'Drei Anlagen machen 64 % der Reparaturkosten in diesem Quartal aus. Aufzug L2 in Tower B sollte modernisiert werden:',
        rows: [
          {
            name: 'Aufzug L2',
            site: 'Tower B',
            count: 8,
            cost: '$26,400',
            replace: true,
          },
          {
            name: 'Kältemaschine CH-2',
            site: 'Harbour Point',
            count: 4,
            cost: '$9,100',
            replace: false,
          },
          {
            name: 'Rolltreppe E-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$5,700',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir Aufzug L2 in Tower B reparieren oder modernisieren?',
          source: 'Fleet · Anlagenhistorie L2',
          repairs: '$52,800',
          quote: '$140,000',
          progress: 38,
          reason:
            '8 Ausfälle in 90 Tagen, Ersatzteile haben inzwischen lange Lieferzeiten. Jeder Ausfall lässt Besucher der Mieter in den unteren Etagen festsitzen.',
        },
      },
    ],
    dataCenters: [
      {
        kind: 'repair',
        title: 'Ersetzen Sie kritische Anlagen, bevor sie ausfallen',
        question: 'Welche Kühl- und Stromanlagen kosten uns am meisten an Reparaturen?',
        source: 'Fleet · Arbeitsaufträge kritischer Anlagen, letzte 90 Tage',
        answer:
          'Drei Anlagen machen 62 % der Reparaturkosten in diesem Quartal aus. Umluftkühlgerät 4 sollte ersetzt werden:',
        rows: [
          {
            name: 'Umluftkühlgerät 4',
            site: 'DC-1 Data Hall B',
            count: 6,
            cost: '$15,800',
            replace: true,
          },
          {
            name: 'USV-Modul U-2',
            site: 'DC-1 Data Hall A',
            count: 3,
            cost: '$7,400',
            replace: false,
          },
          {
            name: 'Generator G-3',
            site: 'DC-2',
            count: 2,
            cost: '$4,100',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir Umluftkühlgerät 4 in Data Hall B reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie CRAC-4',
          repairs: '$31,600',
          quote: '$48,000',
          progress: 66,
          reason:
            '6 Störungen in 90 Tagen. Jede lässt die Kühlung in Hall B bis zur Reparatur auf N statt N+1 laufen.',
        },
      },
    ],
    mep: [
      {
        kind: 'repair',
        title: 'Hören Sie auf, für Reparaturen zu zahlen, wo ein Austausch fällig ist',
        question:
          'Welche Anlagen der Technischen Gebäudeausrüstung kosten uns am meisten an Reparaturen?',
        source: 'Fleet · TGA-Arbeitsaufträge + Anlagenkosten, letzte 90 Tage',
        answer:
          'Drei Anlagen machen 56 % der TGA-Reparaturkosten in diesem Quartal aus. Die Druckerhöhungsanlage in Harbour Point sollte ersetzt werden:',
        rows: [
          {
            name: 'Druckerhöhungsanlage P-2',
            site: 'Harbour Point',
            count: 7,
            cost: '$13,200',
            replace: true,
          },
          {
            name: 'Hauptverteilung MSB-1',
            site: 'Tower B',
            count: 3,
            cost: '$6,800',
            replace: false,
          },
          {
            name: 'Warmwasserbereiter C-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$4,400',
            replace: false,
          },
        ],
        phone: {
          question:
            'Sollen wir die Druckerhöhungspumpen in Harbour Point reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie P-2',
          repairs: '$24,900',
          quote: '$38,000',
          progress: 66,
          reason:
            '7 Einsätze in 90 Tagen wegen derselben Dichtungs- und Steuerungsfehler. Die oberen Etagen verlieren jedes Mal den Wasserdruck.',
        },
      },
    ],
    offices: [
      {
        kind: 'kpi',
        title: 'Sehen Sie, was die Instandhaltung im Verhältnis zur Büromiete kostet',
        question:
          'Welchen Anteil an der Miete macht die Instandhaltung bei aktueller Belegung in jedem unserer Bürotürme aus?',
        source: 'Fleet · Vermietung, Mieten und Instandhaltung · 4 Bürotürme',
        answer:
          'Bei 91 % Belegung beansprucht die Instandhaltung 6,4 % der Miete in Ihren Bürotürmen. Am höchsten ist sie in Tower B mit 7,9 %.',
        stats: [
          {
            label: 'Belegung',
            value: '91 %',
            note: '38 von 42 Etagen vermietet',
          },
          {
            label: 'Monatsmiete',
            value: '$2,3M',
            note: 'Mieten und Nebenkosten',
          },
          {
            label: 'Instandhaltung',
            value: '$147.000',
            note: 'Geplant und Störungen',
          },
          {
            label: 'Anteil an der Miete',
            value: '6,4 %',
            note: 'Instandhaltung ÷ Miete',
          },
        ],
      },
      {
        kind: 'due',
        title: 'Halten Sie jeden Turm bis ins Wochenende am Laufen',
        question:
          'Welche Roboter und Systeme brauchen vor dem Wochenende eine Wartung, und welche Türme sind betroffen, wenn sie ausbleibt?',
        source: 'Fleet · Gebäudesysteme und Roboterflotte',
        answer: '4 Wartungen sind vor Samstag fällig. Ohne Wartung sind 3 Türme betroffen:',
        rows: [
          {
            site: 'Tower B',
            item: 'Sicherheitsroboter',
            due: 'thu',
            impact: 'Die Wochenend-Patrouille bleibt unbesetzt',
          },
          {
            site: 'Harbour Point',
            item: 'Steuerung der Lobby-Drehkreuze',
            due: 'fri',
            impact: 'Der Zutritt am Wochenende erfolgt wieder per Sichtkontrolle',
          },
          {
            site: 'Riverside Plaza',
            item: 'Filterwechsel Dach-Lüftungsgerät',
            due: 'fri',
            impact: 'Die Luftqualität fällt unter den Mietvertragsstandard',
          },
        ],
      },
    ],
    industrial: [
      {
        kind: 'repair',
        title: 'Hören Sie auf, für Reparaturen zu zahlen, wo ein Austausch fällig ist',
        question: 'Welche Produktionsanlagen kosten uns am meisten an Reparaturen?',
        source: 'Fleet · Werks-Arbeitsaufträge + Anlagenkosten, letzte 90 Tage',
        answer:
          'Drei Anlagen machen 65 % der Reparaturkosten in diesem Quartal aus. Druckluftkompressor AC-2 sollte ersetzt werden:',
        rows: [
          {
            name: 'Druckluftkompressor AC-2',
            site: 'Plant 1',
            count: 8,
            cost: '$17,300',
            replace: true,
          },
          {
            name: 'Brückenkran OC-1',
            site: 'Plant 2',
            count: 4,
            cost: '$8,800',
            replace: false,
          },
          {
            name: 'Kühlturm CT-1',
            site: 'Plant 1',
            count: 3,
            cost: '$5,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Sollen wir Druckluftkompressor AC-2 reparieren oder ersetzen?',
          source: 'Fleet · Anlagenhistorie AC-2',
          repairs: '$33,900',
          quote: '$52,000',
          progress: 65,
          reason:
            '8 Ausfälle in 90 Tagen, die Linie 3 jeweils etwa 5 Stunden stoppten. Ein Ersatz macht sich durch die verlorene Produktion bezahlt.',
        },
      },
      {
        kind: 'due',
        title: 'Halten Sie jede Linie bis in die Wochenendschicht am Laufen',
        question:
          'Welche Anlagen sind vor der Wochenendschicht zur Wartung fällig, und welche Linien stehen still, wenn sie ausbleibt?',
        source: 'Fleet · Produktionsanlagen und Wartungsplan',
        answer: '4 Wartungen sind vor Samstag fällig. Verzögern sie sich, sind 3 Linien betroffen:',
        rows: [
          {
            site: 'Plant 1',
            item: 'Prüfung Förderbandantrieb, Linie 3',
            due: 'thu',
            impact: 'Linie 3 steht in der Wochenendschicht still',
          },
          {
            site: 'Plant 2',
            item: 'Lastprüfung Brückenkran',
            due: 'fri',
            impact: 'Schwere Hebevorgänge werden ausgesetzt',
          },
          {
            site: 'Plant 1',
            item: 'Filterwechsel Staubabsaugung',
            due: 'fri',
            impact: 'Die Schneidzellen überschreiten die Luftgrenzwerte',
          },
        ],
      },
    ],
  },
}
