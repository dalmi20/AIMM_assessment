import type { Language } from '@/lib/i18n';

type GlossaryEntry = { term: string; definition: string };

// Keyed by the French dimension names of questionnaire.json (the reference data)
const GLOSSARY_FR: Record<string, GlossaryEntry[]> = {
  'Contrat de partenariat': [
    { term: 'SLA', definition: 'Service Level Agreement — engagement contractuel sur les niveaux de service (délais, qualité, disponibilité).' },
    { term: 'Accord-cadre', definition: 'Document formalisant les règles générales de la collaboration entre les deux entreprises.' },
    { term: 'RACI', definition: 'Matrice indiquant qui est Responsable, Approbateur, Consulté et Informé pour chaque tâche.' },
  ],
  'Culture et valeurs Organisationnels': [
    { term: 'Culture d\'entreprise', definition: 'Ensemble des valeurs, croyances et pratiques qui caractérisent le fonctionnement d\'une organisation.' },
    { term: 'Valeurs partagées', definition: 'Principes communs acceptés et appliqués par les deux partenaires pour guider leurs interactions.' },
  ],
  'Marché/technologie': [
    { term: 'Veille technologique', definition: 'Processus de surveillance des innovations et tendances du marché susceptibles d\'impacter la collaboration.' },
    { term: 'Co-décision', definition: 'Prise de décision stratégique conjointe entre les deux partenaires sur les orientations marché ou techniques.' },
  ],
  'Coûts / Finances': [
    { term: 'Coûts partagés', definition: 'Dépenses liées à la collaboration dont la charge est répartie entre les deux entreprises selon des règles définies.' },
    { term: 'Budget collaboratif', definition: 'Enveloppe financière dédiée aux projets communs, connue et validée par les deux parties.' },
  ],
  'Rôles et responsabilités': [
    { term: 'RACI', definition: 'Matrice indiquant qui est Responsable, Approbateur, Consulté et Informé pour chaque tâche.' },
    { term: 'Zone grise', definition: 'Périmètre d\'action non clairement attribué, source potentielle de conflits ou de redondances.' },
  ],
  'Compétences': [
    { term: 'Cartographie des compétences', definition: 'Inventaire structuré des savoir-faire disponibles au sein de chaque équipe.' },
    { term: 'Formation croisée', definition: 'Formation organisée conjointement entre les deux entreprises pour renforcer la compréhension mutuelle.' },
  ],
  'Engagement': [
    { term: 'Taux de participation', definition: 'Proportion des acteurs présents et actifs lors des réunions ou ateliers collaboratifs.' },
    { term: 'Turnover', definition: 'Taux de renouvellement des membres de l\'équipe dédiée à la collaboration.' },
  ],
  'Définition des processus métiers': [
    { term: 'Référentiel processus', definition: 'Document partagé décrivant l\'ensemble des étapes, responsables et flux d\'information du processus collaboratif.' },
    { term: 'Point de coordination', definition: 'Étape du processus nécessitant une interaction directe entre les deux entreprises.' },
    { term: 'Entrées/Sorties', definition: 'Informations ou livrables requis en entrée d\'une étape et produits en sortie.' },
  ],
  'Exécution des processus métiers': [
    { term: 'Désynchronisation', definition: 'Décalage entre les activités prévues et réalisées par les deux partenaires, générant des retards.' },
    { term: 'Itération', definition: 'Aller-retour nécessaire entre les parties pour finaliser une tâche ou valider une information.' },
  ],
  'Pilotage des processus métiers': [
    { term: 'KPI', definition: 'Key Performance Indicator — indicateur clé mesurant l\'atteinte d\'un objectif de performance.' },
    { term: 'Tableau de bord', definition: 'Outil visuel regroupant les KPI pour suivre la performance de la collaboration en temps réel.' },
    { term: 'Revue de performance', definition: 'Réunion périodique d\'analyse des indicateurs et de prise de décision corrective.' },
  ],
  'Transparence des processus métiers': [
    { term: 'Traçabilité', definition: 'Capacité à retrouver l\'historique complet d\'une action, décision ou événement dans le processus.' },
    { term: 'Visibilité partagée', definition: 'Accès des deux partenaires aux mêmes informations sur l\'avancement des activités communes.' },
  ],
  'Gestion des incidents et risques': [
    { term: 'Incident', definition: 'Événement non planifié perturbant le déroulement normal du processus collaboratif.' },
    { term: 'Risque', definition: 'Probabilité qu\'un événement négatif se produise et impacte la collaboration.' },
    { term: 'Plan de continuité', definition: 'Procédure garantissant la poursuite des opérations en cas de défaillance majeure.' },
  ],
  'Donnée de processus': [
    { term: 'Donnée de processus', definition: 'Données échangées lors du fonctionnement du processus collaboratif : ordre de fabrication (OF), planning de production, rapport d\'avancement, fiche de non-conformité, PV de contrôle FAT, etc.' },
    { term: 'EDI', definition: 'Échange de Données Informatisé — transfert automatique et structuré de données entre systèmes.' },
    { term: 'API', definition: 'Interface permettant à deux systèmes informatiques d\'échanger des données de manière automatisée.' },
    { term: 'Données opérationnelles', definition: 'Données générées quotidiennement par l\'exécution des processus (avancement des OF, temps passés, résultats des contrôles).' },
  ],
  'Données de produits': [
    { term: 'Donnée de produit', definition: 'Informations décrivant un produit tout au long de son cycle de vie : plans, spécifications techniques, nomenclatures, fiches produit, configurations, historique de modifications, etc.' },
    { term: 'Référentiel produit', definition: 'Base de données centralisée contenant toutes les informations techniques et commerciales des produits.' },
    { term: 'Données techniques', definition: 'Informations relatives aux caractéristiques, spécifications et configurations des produits.' },
  ],
  'Ingénierie des connaissances': [
    { term: 'Capitalisation', definition: 'Processus de formalisation et de stockage des connaissances pour les rendre réutilisables.' },
    { term: 'Base de connaissances', definition: 'Système structuré regroupant les savoirs, procédures et bonnes pratiques de la collaboration.' },
  ],
  'Gestion des connaissances': [
    { term: 'REX', definition: 'Retour d\'Expérience — analyse structurée d\'un événement passé pour en tirer des enseignements.' },
    { term: 'Transfer de connaissances', definition: 'Transmission formelle des savoirs et savoir-faire entre acteurs de la collaboration.' },
  ],
};

const DEFINITIONS_FR: Record<string, string> = {
  'Contrat de partenariat': "Les accords formels et engagements contractuels entre les deux entreprises, définissant les responsabilités de chacune et les niveaux de service attendus (SLA).",
  'Culture et valeurs Organisationnels': "L'alignement des valeurs, la confiance mutuelle et la compatibilité culturelle entre les équipes des deux entreprises pour favoriser une collaboration durable.",
  'Marché/technologie': "La connaissance partagée des évolutions du marché et l'adoption des technologies pour améliorer la performance de la collaboration en suivi de production.",
  'Coûts / Finances': "La transparence et la gestion partagée des coûts liés à la collaboration, incluant la visibilité sur les dépenses et les mécanismes de partage des gains.",
  'Rôles et responsabilités': "La clarté dans la définition des rôles et des responsabilités de chaque acteur impliqué dans les processus collaboratifs.",
  'Compétences': "Les savoir-faire, formations et niveaux d'expertise des équipes pour assurer une collaboration en suivi de production efficace et de qualité.",
  'Engagement': "Le niveau d'implication, de motivation et d'adhésion des acteurs à la démarche collaborative et aux objectifs communs.",
  'Définition des processus métiers': "La formalisation, la documentation et la standardisation des processus de suivi de production communs entre les deux entreprises.",
  'Exécution des processus métiers': "La mise en œuvre opérationnelle et quotidienne des processus définis, ainsi que le respect des procédures établies.",
  'Pilotage des processus métiers': "Le suivi, la mesure et l'analyse des indicateurs de performance des processus collaboratifs pour améliorer en continu.",
  'Transparence des processus métiers': "La visibilité et le partage en temps réel des informations entre les équipes sur l'avancement et l'état des processus.",
  'Gestion des incidents et risques': "La capacité à identifier, signaler, traiter et prévenir les incidents et risques pouvant affecter la collaboration en suivi de production.",
  'Donnée de processus': "La qualité, la disponibilité et le partage des données opérationnelles générées par les processus entre les deux entreprises.",
  'Données de produits': "La gestion, la fiabilité et le partage des informations relatives aux produits tout au long de la chaîne collaborative de suivi de production.",
  'Ingénierie des connaissances': "La capitalisation, la structuration et la valorisation des connaissances techniques et métiers au service de la collaboration.",
  'Gestion des connaissances': "Le partage, la transmission et la mise à jour des savoirs et bonnes pratiques entre les acteurs de la collaboration.",
};

const GLOSSARY_EN: Record<string, GlossaryEntry[]> = {
  'Contrat de partenariat': [
    { term: 'SLA', definition: 'Service Level Agreement — contractual commitment on service levels (lead times, quality, availability).' },
    { term: 'Framework agreement', definition: 'Document formalising the general rules of the collaboration between the two companies.' },
    { term: 'RACI', definition: 'Matrix showing who is Responsible, Accountable, Consulted and Informed for each task.' },
  ],
  'Culture et valeurs Organisationnels': [
    { term: 'Corporate culture', definition: 'Set of values, beliefs and practices that characterise the way an organisation operates.' },
    { term: 'Shared values', definition: 'Common principles accepted and applied by both partners to guide their interactions.' },
  ],
  'Marché/technologie': [
    { term: 'Technology watch', definition: 'Process of monitoring innovations and market trends likely to affect the collaboration.' },
    { term: 'Joint decision-making', definition: 'Strategic decisions taken jointly by the two partners on market or technical directions.' },
  ],
  'Coûts / Finances': [
    { term: 'Shared costs', definition: 'Expenses related to the collaboration that are split between the two companies according to defined rules.' },
    { term: 'Collaborative budget', definition: 'Financial envelope dedicated to joint projects, known and approved by both parties.' },
  ],
  'Rôles et responsabilités': [
    { term: 'RACI', definition: 'Matrix showing who is Responsible, Accountable, Consulted and Informed for each task.' },
    { term: 'Grey area', definition: 'Scope of action that is not clearly assigned, a potential source of conflict or duplication.' },
  ],
  'Compétences': [
    { term: 'Skills mapping', definition: 'Structured inventory of the know-how available within each team.' },
    { term: 'Cross-training', definition: 'Training organised jointly by the two companies to strengthen mutual understanding.' },
  ],
  'Engagement': [
    { term: 'Attendance rate', definition: 'Proportion of stakeholders present and active in collaborative meetings or workshops.' },
    { term: 'Turnover', definition: 'Rate at which members of the team dedicated to the collaboration are replaced.' },
  ],
  'Définition des processus métiers': [
    { term: 'Process reference document', definition: 'Shared document describing all the steps, owners and information flows of the collaborative process.' },
    { term: 'Coordination point', definition: 'Step in the process that requires direct interaction between the two companies.' },
    { term: 'Inputs/Outputs', definition: 'Information or deliverables required as input to a step and produced as its output.' },
  ],
  'Exécution des processus métiers': [
    { term: 'Desynchronisation', definition: 'Gap between the activities planned and those carried out by the two partners, causing delays.' },
    { term: 'Iteration', definition: 'Back-and-forth exchange needed between the parties to complete a task or validate information.' },
  ],
  'Pilotage des processus métiers': [
    { term: 'KPI', definition: 'Key Performance Indicator — indicator measuring the achievement of a performance objective.' },
    { term: 'Dashboard', definition: 'Visual tool bringing the KPIs together to monitor the performance of the collaboration in real time.' },
    { term: 'Performance review', definition: 'Periodic meeting to analyse the indicators and decide on corrective actions.' },
  ],
  'Transparence des processus métiers': [
    { term: 'Traceability', definition: 'Ability to retrieve the full history of an action, decision or event in the process.' },
    { term: 'Shared visibility', definition: 'Access for both partners to the same information on the progress of joint activities.' },
  ],
  'Gestion des incidents et risques': [
    { term: 'Incident', definition: 'Unplanned event disrupting the normal course of the collaborative process.' },
    { term: 'Risk', definition: 'Probability that a negative event occurs and affects the collaboration.' },
    { term: 'Continuity plan', definition: 'Procedure ensuring that operations continue in the event of a major failure.' },
  ],
  'Donnée de processus': [
    { term: 'Process data', definition: 'Data exchanged while the collaborative process is running: work order, production schedule, progress report, non-conformity report, FAT inspection report, etc.' },
    { term: 'EDI', definition: 'Electronic Data Interchange — automatic, structured transfer of data between systems.' },
    { term: 'API', definition: 'Interface allowing two IT systems to exchange data automatically.' },
    { term: 'Operational data', definition: 'Data generated daily by the execution of the processes (work order progress, time spent, inspection results).' },
  ],
  'Données de produits': [
    { term: 'Product data', definition: 'Information describing a product throughout its life cycle: drawings, technical specifications, bills of materials, product sheets, configurations, change history, etc.' },
    { term: 'Product repository', definition: 'Centralised database containing all the technical and commercial information on the products.' },
    { term: 'Technical data', definition: 'Information on the characteristics, specifications and configurations of the products.' },
  ],
  'Ingénierie des connaissances': [
    { term: 'Capitalisation', definition: 'Process of formalising and storing knowledge to make it reusable.' },
    { term: 'Knowledge base', definition: 'Structured system bringing together the knowledge, procedures and best practices of the collaboration.' },
  ],
  'Gestion des connaissances': [
    { term: 'Lessons learned (REX)', definition: 'Structured analysis of a past event in order to draw lessons from it.' },
    { term: 'Knowledge transfer', definition: 'Formal transmission of knowledge and know-how between the stakeholders of the collaboration.' },
  ],
};

const DEFINITIONS_EN: Record<string, string> = {
  'Contrat de partenariat': "The formal agreements and contractual commitments between the two companies, defining the responsibilities of each and the expected service levels (SLA).",
  'Culture et valeurs Organisationnels': "The alignment of values, mutual trust and cultural compatibility between the teams of the two companies, to foster a lasting collaboration.",
  'Marché/technologie': "Shared knowledge of market developments and the adoption of technologies to improve the performance of the production monitoring collaboration.",
  'Coûts / Finances': "Transparency and shared management of the costs related to the collaboration, including visibility of expenses and gain-sharing mechanisms.",
  'Rôles et responsabilités': "Clarity in the definition of the roles and responsibilities of each stakeholder involved in the collaborative processes.",
  'Compétences': "The know-how, training and levels of expertise of the teams needed to ensure an effective, high-quality production monitoring collaboration.",
  'Engagement': "The level of involvement, motivation and buy-in of the stakeholders to the collaborative approach and the shared objectives.",
  'Définition des processus métiers': "The formalisation, documentation and standardisation of the production monitoring processes shared by the two companies.",
  'Exécution des processus métiers': "The day-to-day operational implementation of the defined processes, and compliance with the established procedures.",
  'Pilotage des processus métiers': "The monitoring, measurement and analysis of the performance indicators of the collaborative processes, for continuous improvement.",
  'Transparence des processus métiers': "Visibility and real-time sharing of information between the teams on the progress and status of the processes.",
  'Gestion des incidents et risques': "The ability to identify, report, handle and prevent incidents and risks that could affect the production monitoring collaboration.",
  'Donnée de processus': "The quality, availability and sharing between the two companies of the operational data generated by the processes.",
  'Données de produits': "The management, reliability and sharing of product information throughout the collaborative supply chain.",
  'Ingénierie des connaissances': "The capitalisation, structuring and leveraging of technical and business knowledge in support of the collaboration.",
  'Gestion des connaissances': "The sharing, transmission and updating of knowledge and best practices between the stakeholders of the collaboration.",
};

export const DIMENSION_GLOSSARY: Record<Language, Record<string, GlossaryEntry[]>> = {
  fr: GLOSSARY_FR,
  en: GLOSSARY_EN,
};

export const DIMENSION_DEFINITIONS: Record<Language, Record<string, string>> = {
  fr: DEFINITIONS_FR,
  en: DEFINITIONS_EN,
};
