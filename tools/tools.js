/* ==========================================================
   CCF - tools/tools.js   (the two calculators)
   To change a starting number: edit the 3rd item of a field,
   for example ["w", "Seed cotton weight (kg)", 10000]
   ========================================================== */
const CALCULATORS = [

  /* ===== CALCULATOR 1: CANDY AND OUTTURN ===== */
  {
    title: "Candy and outturn",
    note: "Standard moisture 8%. One bale is 170 kg of lint and one candy is 355.56 kg.",
    fields: [   // [short id, label, starting value]
      ["w", "Seed cotton weight (kg)", 10000],
      ["m", "Moisture in seed cotton (%)", 10],
      ["l", "Lint content (%)", 36],
      ["g", "Ginning outturn, GOT (%)", 34],
      ["y", "Yarn yield from lint (%)", 80]
    ],
    calculate: v => {
      const dry  = v.w * (100 - v.m) / 92;     // seed cotton weight at standard moisture
      const lint = dry * v.g / 100;            // lint made
      return {
        main: ["Lint output", F(lint) + " kg"],
        rows: [
          ["Candy", F(lint / 355.56, 2)],
          ["Bales", F(lint / 170, 1)],
          ["Yarn", F(lint * v.y / 100) + " kg"],
          ["Ginning efficiency", (v.l ? F(v.g / v.l * 100, 1) : "-") + "%"],
          ["Cotton seed", F(dry - lint) + " kg"]
        ]
      };
    }
  },

  /* ===== CALCULATOR 2: PROCUREMENT PROFIT AND LOSS ===== */
  {
    title: "Procurement profit and loss",
    note: "Seed cotton is sold as lint bales plus cotton seed.",
    fields: [
      ["q", "Seed cotton bought (quintal)", 100],
      ["p", "Purchase price (₹ per quintal)", 7000],
      ["e", "Processing fee (₹ per quintal)", 150],
      ["x", "Transport and other (₹ per quintal)", 100],
      ["g", "GOT (%)", 34],
      ["k", "Market price (₹ per bale)", 28000],
      ["s", "Cotton seed rate (₹ per kg)", 30]
    ],
    calculate: v => {
      const bales    = v.q * v.g / 170;                 // bales made
      const seedSale = v.q * (100 - v.g) * v.s;         // cotton seed sold
      const cost     = v.q * (v.p + v.e + v.x);         // purchase + processing + transport
      const revenue  = bales * v.k + seedSale;
      const net      = revenue - cost;
      return {
        loss: net < 0,
        main: [net < 0 ? "Net loss" : "Net profit", "₹ " + F(Math.abs(net))],
        rows: [
          ["Bales produced", F(bales, 1)],
          ["Total cost", "₹ " + F(cost)],
          ["Revenue", "₹ " + F(revenue)],
          ["Per bale", "₹ " + F(net / bales)],
          ["Break-even per bale", "₹ " + F((cost - seedSale) / bales)]
        ]
      };
    }
  }
];


/* ===== BUILD THE CALCULATOR CARDS (no need to edit below) ===== */
$("tools").innerHTML = CALCULATORS.map((c, i) => `
  <div class="card" id="calc${i}">
    <h3>${c.title}</h3>
    <p class="mut">${c.note}</p>
    ${c.fields.map(([id, label, value]) => `
      <label for="${id}${i}">${label}</label>
      <input type="number" inputmode="decimal" min="0" step="any" id="${id}${i}" value="${value}">`).join("")}
    <div class="res"></div>
  </div>`).join("");

CALCULATORS.forEach((c, i) => {
  const card = $("calc" + i);
  const run = () => {
    const v = {};
    c.fields.forEach(([id]) => v[id] = +$(id + i).value || 0);
    const out = c.calculate(v);
    card.querySelector(".res").innerHTML =
      `<div class="big${out.loss ? " loss" : ""}"><span>${out.main[0]}</span><b>${out.main[1]}</b></div>` +
      out.rows.map(([label, value]) => `<div><span class="mut">${label}</span><b>${value}</b></div>`).join("");
  };
  card.oninput = run;   // recalculate on every key press
  run();                // first calculation
});
