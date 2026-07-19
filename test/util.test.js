import { test } from "node:test";
import assert from "node:assert/strict";
import { sum, slugify } from "../src/util.js";

test("sum suma dos números", () => {
  assert.equal(sum(2, 3), 5);
});

test("slugify convierte texto a slug", () => {
  assert.equal(slugify("Hola Mundo Ágil"), "hola-mundo-agil");
});
