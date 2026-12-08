import { type IWASMInterface, WASMInterface } from "./WASMInterface";
import type Mutex from "./mutex";
import type { IEmbeddedWasm } from "./util";

export default function lockedCreate(
	mutex: Mutex,
	binary: IEmbeddedWasm,
	hashLength: number,
): Promise<IWASMInterface> {
	return mutex.dispatch(() => WASMInterface(binary, hashLength));
}
