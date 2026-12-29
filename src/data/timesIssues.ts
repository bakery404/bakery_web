/** Metadata vydání 404 TIMES.
 * Archiv obsahuje jen skutečně zveřejněná samostatná čísla.
 * Při publikaci doplňte záznam s pravdivým datem a odkazem; filtry se naplní automaticky.
 */
export type TimesIssue = {
  id: string;
  title: string;
  published: string; // YYYY-MM-DD
  number: string;
  summary: string;
  href: string;
  cover?: string;
};

// Zatím žádná samostatná archivní čísla — čísla nevymýšlíme.
export const archivedIssues: TimesIssue[] = [];

export const currentEdition = {
  label: 'Redakční vydání · 2026',
  title: 'Nová éra Pekárny 404 právě začíná.',
  lead: 'Redakce zahájila zpravodajství. Agent 404 ve vlastním prohlášení uvedl, že nová éra vůbec nezačíná — podle něj už dávno probíhá.',
};
