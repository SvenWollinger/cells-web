import type {SimInfo, StepResults} from "./Types.ts";

export interface Simulation {
	info: SimInfo;

	width: number;
	height: number;

	step: () => StepResults<any>;
}