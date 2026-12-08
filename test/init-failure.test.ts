/* global test, expect */
import { sha256 } from "../lib";

test("Failed initialization does not block later calls", async () => {
	const { WebAssembly } = globalThis;
	try {
		globalThis.WebAssembly = undefined;
		await expect(sha256("a")).rejects.toThrow(
			"WebAssembly is not supported in this environment!",
		);
	} finally {
		globalThis.WebAssembly = WebAssembly;
	}

	expect(await sha256("a")).toBe(
		"ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb",
	);
});
