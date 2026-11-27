export type Language = 'fr' | 'en';

export const LANGUAGES: Language[] = ['fr', 'en'];

const fr = {
  'app.title': 'Grille de Maturité',
  'app.subtitle': 'Suivi de Production',
  'lang.label': 'Langue',

  'header.title': 'Questionnaire',
  'header.completed': '{percent}% complété',

  'sidebar.participant': 'Participant',
  'sidebar.jobTitle': 'Poste',
  'sidebar.dimensions': 'Dimensions',
  'actions.reset': 'Réinitialiser',
  'actions.changeRole': 'Changer de rôle',

  'glossary.show': 'Glossaire',
  'glossary.hide': 'Masquer le glossaire',
  'dimension.definition': 'Définition',

  'status.locked': 'Verrouillé',
  'status.answered': 'Répondu',
  'status.current': 'Actuelle',
  'status.pending': 'Attente',
  'definition.show': 'Voir la définition',
  'definition.hide': 'Masquer la définition',

  'nav.incomplete':
    'Veuillez répondre à toutes les questions de cette dimension. {answered}/{total} répondues.',
  'nav.previous': 'Précédent',
  'nav.next': 'Suivant',
  'nav.position': 'Dimension {current} sur {total}',

  'done.title': '✓ Questionnaire complété !',
  'done.thanks': 'Merci pour votre contribution.',
  'done.sending': 'Envoi en cours...',
  'done.submit': 'Soumettre',
  'done.success': '✓ Réponses enregistrées avec succès !',
  'done.error': 'Une erreur est survenue. Veuillez réessayer.',

  'reset.title': 'Réinitialiser le questionnaire ?',
  'reset.description':
    "Cette action supprimera toutes vos réponses et vous ramènera à la page d'identification. Cette action ne peut pas être annulée.",
  'common.cancel': 'Annuler',
  'common.add': 'Ajouter',

  'tour.show': 'Voir le guide',
  'tour.skip': 'Fermer le guide',
  'tour.previous': 'Précédent',
  'tour.next': 'Suivant',
  'tour.finish': 'Terminer',
  'tour.progress': 'Étape {current} sur {total}',
  'tour.company.title': '1. Choisissez votre entreprise',
  'tour.company.text': "Cliquez sur le logo de l'entreprise pour laquelle vous travaillez.",
  'tour.name.title': '2. Renseignez votre prénom et votre nom',
  'tour.name.text': 'Ces informations apparaîtront sur le rapport PDF de vos réponses.',
  'tour.job.title': '3. Choisissez votre poste',
  'tour.job.text': "Sélectionnez votre poste dans la liste. Les questions posées dépendent de votre poste. Choisissez d'abord votre entreprise pour afficher la liste.",
  'tour.custom.title': "4. Votre poste n'est pas dans la liste ?",
  'tour.custom.text': "Cliquez sur « Mon poste n'est pas dans la liste », saisissez l'intitulé de votre poste puis cliquez sur « Ajouter ».",
  'tour.start.title': '5. Commencez le questionnaire',
  'tour.start.text': 'Une fois tous les champs remplis, cliquez sur ce bouton pour démarrer.',
  'form.title': 'Vos informations',
  'form.intro':
    'Renseignez votre entreprise, votre prénom et votre nom avant de commencer.',
  'form.company': 'Entreprise',
  'form.firstName': 'Prénom',
  'form.firstNamePlaceholder': 'Votre prénom',
  'form.lastName': 'Nom',
  'form.lastNamePlaceholder': 'Votre nom de famille',
  'form.jobTitle': 'Poste / Fonction',
  'form.selectJob': 'Sélectionnez votre poste',
  'form.selectCompanyFirst': "Sélectionnez d'abord une entreprise",
  'form.jobNotListed': "Mon poste n'est pas dans la liste",
  'form.customJobPlaceholder': 'Saisissez votre poste...',
  'form.summary': 'Récapitulatif',
  'form.summaryCompany': 'Entreprise :',
  'form.summaryName': 'Nom :',
  'form.summaryJob': 'Poste :',
  'form.start': 'Commencer le questionnaire',
  'form.errorCompany': 'Veuillez sélectionner une entreprise.',
  'form.errorFirstName': 'Le prénom est requis.',
  'form.errorLastName': 'Le nom est requis.',
  'form.errorJobTitle': 'Veuillez sélectionner votre poste.',

  'pdf.participantInfo': 'Informations du Participant',
  'pdf.field': 'Champ',
  'pdf.value': 'Valeur',
  'pdf.role': 'Rôle',
  'pdf.exportDate': "Date d'export",
  'pdf.summary': 'Résumé de Complétion',
  'pdf.metric': 'Métrique',
  'pdf.totalQuestions': 'Total de questions',
  'pdf.answeredQuestions': 'Questions répondues',
  'pdf.completionRate': 'Taux de complétion',
  'pdf.details': 'Réponses Détaillées',
  'pdf.indicator': 'Indicateur',
  'pdf.question': 'Question',
  'pdf.answer': 'Réponse',
  'pdf.page': 'Page {current} sur {total}',
};

export type TranslationKey = keyof typeof fr;

const en: Record<TranslationKey, string> = {
  'app.title': 'Maturity Grid',
  'app.subtitle': 'Production Monitoring',
  'lang.label': 'Language',

  'header.title': 'Questionnaire',
  'header.completed': '{percent}% completed',

  'sidebar.participant': 'Participant',
  'sidebar.jobTitle': 'Position',
  'sidebar.dimensions': 'Dimensions',
  'actions.reset': 'Reset',
  'actions.changeRole': 'Change role',

  'glossary.show': 'Glossary',
  'glossary.hide': 'Hide glossary',
  'dimension.definition': 'Definition',

  'status.locked': 'Locked',
  'status.answered': 'Answered',
  'status.current': 'Current',
  'status.pending': 'Pending',
  'definition.show': 'Show definition',
  'definition.hide': 'Hide definition',

  'nav.incomplete':
    'Please answer all the questions in this dimension. {answered}/{total} answered.',
  'nav.previous': 'Previous',
  'nav.next': 'Next',
  'nav.position': 'Dimension {current} of {total}',

  'done.title': '✓ Questionnaire completed!',
  'done.thanks': 'Thank you for your contribution.',
  'done.sending': 'Sending...',
  'done.submit': 'Submit',
  'done.success': '✓ Answers saved successfully!',
  'done.error': 'An error occurred. Please try again.',

  'reset.title': 'Reset the questionnaire?',
  'reset.description':
    'This will delete all your answers and take you back to the identification page. This action cannot be undone.',
  'common.cancel': 'Cancel',
  'common.add': 'Add',

  'tour.show': 'Show the guide',
  'tour.skip': 'Close the guide',
  'tour.previous': 'Previous',
  'tour.next': 'Next',
  'tour.finish': 'Finish',
  'tour.progress': 'Step {current} of {total}',
  'tour.company.title': '1. Choose your company',
  'tour.company.text': 'Click the logo of the company you work for.',
  'tour.name.title': '2. Enter your first and last name',
  'tour.name.text': 'This information will appear on the PDF report of your answers.',
  'tour.job.title': '3. Choose your position',
  'tour.job.text': 'Select your position from the list. The questions you are asked depend on your position. Choose your company first to display the list.',
  'tour.custom.title': '4. Your position is not in the list?',
  'tour.custom.text': 'Click “My position is not in the list”, type your job title, then click “Add”.',
  'tour.start.title': '5. Start the questionnaire',
  'tour.start.text': 'Once all the fields are filled in, click this button to start.',
  'form.title': 'Your details',
  'form.intro':
    'Enter your company, first name and last name before you start.',
  'form.company': 'Company',
  'form.firstName': 'First name',
  'form.firstNamePlaceholder': 'Your first name',
  'form.lastName': 'Last name',
  'form.lastNamePlaceholder': 'Your last name',
  'form.jobTitle': 'Position / Role',
  'form.selectJob': 'Select your position',
  'form.selectCompanyFirst': 'Select a company first',
  'form.jobNotListed': 'My position is not in the list',
  'form.customJobPlaceholder': 'Enter your position...',
  'form.summary': 'Summary',
  'form.summaryCompany': 'Company:',
  'form.summaryName': 'Name:',
  'form.summaryJob': 'Position:',
  'form.start': 'Start the questionnaire',
  'form.errorCompany': 'Please select a company.',
  'form.errorFirstName': 'First name is required.',
  'form.errorLastName': 'Last name is required.',
  'form.errorJobTitle': 'Please select your position.',

  'pdf.participantInfo': 'Participant Information',
  'pdf.field': 'Field',
  'pdf.value': 'Value',
  'pdf.role': 'Role',
  'pdf.exportDate': 'Export date',
  'pdf.summary': 'Completion Summary',
  'pdf.metric': 'Metric',
  'pdf.totalQuestions': 'Total questions',
  'pdf.answeredQuestions': 'Questions answered',
  'pdf.completionRate': 'Completion rate',
  'pdf.details': 'Detailed Answers',
  'pdf.indicator': 'Indicator',
  'pdf.question': 'Question',
  'pdf.answer': 'Answer',
  'pdf.page': 'Page {current} of {total}',
};

const TRANSLATIONS: Record<Language, Record<TranslationKey, string>> = { fr, en };

export type TranslationVars = Record<string, string | number>;

export function translate(
  lang: Language,
  key: TranslationKey,
  vars?: TranslationVars
): string {
  const text = TRANSLATIONS[lang][key];
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match
  );
}
