import { describe, expect, it } from "vitest";

import { gewichteterSchnitt, istBestanden } from "../src/notenrechner";

describe("gewichteterSchnitt", () => {
  it("berechnet bei gleicher Gewichtung den einfachen Durchschnitt", () => {
    expect(
      gewichteterSchnitt([
        { note: 1.0, ects: 5 },
        { note: 3.0, ects: 5 },
      ]),
    ).toBe(2.0);
  });

  it("berücksichtigt die ECTS als Gewicht", () => {
    // (1.3 * 5 + 2.0 * 10) / 15 = 1.766... -> abgeschnitten 1.7
    expect(
      gewichteterSchnitt([
        { note: 1.3, ects: 5 },
        { note: 2.0, ects: 10 },
      ]),
    ).toBe(1.7);
  });

  it("schneidet nach der ersten Nachkommastelle ab, statt zu runden", () => {
    // (1.0 + 2.0 + 2.0) / 3 = 1.666... -> 1.6 (nicht 1.7)
    expect(
      gewichteterSchnitt([
        { note: 1.0, ects: 1 },
        { note: 2.0, ects: 1 },
        { note: 2.0, ects: 1 },
      ]),
    ).toBe(1.6);
  });

  it("wirft bei leerer Liste einen Fehler", () => {
    expect(() => gewichteterSchnitt([])).toThrow(RangeError);
  });

  it.each([0.7, 5.3, -1])("wirft bei ungültiger Note %s einen Fehler", (note) => {
    expect(() => gewichteterSchnitt([{ note, ects: 5 }])).toThrow(RangeError);
  });

  it("wirft bei nicht positiven ECTS einen Fehler", () => {
    expect(() => gewichteterSchnitt([{ note: 2.0, ects: 0 }])).toThrow(RangeError);
  });
});

describe("istBestanden", () => {
  it.each([
    { note: 1.0, erwartet: true },
    { note: 4.0, erwartet: true },
    { note: 4.3, erwartet: false },
    { note: 5.0, erwartet: false },
  ])("Note $note -> bestanden: $erwartet", ({ note, erwartet }) => {
    expect(istBestanden(note)).toBe(erwartet);
  });
});
