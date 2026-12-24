import { describe, expect, it } from "vitest";
import { matchesChoreographyGenre, t } from "@/lib/i18n";

describe("Contigo Sí genre filters", () => {
  for (const genre of ["Flamenco", "Pop", "Ritmos Urbanos"]) {
    it(`includes Contigo Sí under ${genre}`, () => {
      const songs = t.es.choreo.cards.filter((card) => matchesChoreographyGenre(card, genre));
      expect(songs.map((card) => card.song)).toContain("Contigo Sí — JM Caballero");
    });
  }
  it("does not include Contigo Sí under an unrelated genre", () => {
    const card = t.es.choreo.cards.find((item) => item.song === "Contigo Sí — JM Caballero");
    expect(card).toBeDefined();
    if (!card) throw new Error("Missing Contigo Sí");
    expect(matchesChoreographyGenre(card, "Rock")).toBe(false);
  });
});

describe("Eres mi Sueño genre filters", () => {
  it("keeps Pop and Merengue as separate genres", () => {
    const card = t.es.choreo.cards.find((item) => item.song === "Eres mi Sueño — Fonseca");
    expect(card).toMatchObject({ genres: ["Pop", "Merengue"], level: "Intermedio" });
  });

  for (const genre of ["Pop", "Merengue"]) {
    it(`includes Eres mi Sueño under ${genre}`, () => {
      const songs = t.es.choreo.cards.filter((card) => matchesChoreographyGenre(card, genre));
      expect(songs.map((card) => card.song)).toContain("Eres mi Sueño — Fonseca");
    });
  }
});

describe("Hasta Mi Final genre filters", () => {
  it("keeps Pop and Opera separate and uses the uploaded preview", () => {
    const card = t.es.choreo.cards.find((item) => item.song === "Hasta Mi Final — Il Divo");
    expect(card).toMatchObject({ genres: ["Pop", "Opera"], level: "Intermedio" });
    expect(card?.image).toContain("hasta-mi-final.png");
  });

  for (const genre of ["Pop", "Opera"]) {
    it(`includes Hasta Mi Final under ${genre}`, () => {
      const songs = t.es.choreo.cards.filter((card) => matchesChoreographyGenre(card, genre));
      expect(songs.map((card) => card.song)).toContain("Hasta Mi Final — Il Divo");
    });
  }
});

describe("Lo Logramos genre filters", () => {
  it("includes Lo Logramos under Regional Mexicano", () => {
    const songs = t.es.choreo.cards.filter((card) => matchesChoreographyGenre(card, "Regional Mexicano"));
    expect(songs.map((card) => card.song)).toContain("Lo Logramos — Low y La Receta");
  });

  it("includes Lo Logramos under Regional Mexican in English", () => {
    const songs = t.en.choreo.cards.filter((card) => matchesChoreographyGenre(card, "Regional Mexican"));
    expect(songs.map((card) => card.song)).toContain("Lo Logramos — Low y La Receta");
  });
});

describe("Me Hace Tanto Bien genre filters", () => {
  for (const lang of ["es", "en"] as const) {
    it(`includes Me Hace Tanto Bien under Pop in ${lang}`, () => {
      const songs = t[lang].choreo.cards.filter((card) => matchesChoreographyGenre(card, "Pop"));
      expect(songs.map((card) => card.song)).toContain("Me Hace Tanto Bien — Alejandro Fernández");
    });

    it(`does not include Me Hace Tanto Bien under Regional Mexican in ${lang}`, () => {
      const card = t[lang].choreo.cards.find((item) => item.song === "Me Hace Tanto Bien — Alejandro Fernández");
      expect(card).toBeDefined();
      if (!card) throw new Error("Missing Me Hace Tanto Bien");
      expect(matchesChoreographyGenre(card, lang === "es" ? "Regional Mexicano" : "Regional Mexican")).toBe(false);
    });
  }
});
