import test from "node:test";
import assert from "node:assert/strict";
import { getApplicationHealth } from "../apps/app.js";

test("getApplicationHealth returns 'Healthy'", () => {
    const health = getApplicationHealth();
    assert.strictEqual(health, "Healthy");
});