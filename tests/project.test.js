import assert from "node:assert/strict";
import {test} from "node:test";

test("Vue entry point and router are present", async function () {
    const {readFile} = await import("node:fs/promises");
    const app = await readFile(new URL("../src/main.js", import.meta.url), "utf8");
    const router = await readFile(new URL("../src/router/index.js", import.meta.url), "utf8");
    assert.match(app, /createApp/);
    assert.match(router, /createRouter/);
});