// URL du Google Apps Script Web App
// Après déploiement sur script.google.com, colle l'URL ici
export const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw4VqA-Yc4ank6hZxcn9jEC50-sb6LXqV1DiCywRIMgxupTQQyYjcVI4OXAF0PG0y2O/exec';

// Dossier Google Drive qui reçoit les réponses au format JSON
// https://drive.google.com/drive/u/0/folders/1hNC4s3Onh0uno4jNrG0jGm6Y7eFWzikT
export const DRIVE_FOLDER_ID = '1hNC4s3Onh0uno4jNrG0jGm6Y7eFWzikT';

export async function uploadJsonToDrive(
  fileName: string,
  jsonContent: string
): Promise<string> {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ fileName, content: jsonContent, folderId: DRIVE_FOLDER_ID }),
  });

  // no-cors ne retourne pas de réponse lisible — on suppose succès si pas d'erreur réseau
  void res;
  return `https://drive.google.com/drive/folders/${DRIVE_FOLDER_ID}`;
}
