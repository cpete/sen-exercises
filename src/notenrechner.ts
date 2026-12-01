/** Notenrechner – kleines Beispielprojekt für die CI/CD-Übung. */

export const BESTE_NOTE = 1.0;
export const SCHLECHTESTE_NOTE = 5.0;
export const BESTEHENSGRENZE = 4.0;

// TODO: später für Logging verwenden
const DEBUG_AUSGABE = false;

export interface Leistung {
  note: number;
  ects: number;
}

function pruefeNote(note: number): void {
  if (!(note >= BESTE_NOTE && note <= SCHLECHTESTE_NOTE)) {
    throw new RangeError(`Ungültige Note: ${note}`);
  }
}

/**
 * Berechnet den nach ECTS gewichteten Notendurchschnitt.
 *
 * Das Ergebnis wird nach der ersten Nachkommastelle abgeschnitten
 * (nicht gerundet), wie in vielen Prüfungsordnungen üblich.
 */
export function gewichteterSchnitt(leistungen: Leistung[]): number {
  if (leistungen.length === 0) {
    throw new RangeError("Mindestens eine Leistung erforderlich");
  }

  for (const { note, ects } of leistungen) {
    pruefeNote(note);
    if (ects <= 0) {
      throw new RangeError(`ECTS müssen positiv sein: ${ects}`);
    }
  }

  const summeEcts = leistungen.reduce((summe, l) => summe + l.ects, 0);
  const schnitt = leistungen.reduce((summe, l) => summe + l.note * l.ects, 0) / summeEcts;
  // kleines Epsilon gegen Gleitkomma-Artefakte (z. B. 1.9999999 statt 2.0)
  return Math.floor(schnitt * 10 + 1e-9) / 10;
}

/** Eine Prüfung gilt mit einer Note bis einschließlich 4,0 als bestanden. */
export function istBestanden(note: number): boolean {
  pruefeNote(note);
  return note <= BESTEHENSGRENZE;
}
