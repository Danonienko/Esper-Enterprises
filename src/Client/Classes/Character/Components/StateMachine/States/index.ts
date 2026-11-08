import type CharacterStateBase from "./CharacterStateBase";
import Idle from "./Idle";
import Running from "./Running";
import Walking from "./Walking";

export type CharacterStateName = "Idle" | "Walking" | "Running";

const CharacterStates = [
	["Idle", Idle],
	["Walking", Walking],
	["Running", Running],
] as const satisfies [CharacterStateName, typeof CharacterStateBase][];

export type CharacterStateMap = { [K in (typeof CharacterStates)[number] as K[0]]: InstanceType<K[1]> };

export default CharacterStates;
