import { argon2d, argon2i, argon2id } from "../lib";
import * as simd from "../lib/simd";
/* global test, expect, jest */

afterEach(() => {
	jest.restoreAllMocks();
});

test("SIMD is detected", () => {
	expect(simd.isSimdSupported()).toBe(true);
});

test.each([
	{ parallelism: 1, iterations: 1, memorySize: 8 },
	{ parallelism: 1, iterations: 3, memorySize: 1024 },
	{ parallelism: 3, iterations: 2, memorySize: 500 },
	{ parallelism: 4, iterations: 3, memorySize: 4099 },
])("SIMD and scalar code give the same hash %p", async (params) => {
	const options = {
		...params,
		password: "password",
		salt: "saltsaltsalt",
		hashLength: 32,
		outputType: "hex" as const,
	};
	const all = async () => [
		await argon2i(options),
		await argon2d(options),
		await argon2id(options),
	];

	const withSimd = await all();
	const detect = jest.spyOn(simd, "isSimdSupported").mockReturnValue(false);
	const withoutSimd = await all();

	expect(detect).toHaveBeenCalledTimes(3);
	expect(withSimd).toEqual(withoutSimd);
});
