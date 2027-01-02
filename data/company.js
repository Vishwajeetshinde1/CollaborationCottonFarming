// ==========================================================
// CCF - data/company.js
// Text and numbers shown on the home page and in the footer of every page.
// ==========================================================
const CCF_COMPANY = {

  // ----- HOME PAGE KEY FIGURES (these are samples - change to your real numbers) -----
  stats: [
    { label: "Farmers connected",            value: 20000,  suffix: "+" },
    { label: "Acres under cultivation",      value: 8500,  suffix: "+" },
    { label: "Quintals of cotton processed", value: 24000, suffix: "+" },
    { label: "Lots traced",                  value: 120,  suffix: "+" }
  ],

  // ----- ANNOUNCEMENTS (home page). Add items like { title: "", text: "", date: "" } -----
  news: [],

  // ----- FOOTER: GROUP ORGANIZATIONS (one line each) -----
  groups: [
    'NSL Textiles Limited ("Cotton to Clothing")',
    'Nuziveedu Seeds Ltd. ("Seed Genetics")',
    'CCF ("Traceability, Ginning & Baling Divisions")'
  ],

  // ----- FOOTER: TRACEABILITY SYSTEM TEXT -----
  traceNote: "Bale barcodes and QR authentication are generated using HVI standardized testing protocols.",

  // ----- FOOTER: VERSION AND COPYRIGHT LINE -----
  version: "System v2.4, 2026 build",
  year: 2026,
  copyright: "CCF - NSL Textiles"
};
