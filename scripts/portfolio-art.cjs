// Optional design export. Run from the repo root with Playwright, Chromium and sharp.
// All mockups use local pictures credited in docs/photography.md.
const { chromium } = require("playwright");
const sharp = require("sharp");
const { mkdir } = require("node:fs/promises");

const dir = "public/images/studies";
const photo = (name, style = "") =>
  `<img src="public/images/${name.includes("/") ? name : "services/" + name}.webp" style="${style}">`;
const style = `
*{box-sizing:border-box}
body{margin:0;color:#fef8ef;font:18px Inter;overflow:hidden;background:#221919}
main{position:relative;width:100vw;height:100vh;isolation:isolate;overflow:hidden}
div,section,header,footer{position:absolute}
img{display:block;width:100%;height:100%;object-fit:cover}
h1,h2,p{margin:0;font-weight:400}
h1,h2{font-family:News;line-height:.94;letter-spacing:-.05em}
small{font-size:13px;letter-spacing:.19em;text-transform:uppercase}
header,footer{display:flex;align-items:center;justify-content:space-between;left:5%;width:90%}
header{top:5%}footer{bottom:5%}
.logo{font:30px News;letter-spacing:.2em}
.link{border-bottom:1px solid;padding-bottom:8px;display:inline-block;font-size:15px}
.shadow{box-shadow:0 28px 45px #1009074d,0 4px 7px #10090721}
.shade{inset:0;background:linear-gradient(transparent 40%,#100508bc)}
.phone{width:300px;height:622px;border:8px solid #100f16;outline:2px solid #8c8e97;border-radius:42px;overflow:hidden;background:#faf8f5}
.phone:after{content:"";position:absolute;width:84px;height:20px;border-radius:20px;top:9px;left:50%;transform:translateX(-50%);background:#080809}
.phone header{top:44px;width:86%;left:7%}
.phone .logo{font-size:20px}
.story{width:260px;height:462px;border-radius:8px;overflow:hidden}
.story small{font-size:10px}
.story h2{font-size:45px;margin-bottom:18px}
`;
const designs = [
  ["emerald", 1120, `
    <div style="inset:0;background:linear-gradient(137deg,#b8bc9e,#e9e7d7 42%,#a3ab92 85%)"></div>
    <section class="shadow" style="inset:13% 7%;background:#0e3b2d;border-radius:7px;overflow:hidden">
      ${photo("ads-1","position:absolute;right:0;width:51%")}
      <div style="inset:0 0 auto 49%;height:24%;background:linear-gradient(#082315b0,transparent)"></div>
      <header><span class="logo">VERRA</span><small>Collections　　 Our story　　 Visit us</small></header>
      <div style="top:33%;left:6%"><small style="color:#cfd8a9">The colour series　/　01</small>
      <h1 style="font-size:90px;margin:32px 0 36px">Emerald<br><i>in bloom.</i></h1>
      <span class="link">Explore the collection　↗</span></div>
      <footer><small>01　 ─────　03</small><span>←　　 →</span></footer>
    </section>`],
  ["after-hours", 800, `
    ${photo("portfolio/02","object-position:50% 46%")}
    <div class="shade"></div>
    <header><span class="logo">R U V É</span><small>High jewellery</small></header>
    <div style="bottom:6%;width:100%;text-align:center">
      <h1 style="font-size:124px;letter-spacing:-.065em;margin-bottom:16px">After <i>hours</i></h1>
      <small>The ruby collection　　/　　Private preview</small>
    </div>`],
  ["sculpted", 800, photo("reels-2","object-position:50% 51%")],
  ["tide", 1120, `
    <div style="inset:0;background:linear-gradient(117deg,#a6b4cd 5%,#e3ebf4 50%,#afbbd6 95%)"></div>
    <h1 style="position:absolute;top:265px;left:4%;color:#fff9;font-size:310px;letter-spacing:.23em">TIDE</h1>
    <section class="phone shadow" style="left:20%;top:8%;transform:rotate(-7deg)">
      ${photo("website-1")}<div class="shade"></div>
      <header><span>☰</span><span class="logo">TIDE</span><span>♡</span></header>
      <div style="bottom:7%;left:8%"><h1 style="font-size:50px;margin-bottom:24px">Saltwater<br><i>pearls</i></h1><span class="link">Shop the edit　→</span></div>
    </section>
    <section class="phone shadow" style="right:20%;top:14%;color:#182139;transform:rotate(7deg)">
      <header><span>←</span><span class="logo">TIDE</span><span>♡</span></header>
      ${photo("website-2","margin-top:84px;height:52%")}
      <div style="bottom:6%;inset-inline:7%"><small style="font-size:9px">Fine jewellery　/　Bracelets</small>
      <h2 style="font-size:33px;margin:16px 0 22px">The fine line</h2>
      <p style="background:#192139;color:white;text-align:center;font-size:14px;padding:13px">Enquire about this piece</p></div>
    </section>`],
  ["heirlooms", 1120, `
    <div style="inset:0;background:radial-gradient(ellipse at top,#93634c,#492e20 60%,#2c1c19)"></div>
    ${["social-3","social-7","social-4"].map((name,i)=>`
      <section class="story shadow" style="left:${110+i*320}px;top:${[120,170,220][i]}px">
        ${photo(name)}<div class="shade"></div>
        <div style="left:6%;right:6%;top:3%;height:2px;background:#ffffff6b"><div style="height:100%;width:${(i+1)*33}%;background:#fff"></div></div>
        <header><small>IRA　/　Heirlooms</small><small>0${i+1}</small></header>
        <div style="bottom:7%;left:8%"><h2>${["Passed<br><i>down.</i>","Worn<br><i>anew.</i>","Make it<br><i>yours.</i>"][i]}</h2>
        <small>${["The heritage edit","A closer look","Discover the edit　↗"][i]}</small></div>
      </section>`).join("")}`],
  ["velvet", 800, photo("photography-3")],
  ["petal", 800, `
    <div style="inset:0;background:#f1e4dc;color:#563925">
      <section class="shadow" style="inset:8%;background:#fffcf7">
        <header><small>Menu</small><span class="logo">PETAL</span><small>Bag　0</small></header>
        <div style="top:15%;width:90%;left:5%;border-top:1px solid #cfb8ae;padding-top:42px">
          <h1 style="font-size:65px">Everyday <i>gold</i></h1>
          <p style="display:flex;justify-content:space-between;margin:26px 0"><small>Rings　　Earrings　　Pendants</small><small>Filter　+</small></p>
          <section style="position:static;display:flex;gap:12px">
            ${["social-6","social-2","social-8"].map((name,i)=>`<section style="position:static;flex:1;min-width:0">${photo(name,"height:268px")}<p style="font-size:16px;margin:15px 0 6px">${["Pearl drop","Soft curve","Lilac stone"][i]}</p><small style="font-size:10px">View piece　↗</small></section>`).join("")}
          </section></div>
        <footer><span>01 ────────── 03</span><span>←　 →</span></footer>
      </section>
    </div>`],
  ["touch", 1120, `
    <div style="inset:0;background:#e6d6c1;display:flex;gap:10px">
      ${photo("social-1","width:49%")}${photo("social-9","width:51%")}
    </div>`],
  ["atelier", 1120, `
    <div style="inset:0;background:linear-gradient(155deg,#555350,#1a1918)">
      <section class="shadow" style="inset:11% 7%;background:#101010;overflow:hidden;border:1px solid #ffffff38">
        ${photo("portfolio/07","position:absolute;width:87%;right:0")}
        <div style="inset:0;background:linear-gradient(90deg,#080808 16%,transparent 66%)"></div>
        <header><span class="logo" style="font-family:Inter;font-size:22px;letter-spacing:-.03em">ARCHIVE　Nº 7</span><small>Collections　　 Atelier　　 ☰</small></header>
        <div style="left:5%;bottom:19%"><small>By appointment</small>
          <h1 style="margin:28px 0 42px;font-size:102px">Private<br><i>salon</i></h1>
          <span style="background:white;color:black;font-size:16px;padding:15px 24px">Reserve a visit　　 ↗</span>
        </div>
      </section>
    </div>`],
  ["invitation", 800, `
    <div style="inset:0;background:#4c151b;text-align:center;color:#f3d7a6">
      <div style="inset:3%;border:1px solid #e9bf7e99"></div>
      <small style="display:block;margin:65px 0 34px">A R A N I　　 ✧ 　　B R I D A L</small>
      ${photo("reels-3","margin:auto;width:348px;height:423px;object-position:50% 30%;border-radius:180px 180px 0 0;outline:1px solid #e9bf7e;outline-offset:8px")}
      <h1 style="font-size:86px;margin:52px 0 22px">The <i>trousseau</i></h1>
      <small>Request a private fitting</small>
    </div>`],
  ["geometry", 800, photo("ads-2")],
  ["gift", 1120, `
    <div style="inset:0;background:#e9e0cf;color:#5b3522">
      <section class="shadow" style="inset:14% 8%;transform:rotate(-5deg);background:#fffaf0;display:flex">
        <section style="position:relative;width:50%;border-right:1px solid #aa9174">
          ${photo("photography-1","width:84%;height:53%;margin:8% auto 7%")}
          <div style="inset:0;background:linear-gradient(270deg,#442b141e,transparent 9%)"></div>
          <div style="text-align:center;width:100%"><small>Chapter 02　/　For the evening</small>
          <h1 style="font-size:59px;margin:28px 0 4px">The <i>gift guide</i></h1><small>Diamonds in blue</small></div>
        </section>
        <section style="position:relative;width:50%">
          ${photo("reels-1")}<div style="inset:0;background:linear-gradient(90deg,#160a0355,transparent 9%)"></div>
          <footer style="color:white"><span class="logo">ALBA</span><small>View the edit　↗</small></footer>
        </section>
      </section>
    </div>`],
];

(async () => {
  await mkdir(dir, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1.5 });
    const base = "http://localhost/";
    await page.route(base + "**", route => {
      const path = new URL(route.request().url()).pathname.slice(1);
      return path ? route.fulfill({ path }) : route.fulfill({ contentType: "text/html", body: "<!doctype html>" });
    });
    await page.goto(base);
    const fonts = ["newsreader", "inter-tight"].flatMap((name, i) =>
      ["normal", "italic"].map(face => `@font-face{font-family:${i ? "Inter" : "News"};font-style:${face};font-weight:100 900;src:url("node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-${face}.woff2")}`)).join("");
    for (const [slug, width, markup] of designs) {
      if (process.argv.length > 2 && !process.argv.slice(2).includes(slug)) continue;
      await page.setViewportSize({ width, height: 800 });
      await page.setContent(`<!doctype html><base href="${base}"><style>${fonts}${style}</style><main>${markup}</main>`);
      await page.evaluate(async () => {
        await Promise.all([...document.images].map(img => img.decode()));
        await document.fonts.ready;
      });
      const frame = sharp(await page.screenshot());
      await frame.clone().webp({ quality: 88 }).toFile(`${dir}/${slug}.webp`);
      await frame.clone().resize(width).webp({ quality: 80 }).toFile(`${dir}/${slug}-preview.webp`);
    }
  } finally {
    await browser.close();
  }
})();
