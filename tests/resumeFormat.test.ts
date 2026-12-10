// Run with: npm test  (Node's built-in runner, no extra dependencies)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatDateRange,
  displayUrl,
  pdfDocumentTitle,
} from "../src/print/resumeFormat.ts";

test("formatDateRange joins start and end with an en dash", () => {
  assert.equal(formatDateRange("Jul 2021", "Feb 2022"), "Jul 2021 – Feb 2022");
  assert.equal(formatDateRange("2024", "Present"), "2024 – Present");
});

test("formatDateRange returns the single value when start equals end or one is empty", () => {
  assert.equal(formatDateRange("2019", "2019"), "2019");
  assert.equal(formatDateRange("2019", ""), "2019");
  assert.equal(formatDateRange("", "2019"), "2019");
});

test("displayUrl strips protocol, www and trailing slash for print", () => {
  assert.equal(displayUrl("https://github.com/vbraziel"), "github.com/vbraziel");
  assert.equal(
    displayUrl("https://www.linkedin.com/in/vance-braziel-saios/"),
    "linkedin.com/in/vance-braziel-saios",
  );
  assert.equal(displayUrl("http://example.com"), "example.com");
});

test("pdfDocumentTitle builds a filesystem-safe file name", () => {
  assert.equal(pdfDocumentTitle("Vance E. Braziel"), "Vance-E-Braziel-Resume");
  assert.equal(pdfDocumentTitle("  Ana  María O'Neil "), "Ana-María-ONeil-Resume");
});
