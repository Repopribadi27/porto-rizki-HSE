import { describe, expect, it } from "vitest";

import {
  CASE_STUDIES,
  COMPLIANCE_MATRIX,
  CONTROL_LAYERS,
  FAQ_ITEMS,
  FIELD_GALLERY,
  HERO_QUERIES,
  MARQUEE_SAFETY_STANDARDS,
  PROCESS_STAGES,
  SHOWCASE_SCENARIOS,
  SITE_METRICS,
  SPOTLIGHT_HAZARDS,
  TECH_SHEET_ROWS,
  TOOLS_K3_GROUPS,
  TOOLS_K3_SPOTLIGHTS,
  type Lang,
} from "@/data/portfolioData";

const LANGS: Lang[] = ["id", "en"];

/** Konten wajib tersedia lengkap di kedua bahasa (id & en). */
const isBilingual = (value: Record<Lang, string>): boolean =>
  LANGS.every((l) => typeof value?.[l] === "string" && value[l].trim().length > 0);

describe("portfolioData — integritas konten bilingual", () => {
  it("setiap studi kasus punya teks id/en, metrik, dan gambar lokal", () => {
    expect(CASE_STUDIES.length).toBeGreaterThan(0);
    for (const study of CASE_STUDIES) {
      expect(isBilingual(study.title), `title ${study.id}`).toBe(true);
      expect(isBilingual(study.overview), `overview ${study.id}`).toBe(true);
      expect(isBilingual(study.outcome), `outcome ${study.id}`).toBe(true);
      expect(study.metrics.length, `metrics ${study.id}`).toBeGreaterThan(0);
      expect(study.image.startsWith("/images/"), `image ${study.id}`).toBe(true);
      expect(study.hazards.id.length, `hazards id ${study.id}`).toBeGreaterThan(0);
      expect(study.hazards.en.length, `hazards en ${study.id}`).toBeGreaterThan(0);
      expect(study.controls.id.length, `controls id ${study.id}`).toBeGreaterThan(0);
      expect(study.controls.en.length, `controls en ${study.id}`).toBeGreaterThan(0);
    }
  });

  it("galeri Tools K3 punya aset desktop gelap & terang untuk setiap modul", () => {
    expect(TOOLS_K3_SPOTLIGHTS.length).toBeGreaterThan(0);
    for (const mod of TOOLS_K3_SPOTLIGHTS) {
      expect(isBilingual(mod.title), `title ${mod.id}`).toBe(true);
      expect(isBilingual(mod.summary), `summary ${mod.id}`).toBe(true);
      expect(mod.imageDesktop.startsWith("/images/"), `light ${mod.id}`).toBe(true);
      expect(mod.imageDesktopDark.startsWith("/images/"), `dark ${mod.id}`).toBe(true);
    }
  });

  it("id unik di dalam setiap koleksi agar aman dipakai sebagai key React", () => {
    const collections: [string, { id: string }[]][] = [
      ["CASE_STUDIES", CASE_STUDIES],
      ["TOOLS_K3_SPOTLIGHTS", TOOLS_K3_SPOTLIGHTS],
      ["TOOLS_K3_GROUPS", TOOLS_K3_GROUPS],
      ["COMPLIANCE_MATRIX", COMPLIANCE_MATRIX],
      ["SHOWCASE_SCENARIOS", SHOWCASE_SCENARIOS],
    ];
    for (const [name, items] of collections) {
      const ids = items.map((item) => item.id);
      expect(new Set(ids).size, `id duplikat di ${name}`).toBe(ids.length);
    }
  });

  it("skenario showcase menurunkan risiko dan punya checklist bilingual", () => {
    expect(SHOWCASE_SCENARIOS.length).toBeGreaterThan(0);
    for (const scenario of SHOWCASE_SCENARIOS) {
      expect(scenario.riskBefore, `riskBefore ${scenario.id}`).toBeGreaterThan(
        scenario.riskAfter
      );
      expect(scenario.checks.id.length, `checks id ${scenario.id}`).toBeGreaterThan(0);
      expect(scenario.checks.en.length, `checks en ${scenario.id}`).toBeGreaterThan(0);
    }
  });

  it("galeri dokumentasi lapangan punya aset ganda dan teks bilingual", () => {
    expect(FIELD_GALLERY.length).toBeGreaterThanOrEqual(3);
    for (const photo of FIELD_GALLERY) {
      expect(photo.image, `image ${photo.id}`).toMatch(/^\/images\/field\/.+\.webp$/);
      expect(photo.imageSmall, `imageSmall ${photo.id}`).toMatch(/^\/images\/field\/.+-sm\.webp$/);
      expect(photo.image).not.toBe(photo.imageSmall);
      expect(photo.width, `width ${photo.id}`).toBeGreaterThan(0);
      expect(photo.height, `height ${photo.id}`).toBeGreaterThan(0);
      expect(isBilingual(photo.title), `title ${photo.id}`).toBe(true);
      expect(isBilingual(photo.caption), `caption ${photo.id}`).toBe(true);
      expect(isBilingual(photo.alt), `alt ${photo.id}`).toBe(true);
    }
    expect(new Set(FIELD_GALLERY.map((p) => p.id)).size).toBe(FIELD_GALLERY.length);
  });

  it("metrik angka lengkap, unik, dan tidak negatif", () => {
    expect(SITE_METRICS.length).toBeGreaterThanOrEqual(6);
    expect(new Set(SITE_METRICS.map((m) => m.id)).size).toBe(SITE_METRICS.length);
    for (const metric of SITE_METRICS) {
      expect(Number.isFinite(metric.value), `value ${metric.id}`).toBe(true);
      expect(metric.value, `value ${metric.id}`).toBeGreaterThanOrEqual(0);
      expect(isBilingual(metric.label), `label ${metric.id}`).toBe(true);
      expect(isBilingual(metric.detail), `detail ${metric.id}`).toBe(true);
    }
    expect(SITE_METRICS.some((m) => m.suffix === "%")).toBe(true);
  });

  it("konsol tanya-jawab punya pill, prompt, dan jawaban bilingual", () => {
    expect(HERO_QUERIES.length).toBeGreaterThanOrEqual(4);
    expect(new Set(HERO_QUERIES.map((q) => q.id)).size).toBe(HERO_QUERIES.length);
    for (const item of HERO_QUERIES) {
      expect(isBilingual(item.pill), `pill ${item.id}`).toBe(true);
      expect(isBilingual(item.prompt), `prompt ${item.id}`).toBe(true);
      expect(isBilingual(item.answer), `answer ${item.id}`).toBe(true);
    }
  });

  it("daftar bahaya senter inspeksi lengkap dan bilingual", () => {
    expect(SPOTLIGHT_HAZARDS.length).toBeGreaterThanOrEqual(5);
    expect(new Set(SPOTLIGHT_HAZARDS.map((h) => h.id)).size).toBe(SPOTLIGHT_HAZARDS.length);
    expect(new Set(SPOTLIGHT_HAZARDS.map((h) => h.code)).size).toBe(SPOTLIGHT_HAZARDS.length);
    for (const hazard of SPOTLIGHT_HAZARDS) {
      expect(isBilingual(hazard.level), `level ${hazard.id}`).toBe(true);
      expect(isBilingual(hazard.zone), `zone ${hazard.id}`).toBe(true);
      expect(isBilingual(hazard.hazard), `hazard ${hazard.id}`).toBe(true);
      expect(isBilingual(hazard.control), `control ${hazard.id}`).toBe(true);
    }
  });

  it("hirarki lapis kendali urut 01-05 dengan poin di kedua bahasa", () => {
    expect(CONTROL_LAYERS.length).toBe(5);
    expect(CONTROL_LAYERS.map((layer) => layer.id)).toEqual([
      "elimination",
      "substitution",
      "engineering",
      "administrative",
      "ppe",
    ]);
    CONTROL_LAYERS.forEach((layer, index) => {
      expect(layer.index, layer.id).toBe(String(index + 1).padStart(2, "0"));
      expect(isBilingual(layer.name), `name ${layer.id}`).toBe(true);
      expect(isBilingual(layer.summary), `summary ${layer.id}`).toBe(true);
      for (const l of LANGS) {
        expect(layer.points[l].length, `points ${layer.id}/${l}`).toBeGreaterThan(0);
        for (const point of layer.points[l]) {
          expect(point.trim().length, `point ${layer.id}/${l}`).toBeGreaterThan(0);
        }
      }
    });
  });

  it("lembar teknis punya label bilingual dan nilai terisi", () => {
    expect(TECH_SHEET_ROWS.length).toBeGreaterThanOrEqual(8);
    expect(new Set(TECH_SHEET_ROWS.map((r) => r.label.en)).size).toBe(TECH_SHEET_ROWS.length);
    for (const row of TECH_SHEET_ROWS) {
      expect(isBilingual(row.label), `label ${row.label.en}`).toBe(true);
      expect(row.value.trim().length, `value ${row.label.en}`).toBeGreaterThan(0);
    }
  });

  it("FAQ, tahapan proses, dan marquee standar K3 terisi", () => {
    expect(FAQ_ITEMS.length).toBeGreaterThan(0);
    expect(PROCESS_STAGES.length).toBeGreaterThan(0);
    expect(MARQUEE_SAFETY_STANDARDS.length).toBeGreaterThan(0);
    for (const faq of FAQ_ITEMS) {
      expect(isBilingual(faq.q)).toBe(true);
      expect(isBilingual(faq.a)).toBe(true);
    }
  });
});
