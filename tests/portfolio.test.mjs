import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const page = readFileSync("out/index.html", "utf8");
const resume = readFileSync("out/resume/index.html", "utf8");
test("each section in the navigation has one destination", () => {
  for (const key of ["home", "work", "about", "contact"]) {
    assert.ok(page.includes('href="#' + key + '"'));
    assert.equal(page.split('id="' + key + '"').length - 1, 1);
  }
});
test("both project dialogs and all eight archived projects are present", () => {
  for (const key of ["FraudGuard-AI", "ResearchMind"]) {
    assert.ok(page.includes('aria-label="Explore ' + key + '"'));
    assert.ok(resume.includes("https://github.com/utsav1103/" + key));
  }
  assert.equal(
    (
      page
        .split('class="archive"')[1]
        .split("</div>")[0]
        .match(/href="https:\/\/github.com\/utsav1103\//g) || []
    ).length,
    8,
  );
});
test("the printable résumé is self-contained", () => {
  assert.ok(page.includes('href="/resume/"'));
  assert.ok(!page.includes("drive.google.com"));
  for (const term of [
    "Utsav Vaghela",
    "M.Sc. Computer Science",
    "B.Sc. Computer Science",
    "C-DAC ACTS",
    "Print / Save PDF",
  ])
    assert.ok(resume.includes(term), term);
});
test("the contact section exposes an email fallback and required fields", () => {
  const contact = page.split('id="contact"')[1].split("</section>")[0];
  assert.match(contact, /href="mailto:[^"]+@[^"]+"/);
  assert.match(contact, /type="email"/);
  assert.equal(contact.match(/required=""/g)?.length, 3);
});
test("references to local styles, scripts, fonts and favicon resolve", () => {
  for (const html of [page, resume]) {
    const assets = [
      ...html.matchAll(
        /(?:src|href)="(\/(?:_next\/static\/|geist\.woff2|icon\.svg)[^"]*)"/g,
      ),
    ];
    assert.ok(assets.length > 2);
    for (const [, src] of assets)
      assert.ok(existsSync("out" + src.split("?")[0]), src);
  }
});
test("the exported homepage has no demo-only indexing instructions", () => {
  assert.ok(!page.includes("noindex"));
  assert.match(page, /<title>Utsav Vaghela/);
  assert.ok(existsSync("out/404.html"));
});
