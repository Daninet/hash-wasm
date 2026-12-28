let supported: boolean = null;

/**
 * Tells whether the engine can run WebAssembly SIMD instructions
 */
export function isSimdSupported(): boolean {
	if (supported === null) {
		// () => v128 { i32.const 0; i8x16.splat }
		supported =
			typeof WebAssembly !== "undefined" &&
			WebAssembly.validate(
				new Uint8Array([
					0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10,
					8, 1, 6, 0, 65, 0, 253, 15, 11,
				]),
			);
	}

	return supported;
}
