import type { McpContent } from '@/data/mcp-types'

export const mcp: McpContent = {
  labels: {
    eyebrow: 'Fleet MCP',
    description:
      'Fleet MCP relie vos sites à l’assistant IA que votre équipe utilise déjà. Posez une question en langage courant, Fleet répond avec des données en direct.',
    connected: 'Connecté à Fleet',
    repair: {
      nav: ['Coûts des équipements', 'Performance des sites', 'Maintenance du mois'],
      columns: ['Équipement', 'Site', 'Réparations', 'Dépenses', 'Verdict'],
      replace: 'Remplacer',
      repair: 'Réparer',
      phoneRepairs: 'Réparations, 12 derniers mois',
      phoneQuote: 'Devis de remplacement',
      progressNote: 'Les réparations atteignent {percent} % du coût de remplacement',
      recommendation: 'Recommandation : remplacer',
    },
    due: {
      columns: ['Site', 'À faire', 'Échéance', 'En cas de retard'],
      days: {
        thu: 'Avant jeu.',
        fri: 'Avant ven.',
        sat: 'Avant sam.',
      },
    },
  },
  pages: {
    overview: [
      {
        kind: 'kpi',
        title: 'Voyez ce que la maintenance coûte vraiment à chaque site',
        question:
          'Selon le taux d’occupation actuel, quelle part du chiffre d’affaires la maintenance planifiée représente-t-elle sur tout le portefeuille ?',
        source: 'Fleet · Location, chiffre d’affaires et maintenance planifiée · 14 sites',
        answer:
          'Sur 14 sites occupés à 89 %, la maintenance planifiée représente 6,1 % du chiffre d’affaires mensuel.',
        stats: [
          {
            label: 'Occupation',
            value: '89 %',
            note: '612 lots loués sur 688',
          },
          {
            label: 'CA mensuel',
            value: '$3,9M',
            note: 'Loyers et charges',
          },
          {
            label: 'Maintenance planifiée',
            value: '$238 000',
            note: 'Travaux planifiés, ce mois-ci',
          },
          {
            label: 'Part du CA',
            value: '6,1 %',
            note: 'Maintenance ÷ CA',
          },
        ],
      },
    ],
    webAndMobile: [
      {
        kind: 'repair',
        title: 'Des réponses sur le terrain, pas seulement au bureau',
        question:
          'Sur quels équipements mes techniciens sont-ils le plus intervenus ce trimestre ?',
        source: 'Fleet · Ordres de travail mobiles, 90 derniers jours',
        answer:
          'Trois équipements concentrent 58 % des interventions ce trimestre. Le surpresseur de Riverside est celui à remplacer :',
        rows: [
          {
            name: 'Surpresseur P-1',
            site: 'Riverside Residences',
            count: 7,
            cost: '$12,900',
            replace: true,
          },
          {
            name: 'Barrière de parking B-2',
            site: 'Northgate Mall',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: 'Opérateur de porte du hall D-4',
            site: 'Tower B',
            count: 4,
            cost: '$3,100',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer le surpresseur de Riverside ?',
          source: 'Fleet · Historique de l’équipement P-1',
          repairs: '$21,700',
          quote: '$34,000',
          progress: 64,
          reason:
            'Les techniciens ont noté 7 interventions en 90 jours pour la même fuite de joint. Le remplacer coûte moins qu’une année de réparations de plus.',
        },
      },
    ],
    integrations: [
      {
        kind: 'kpi',
        title: 'Une question sur tous les systèmes connectés',
        question:
          'Quelle part du chiffre d’affaires la maintenance a-t-elle représentée à Harbour Point le mois dernier, d’après nos données ERP et de location ?',
        source: 'Fleet · Factures ERP, système de location et ordres de travail · Harbour Point',
        answer:
          'En croisant vos factures ERP et vos données de location, la maintenance a représenté 7,0 % du chiffre d’affaires de Harbour Point le mois dernier.',
        stats: [
          {
            label: 'Occupation',
            value: '92 %',
            note: 'Depuis votre système de location',
          },
          {
            label: 'CA mensuel',
            value: '$412 000',
            note: 'Depuis votre ERP',
          },
          {
            label: 'Dépenses de maintenance',
            value: '$28 800',
            note: 'Factures rapprochées des ordres de travail',
          },
          {
            label: 'Part du CA',
            value: '7,0 %',
            note: 'Maintenance ÷ CA',
          },
        ],
      },
    ],
    runnerAi: [
      {
        kind: 'repair',
        title: 'Arrêtez de payer pour réparer ce qu’il faut remplacer',
        question: 'Quels équipements nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail + coûts des équipements, 90 derniers jours',
        answer:
          'Trois équipements représentent 61 % des dépenses de réparation ce trimestre. Le groupe froid de Harbour Point est celui à remplacer :',
        rows: [
          {
            name: 'Groupe froid CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: 'Escalator E-1',
            site: 'Northgate Mall',
            count: 4,
            cost: '$9,750',
            replace: false,
          },
          {
            name: 'Centrale de traitement d’air AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer le groupe froid de Harbour Point ?',
          source: 'Fleet · Historique de l’équipement CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            'À ce rythme, les réparations dépasseront le coût de remplacement dans environ 4 mois. 6 interventions en 90 jours, toujours la même panne de compresseur.',
        },
      },
    ],
    fleetMail: [
      {
        kind: 'due',
        title: 'Repérez les réponses de prestataires qui bloquent les travaux',
        question:
          'Quels devis de prestataires attendent encore une réponse, et quels travaux prennent du retard s’ils ne répondent pas d’ici le week-end ?',
        source: 'Fleet · Fils Fleet Mail et ordres de travail ouverts',
        answer:
          '3 devis sont sans réponse. Sans réponse avant samedi, 3 travaux prennent du retard :',
        rows: [
          {
            site: 'Tower B',
            item: 'Devis de réparation de l’étanchéité de toiture',
            due: 'thu',
            impact: 'La réparation manque la fenêtre de temps sec',
          },
          {
            site: 'Northgate Mall',
            item: 'Devis de main courante d’escalator',
            due: 'fri',
            impact: 'L’escalator reste fermé tout le week-end',
          },
          {
            site: 'Harbour Point',
            item: 'Devis de nettoyage de tour aéroréfrigérante',
            due: 'fri',
            impact: 'Le nettoyage anti-légionelles dépasse son échéance',
          },
        ],
      },
    ],
    workflowBuilder: [
      {
        kind: 'due',
        title: 'Repérez les validations avant qu’elles ne bloquent un workflow',
        question:
          'Quelles validations attendent dans nos workflows, et qu’est-ce qui s’arrête si personne ne valide avant le week-end ?',
        source: 'Fleet · Workflows en attente de validation',
        answer:
          '4 validations sont en attente. Sans validation avant samedi, 3 sites sont touchés :',
        rows: [
          {
            site: 'Harbour Point',
            item: 'Permis de feu pour la salle technique',
            due: 'thu',
            impact: 'La réparation des tuyauteries du groupe froid ne peut pas commencer',
          },
          {
            site: 'Northgate Mall',
            item: 'Accueil sécurité de 2 agents de nettoyage',
            due: 'fri',
            impact: 'Le grand nettoyage du week-end manque de personnel',
          },
          {
            site: 'Tower B',
            item: 'Bon de commande de pièces d’ascenseur',
            due: 'fri',
            impact: 'L’ascenseur L2 reste hors service',
          },
        ],
      },
    ],
    preventiveMaintenance: [
      {
        kind: 'due',
        title: 'Empêchez la maintenance planifiée de glisser au week-end',
        question:
          'Quelles tâches de maintenance planifiée sont encore ouvertes avant le week-end, et que se passe-t-il si elles prennent du retard ?',
        source: 'Fleet · Planning de maintenance, cette semaine',
        answer:
          '5 tâches de maintenance sont encore ouvertes avant samedi. En cas de retard, 3 sites sont touchés :',
        rows: [
          {
            site: 'Harbour Point',
            item: 'Entretien trimestriel du groupe froid',
            due: 'fri',
            impact: 'Une condition de garantie n’est pas respectée',
          },
          {
            site: 'Tower B',
            item: 'Test de l’éclairage de secours',
            due: 'thu',
            impact: 'Le registre de sécurité incendie présente un trou',
          },
          {
            site: 'Northgate Mall',
            item: 'Essai hebdomadaire de la pompe sprinkler',
            due: 'fri',
            impact: 'Le registre d’essais pour l’assureur est incomplet',
          },
        ],
      },
    ],
    reactiveMaintenance: [
      {
        kind: 'repair',
        title: 'Repérez les pannes répétées derrière vos interventions correctives',
        question: 'Quels équipements reviennent sans cesse en interventions correctives ?',
        source: 'Fleet · Ordres de travail correctifs, 90 derniers jours',
        answer:
          'Trois équipements ont généré 17 interventions correctives ce trimestre. Le ventilo-convecteur de Tower B est celui à remplacer :',
        rows: [
          {
            name: 'Ventilo-convecteur FCU-12',
            site: 'Tower B',
            count: 8,
            cost: '$7,900',
            replace: true,
          },
          {
            name: 'Rideau métallique RS-3',
            site: 'Westport DC',
            count: 5,
            cost: '$4,600',
            replace: false,
          },
          {
            name: 'Robinets de chasse d’eau',
            site: 'Northgate Mall',
            count: 4,
            cost: '$1,800',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer le FCU-12 de Tower B ?',
          source: 'Fleet · Historique de l’équipement FCU-12',
          repairs: '$11,400',
          quote: '$14,500',
          progress: 79,
          reason:
            '8 interventions correctives en 90 jours pour la même panne de moteur. Deux réparations de plus dépasseraient le prix d’un appareil neuf.',
        },
      },
    ],
    analyticsReporting: [
      {
        kind: 'kpi',
        title: 'Analysez le coût par site en une question',
        question:
          'Combien la maintenance corrective a-t-elle coûté par mètre carré sur chaque site ce trimestre ?',
        source: 'Fleet · Ordres de travail, factures et surfaces · 14 sites',
        answer:
          'La maintenance corrective a coûté en moyenne $4,20 par mètre carré ce trimestre, 12 % de moins qu’au trimestre précédent.',
        stats: [
          {
            label: 'Interventions correctives',
            value: '1 284',
            note: 'Sur 14 sites',
          },
          {
            label: 'Dépenses correctives',
            value: '$486 000',
            note: 'Factures rapprochées des interventions',
          },
          {
            label: 'Surface',
            value: '115 700 m²',
            note: 'Surface locative',
          },
          {
            label: 'Coût au m²',
            value: '$4,20',
            note: '12 % de moins qu’au trimestre précédent',
          },
        ],
      },
    ],
    assetManagement: [
      {
        kind: 'repair',
        title: 'Sachez quand garder un équipement coûte plus cher que le remplacer',
        question: 'Quels équipements nous coûtent le plus en réparations ?',
        source: 'Fleet · Registre des équipements + coûts de réparation, 12 derniers mois',
        answer:
          'Trois équipements représentent 54 % des dépenses de réparation cette année. La chaudière de Tower B est celle à remplacer :',
        rows: [
          {
            name: 'Chaudière B-1',
            site: 'Tower B',
            count: 9,
            cost: '$22,600',
            replace: true,
          },
          {
            name: 'Ascenseur L2',
            site: 'Harbour Point',
            count: 5,
            cost: '$11,300',
            replace: false,
          },
          {
            name: 'Groupe électrogène G-1',
            site: 'Westport DC',
            count: 3,
            cost: '$5,400',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer la chaudière de Tower B ?',
          source: 'Fleet · Historique de l’équipement B-1',
          repairs: '$22,600',
          quote: '$41,000',
          progress: 55,
          reason:
            'La chaudière a 19 ans et est tombée en panne 9 fois cette année. Les réparations dépasseront le coût de remplacement d’ici 8 mois.',
        },
      },
    ],
    documentManagement: [
      {
        kind: 'due',
        title: 'Ne manquez plus aucun renouvellement de certificat',
        question:
          'Quels certificats et permis expirent avant le week-end, et que se passe-t-il s’ils ne sont pas renouvelés ?',
        source: 'Fleet · Registre des documents et dates d’expiration',
        answer:
          '3 documents expirent avant samedi. S’ils ne sont pas renouvelés, 3 sites sont touchés :',
        rows: [
          {
            site: 'Tower B',
            item: 'Certificat d’inspection d’ascenseur',
            due: 'fri',
            impact: 'L’ascenseur L2 doit être mis hors service',
          },
          {
            site: 'Northgate Mall',
            item: 'Certificat d’entretien de l’alarme incendie',
            due: 'thu',
            impact: 'La couverture d’assurance est menacée',
          },
          {
            site: 'Harbour Point',
            item: 'Inspection d’équipement sous pression',
            due: 'fri',
            impact: 'La chaufferie ne peut pas fonctionner légalement',
          },
        ],
      },
    ],
    auditTracking: [
      {
        kind: 'kpi',
        title: 'Répondez à un auditeur en une question',
        question:
          'Combien d’inspections réglementaires avons-nous réalisées à temps le trimestre dernier, et où sont les manques ?',
        source: 'Fleet · Journal d’audit, inspections et validations · 14 sites',
        answer:
          '97,8 % des inspections réglementaires ont été validées à temps le trimestre dernier. 9 étaient en retard, toutes sur deux sites.',
        stats: [
          {
            label: 'Inspections prévues',
            value: '412',
            note: 'Sur 14 sites',
          },
          {
            label: 'Validées à temps',
            value: '403',
            note: 'Avec photos et validation',
          },
          {
            label: 'En retard',
            value: '9',
            note: 'Tower B et Westport DC',
          },
          {
            label: 'Taux de ponctualité',
            value: '97,8 %',
            note: 'Inspections validées à temps',
          },
        ],
      },
    ],
    cafm: [
      {
        kind: 'repair',
        title: 'Arrêtez de payer pour réparer ce qu’il faut remplacer',
        question: 'Quels systèmes du bâtiment nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail GMAO + coûts des équipements, 90 derniers jours',
        answer:
          'Trois équipements représentent 57 % des dépenses de réparation ce trimestre. Le groupe froid de Harbour Point est celui à remplacer :',
        rows: [
          {
            name: 'Groupe froid CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: 'Ascenseur L2',
            site: 'Tower B',
            count: 4,
            cost: '$8,900',
            replace: false,
          },
          {
            name: 'Centrale de traitement d’air AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer le groupe froid de Harbour Point ?',
          source: 'Fleet · Historique de l’équipement CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            'À ce rythme, les réparations dépasseront le coût de remplacement dans environ 4 mois. 6 interventions en 90 jours, toujours la même panne de compresseur.',
        },
      },
      {
        kind: 'due',
        title: 'Gardez chaque bâtiment conforme jusqu’au week-end',
        question:
          'Quels contrôles réglementaires sont dus avant le week-end, et que se passe-t-il s’ils sont manqués ?',
        source: 'Fleet · Planning de conformité, cette semaine',
        answer:
          '4 contrôles réglementaires sont dus avant samedi. S’ils sont manqués, 3 sites sont touchés :',
        rows: [
          {
            site: 'Tower B',
            item: 'Inspection des portes coupe-feu, étages 4 à 8',
            due: 'fri',
            impact: 'L’évaluation des risques incendie signale une non-conformité',
          },
          {
            site: 'Harbour Point',
            item: 'Contrôle des températures d’eau (légionelles)',
            due: 'thu',
            impact: 'Le registre sanitaire de l’eau présente un trou',
          },
          {
            site: 'Northgate Mall',
            item: 'Contrôle de sécurité gaz, aire de restauration',
            due: 'fri',
            impact: 'Les cuisines de l’aire de restauration ne peuvent pas ouvrir',
          },
        ],
      },
    ],
    pms: [
      {
        kind: 'kpi',
        title: 'Pilotez les dépenses en part des loyers',
        question:
          'Selon le taux d’occupation actuel, quelle part des loyers la maintenance représente-t-elle dans nos résidences ?',
        source: 'Fleet · Baux, état locatif et maintenance · 6 résidences',
        answer:
          'Avec 94 % d’occupation, la maintenance représente 8,2 % des loyers de vos 6 résidences ce mois-ci.',
        stats: [
          {
            label: 'Occupation',
            value: '94 %',
            note: '451 lots loués sur 480',
          },
          {
            label: 'Loyers mensuels',
            value: '$1,08M',
            note: 'État locatif, ce mois-ci',
          },
          {
            label: 'Maintenance',
            value: '$88 600',
            note: 'Planifiée et corrective',
          },
          {
            label: 'Part des loyers',
            value: '8,2 %',
            note: 'Maintenance ÷ loyers',
          },
        ],
      },
    ],
    workOrders: [
      {
        kind: 'due',
        title: 'Voyez quels ordres de travail vont dépasser leur SLA',
        question: 'Quels ordres de travail ouverts vont dépasser leur SLA avant le week-end ?',
        source: 'Fleet · Ordres de travail ouverts et compteurs SLA',
        answer:
          '3 ordres de travail dépasseront leur SLA avant samedi si personne ne les prend en charge aujourd’hui :',
        rows: [
          {
            site: 'Tower B',
            item: 'Porte coupe-feu qui ne se ferme pas, niveau 6',
            due: 'thu',
            impact: 'SLA urgent dépassé, le risque incendie persiste',
          },
          {
            site: 'Harbour Point',
            item: 'Alarme basse pression du groupe froid',
            due: 'fri',
            impact: 'SLA prioritaire dépassé',
          },
          {
            site: 'Northgate Mall',
            item: 'Faible pression d’eau dans les sanitaires',
            due: 'fri',
            impact: 'Les plaintes des locataires continuent d’augmenter',
          },
        ],
      },
    ],
    fieldService: [
      {
        kind: 'due',
        title: 'Planifiez les interventions de la semaine selon les échéances',
        question:
          'Quelles interventions terrain sont dues avant le week-end, et quels sites sont touchés si les techniciens ne peuvent pas y aller ?',
        source: 'Fleet · Plannings des techniciens et interventions ouvertes',
        answer:
          '6 interventions terrain sont dues avant samedi. Si elles sont manquées, 3 sites sont touchés :',
        rows: [
          {
            site: 'Westport DC',
            item: 'Entretien hydraulique de niveleur de quai',
            due: 'thu',
            impact: 'Deux quais de chargement ferment',
          },
          {
            site: 'Northgate Mall',
            item: 'Inspection de sécurité d’escalator',
            due: 'fri',
            impact: 'L’escalator E-1 doit être arrêté',
          },
          {
            site: 'Bayview Hotel',
            item: 'Nettoyage de l’extraction de cuisine',
            due: 'fri',
            impact: 'La cuisine échoue au contrôle de sécurité incendie',
          },
        ],
      },
    ],
    tenants: [
      {
        kind: 'kpi',
        title: 'Voyez l’effet des demandes locataires sur vos revenus',
        question:
          'Combien de demandes locataires avons-nous traitées dans les délais le mois dernier, et quelle part des charges ont-elles coûté ?',
        source: 'Fleet · Demandes locataires, charges et ordres de travail · 6 sites',
        answer:
          '92 % des demandes locataires ont été traitées dans les délais le mois dernier, pour 3,4 % des charges perçues.',
        stats: [
          {
            label: 'Demandes locataires',
            value: '846',
            note: 'Sur 6 sites',
          },
          {
            label: 'Traitées dans les délais',
            value: '778',
            note: 'Dans les délais de réponse convenus',
          },
          {
            label: 'Coût des demandes',
            value: '$41 300',
            note: 'Main-d’œuvre et pièces',
          },
          {
            label: 'Part des charges',
            value: '3,4 %',
            note: 'Coût ÷ charges perçues',
          },
        ],
      },
    ],
    facilityManagement: [
      {
        kind: 'repair',
        title: 'Arrêtez de payer pour réparer ce qu’il faut remplacer',
        question: 'Quels équipements de nos sites clients nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail + coûts des équipements, 90 derniers jours',
        answer:
          'Trois équipements représentent 60 % des dépenses de réparation de vos contrats ce trimestre. Le groupe froid de Tower B est celui à remplacer :',
        rows: [
          {
            name: 'Groupe froid CH-1',
            site: 'Tower B',
            count: 7,
            cost: '$19,800',
            replace: true,
          },
          {
            name: 'Ascenseur L1',
            site: 'Harbour Point',
            count: 4,
            cost: '$8,400',
            replace: false,
          },
          {
            name: 'Pompe incendie FP-2',
            site: 'Westport DC',
            count: 3,
            cost: '$4,900',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il recommander au client de remplacer le groupe froid de Tower B ?',
          source: 'Fleet · Historique de l’équipement CH-1',
          repairs: '$38,200',
          quote: '$64,000',
          progress: 60,
          reason:
            'Les réparations dépasseront le coût de remplacement dans environ 5 mois. Recommander le remplacement protège votre SLA sur ce contrat.',
        },
      },
      {
        kind: 'due',
        title: 'Gardez chaque contrat sur les rails jusqu’au week-end',
        question:
          'Quelles prestations contractuelles sont dues avant le week-end, et quels clients sont touchés en cas de retard ?',
        source: 'Fleet · Plannings contractuels et SLA',
        answer: '5 prestations sont dues avant samedi. En cas de retard, 3 clients sont touchés :',
        rows: [
          {
            site: 'Tower B',
            item: 'Essai de charge mensuel du groupe électrogène',
            due: 'fri',
            impact: 'KPI contractuel manqué ce mois-ci',
          },
          {
            site: 'Harbour Point',
            item: 'Entretien trimestriel d’ascenseur',
            due: 'thu',
            impact: 'Le rapport client affiche une tâche en retard',
          },
          {
            site: 'Westport DC',
            item: 'Essai hebdomadaire de l’alarme incendie',
            due: 'fri',
            impact: 'Le registre d’essais pour l’assureur est incomplet',
          },
        ],
      },
    ],
    retail: [
      {
        kind: 'due',
        title: 'Préparez chaque centre commercial à l’affluence du week-end',
        question:
          'Quelles tâches doivent être faites avant le week-end, et quels centres sont touchés en cas de retard ?',
        source: 'Fleet · Planning de maintenance des centres et flotte de robots',
        answer: '4 tâches sont dues avant samedi. En cas de retard, 3 centres sont touchés :',
        rows: [
          {
            site: 'Northgate Mall',
            item: 'Entretien de 2 robots autolaveurs',
            due: 'fri',
            impact: 'Le nettoyage des sols de nuit s’arrête',
          },
          {
            site: 'Eastfield Centre',
            item: 'Contrôle de sécurité de l’escalator E-3',
            due: 'thu',
            impact: 'L’escalator principal ferme samedi',
          },
          {
            site: 'Harbour Walk',
            item: 'Nettoyage du bac à graisse de l’aire de restauration',
            due: 'fri',
            impact: 'Les cuisines de l’aire de restauration ne peuvent pas ouvrir',
          },
        ],
      },
      {
        kind: 'repair',
        title: 'Arrêtez de payer pour réparer ce qu’il faut remplacer',
        question:
          'Quels équipements de nos centres commerciaux nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail + coûts des équipements, 90 derniers jours',
        answer:
          'Trois équipements représentent 63 % des dépenses de réparation ce trimestre. L’escalator E-1 de Northgate est celui à remplacer :',
        rows: [
          {
            name: 'Escalator E-1',
            site: 'Northgate Mall',
            count: 7,
            cost: '$21,600',
            replace: true,
          },
          {
            name: 'Barrière de parking B-2',
            site: 'Eastfield Centre',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: 'CTA de l’aire de restauration AHU-2',
            site: 'Harbour Walk',
            count: 3,
            cost: '$5,800',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer l’escalator E-1 de Northgate ?',
          source: 'Fleet · Historique de l’équipement E-1',
          repairs: '$41,500',
          quote: '$96,000',
          progress: 43,
          reason:
            'E-1 a fermé 7 fois ce trimestre le week-end, vos jours les plus fréquentés. Chaque fermeture éloigne les clients de l’étage.',
        },
      },
    ],
    hospitality: [
      {
        kind: 'kpi',
        title: 'Voyez ce que coûte la maintenance par chambre occupée',
        question:
          'Selon l’occupation de ce mois, combien la maintenance nous coûte-t-elle par chambre occupée au Bayview Hotel ?',
        source: 'Fleet · Occupation, chiffre d’affaires et maintenance · Bayview Hotel',
        answer:
          'À 81 % d’occupation, la maintenance coûte $9,40 par nuitée occupée, soit 4,6 % du chiffre d’affaires hébergement.',
        stats: [
          {
            label: 'Occupation',
            value: '81 %',
            note: '7 290 nuitées vendues',
          },
          {
            label: 'CA hébergement',
            value: '$1,49M',
            note: 'Ce mois-ci',
          },
          {
            label: 'Maintenance',
            value: '$68 500',
            note: 'Planifiée et corrective',
          },
          {
            label: 'Par chambre occupée',
            value: '$9,40',
            note: '4,6 % du CA hébergement',
          },
        ],
      },
      {
        kind: 'due',
        title: 'Gardez chaque chambre prête pour les arrivées du week-end',
        question:
          'Quelles chambres et installations doivent être réparées avant le week-end, et que se passe-t-il si elles ne sont pas prêtes ?',
        source: 'Fleet · Statut des chambres, ordres de travail et flotte de robots',
        answer: '4 problèmes doivent être réglés avant samedi. Sinon, 3 hôtels sont touchés :',
        rows: [
          {
            site: 'Bayview Hotel',
            item: '12 chambres avec une panne de climatisation',
            due: 'fri',
            impact: 'Les chambres ne peuvent pas être vendues pour le week-end',
          },
          {
            site: 'Harbour Point Suites',
            item: 'Entretien du robot de livraison',
            due: 'thu',
            impact: 'Le service en chambre revient au personnel',
          },
          {
            site: 'Marina Resort',
            item: 'Réparation de la pompe de piscine',
            due: 'fri',
            impact: 'La piscine ferme pour le week-end',
          },
        ],
      },
    ],
    healthcareEducation: [
      {
        kind: 'due',
        title: 'Gardez les espaces critiques conformes jusqu’au week-end',
        question:
          'Quels contrôles critiques sont dus avant le week-end dans nos hôpitaux et campus ?',
        source: 'Fleet · Planning de conformité et ordres de travail',
        answer:
          '4 contrôles critiques sont dus avant samedi. S’ils sont manqués, 3 sites sont touchés :',
        rows: [
          {
            site: 'St. Mary’s Hospital',
            item: 'Contrôle de la ventilation des blocs opératoires',
            due: 'fri',
            impact: 'Deux blocs opératoires ferment',
          },
          {
            site: 'Westlake Campus',
            item: 'Essai hebdomadaire de l’alarme incendie',
            due: 'thu',
            impact: 'Les résidences étudiantes échouent au contrôle incendie',
          },
          {
            site: 'Riverside Clinic',
            item: 'Contrôle de pression des gaz médicaux',
            due: 'fri',
            impact: 'Les actes ambulatoires sont reportés',
          },
        ],
      },
      {
        kind: 'repair',
        title: 'Arrêtez de payer pour réparer ce qu’il faut remplacer',
        question:
          'Quels équipements de nos hôpitaux et campus nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail + coûts des équipements, 90 derniers jours',
        answer:
          'Trois équipements représentent 59 % des dépenses de réparation ce trimestre. La chaudière vapeur de St. Mary’s est celle à remplacer :',
        rows: [
          {
            name: 'Chaudière vapeur SB-1',
            site: 'St. Mary’s Hospital',
            count: 6,
            cost: '$24,300',
            replace: true,
          },
          {
            name: 'Ascenseur L3',
            site: 'Westlake Campus',
            count: 4,
            cost: '$7,600',
            replace: false,
          },
          {
            name: 'Groupe froid CH-1',
            site: 'Riverside Clinic',
            count: 3,
            cost: '$6,900',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer la chaudière vapeur de St. Mary’s ?',
          source: 'Fleet · Historique de l’équipement SB-1',
          repairs: '$48,900',
          quote: '$85,000',
          progress: 58,
          reason:
            'La chaudière alimente la stérilisation et le chauffage. 6 pannes en 90 jours, et chacune retarde les programmes opératoires.',
        },
      },
    ],
    logistics: [
      {
        kind: 'due',
        title: 'Gardez chaque quai en activité jusqu’au week-end',
        question:
          'Quels équipements doivent être entretenus avant le week-end, et quels entrepôts sont touchés s’ils ne le sont pas ?',
        source: 'Fleet · Équipements d’entrepôt et planning d’entretien',
        answer: '5 équipements doivent être entretenus avant samedi. Sinon, 3 sites sont touchés :',
        rows: [
          {
            site: 'Westport DC',
            item: '3 niveleurs de quai',
            due: 'fri',
            impact: 'Trois quais de chargement ferment',
          },
          {
            site: 'Eastgate Hub',
            item: 'Porte rapide, quai 4',
            due: 'thu',
            impact: 'La chambre froide perd sa température',
          },
          {
            site: 'Northside Warehouse',
            item: 'Essai de débit sprinkler',
            due: 'fri',
            impact: 'Le registre d’essais pour l’assureur est incomplet',
          },
        ],
      },
    ],
    hvacLifts: [
      {
        kind: 'repair',
        title: 'Arrêtez de payer pour réparer ce qu’il faut remplacer',
        question: 'Quels ascenseurs et équipements CVC nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail ascenseurs et CVC, 90 derniers jours',
        answer:
          'Trois équipements représentent 64 % des dépenses de réparation ce trimestre. L’ascenseur L2 de Tower B est celui à moderniser :',
        rows: [
          {
            name: 'Ascenseur L2',
            site: 'Tower B',
            count: 8,
            cost: '$26,400',
            replace: true,
          },
          {
            name: 'Groupe froid CH-2',
            site: 'Harbour Point',
            count: 4,
            cost: '$9,100',
            replace: false,
          },
          {
            name: 'Escalator E-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$5,700',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou moderniser l’ascenseur L2 de Tower B ?',
          source: 'Fleet · Historique de l’équipement L2',
          repairs: '$52,800',
          quote: '$140,000',
          progress: 38,
          reason:
            '8 pannes en 90 jours, et les pièces ont désormais de longs délais. Chaque arrêt bloque les visiteurs des locataires aux étages inférieurs.',
        },
      },
    ],
    dataCenters: [
      {
        kind: 'repair',
        title: 'Remplacez les équipements critiques avant qu’ils ne lâchent',
        question:
          'Quels équipements de refroidissement et d’alimentation nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail des équipements critiques, 90 derniers jours',
        answer:
          'Trois équipements représentent 62 % des dépenses de réparation ce trimestre. L’armoire de climatisation 4 est celle à remplacer :',
        rows: [
          {
            name: 'Armoire de climatisation 4',
            site: 'DC-1 Data Hall B',
            count: 6,
            cost: '$15,800',
            replace: true,
          },
          {
            name: 'Module d’onduleur U-2',
            site: 'DC-1 Data Hall A',
            count: 3,
            cost: '$7,400',
            replace: false,
          },
          {
            name: 'Groupe électrogène G-3',
            site: 'DC-2',
            count: 2,
            cost: '$4,100',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer l’armoire de climatisation 4 de la Data Hall B ?',
          source: 'Fleet · Historique de l’équipement CRAC-4',
          repairs: '$31,600',
          quote: '$48,000',
          progress: 66,
          reason:
            '6 pannes en 90 jours. Chacune fait passer le refroidissement de la Hall B de N+1 à N jusqu’à la réparation.',
        },
      },
    ],
    mep: [
      {
        kind: 'repair',
        title: 'Arrêtez de payer pour réparer ce qu’il faut remplacer',
        question:
          'Quels équipements techniques (CVC, électricité, plomberie) nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail techniques + coûts des équipements, 90 derniers jours',
        answer:
          'Trois équipements représentent 56 % des dépenses de réparation techniques ce trimestre. Le surpresseur de Harbour Point est celui à remplacer :',
        rows: [
          {
            name: 'Surpresseur P-2',
            site: 'Harbour Point',
            count: 7,
            cost: '$13,200',
            replace: true,
          },
          {
            name: 'Tableau général basse tension MSB-1',
            site: 'Tower B',
            count: 3,
            cost: '$6,800',
            replace: false,
          },
          {
            name: 'Ballon d’eau chaude C-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$4,400',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer le surpresseur de Harbour Point ?',
          source: 'Fleet · Historique de l’équipement P-2',
          repairs: '$24,900',
          quote: '$38,000',
          progress: 66,
          reason:
            '7 interventions en 90 jours pour les mêmes pannes de joint et de régulation. Les étages supérieurs perdent la pression d’eau à chaque fois.',
        },
      },
    ],
    offices: [
      {
        kind: 'kpi',
        title: 'Voyez ce que coûte la maintenance par rapport aux loyers de bureaux',
        question:
          'Selon le taux d’occupation actuel, quelle part des loyers la maintenance représente-t-elle dans chacune de nos tours de bureaux ?',
        source: 'Fleet · Location, loyers et maintenance · 4 tours de bureaux',
        answer:
          'Avec 91 % d’occupation, la maintenance représente 6,4 % des loyers de vos tours. Tower B est la plus élevée, à 7,9 %.',
        stats: [
          {
            label: 'Occupation',
            value: '91 %',
            note: '38 étages loués sur 42',
          },
          {
            label: 'Loyers mensuels',
            value: '$2,3M',
            note: 'Loyers et charges',
          },
          {
            label: 'Maintenance',
            value: '$147 000',
            note: 'Planifiée et corrective',
          },
          {
            label: 'Part des loyers',
            value: '6,4 %',
            note: 'Maintenance ÷ loyers',
          },
        ],
      },
      {
        kind: 'due',
        title: 'Gardez chaque tour opérationnelle jusqu’au week-end',
        question:
          'Quels robots et systèmes doivent être entretenus avant le week-end, et quelles tours sont touchées s’ils ne le sont pas ?',
        source: 'Fleet · Systèmes du bâtiment et flotte de robots',
        answer: '4 éléments doivent être entretenus avant samedi. Sinon, 3 tours sont touchées :',
        rows: [
          {
            site: 'Tower B',
            item: 'Robot de sécurité',
            due: 'thu',
            impact: 'La ronde du week-end n’est plus couverte',
          },
          {
            site: 'Harbour Point',
            item: 'Contrôleur des tourniquets du hall',
            due: 'fri',
            impact: 'L’accès du week-end revient aux contrôles manuels',
          },
          {
            site: 'Riverside Plaza',
            item: 'Changement de filtres de la CTA en toiture',
            due: 'fri',
            impact: 'La qualité de l’air passe sous le niveau prévu au bail',
          },
        ],
      },
    ],
    industrial: [
      {
        kind: 'repair',
        title: 'Arrêtez de payer pour réparer ce qu’il faut remplacer',
        question: 'Quels équipements de production nous coûtent le plus en réparations ?',
        source: 'Fleet · Ordres de travail usine + coûts des équipements, 90 derniers jours',
        answer:
          'Trois équipements représentent 65 % des dépenses de réparation ce trimestre. Le compresseur d’air AC-2 est celui à remplacer :',
        rows: [
          {
            name: 'Compresseur d’air AC-2',
            site: 'Plant 1',
            count: 8,
            cost: '$17,300',
            replace: true,
          },
          {
            name: 'Pont roulant OC-1',
            site: 'Plant 2',
            count: 4,
            cost: '$8,800',
            replace: false,
          },
          {
            name: 'Tour de refroidissement CT-1',
            site: 'Plant 1',
            count: 3,
            cost: '$5,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Faut-il réparer ou remplacer le compresseur d’air AC-2 ?',
          source: 'Fleet · Historique de l’équipement AC-2',
          repairs: '$33,900',
          quote: '$52,000',
          progress: 65,
          reason:
            '8 pannes en 90 jours, chacune arrêtant la ligne 3 environ 5 heures. Le remplacement se rembourse par la production sauvée.',
        },
      },
      {
        kind: 'due',
        title: 'Gardez chaque ligne en marche jusqu’à l’équipe du week-end',
        question:
          'Quels équipements doivent être entretenus avant l’équipe du week-end, et quelles lignes s’arrêtent sinon ?',
        source: 'Fleet · Équipements de production et planning d’entretien',
        answer: '4 entretiens sont dus avant samedi. En cas de retard, 3 lignes sont touchées :',
        rows: [
          {
            site: 'Plant 1',
            item: 'Inspection de l’entraînement du convoyeur, ligne 3',
            due: 'thu',
            impact: 'La ligne 3 s’arrête pour l’équipe du week-end',
          },
          {
            site: 'Plant 2',
            item: 'Essai de charge du pont roulant',
            due: 'fri',
            impact: 'Les levages lourds sont suspendus',
          },
          {
            site: 'Plant 1',
            item: 'Changement de filtres du dépoussiérage',
            due: 'fri',
            impact: 'Les cellules de découpe dépassent les limites de qualité de l’air',
          },
        ],
      },
    ],
  },
}
