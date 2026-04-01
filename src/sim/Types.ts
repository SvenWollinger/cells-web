import type {Simulation} from "./Simulation.ts";

export type SimSettings<T> = {
	width: number;
	height: number;
	data?: T;
}

export type StepResults<T>  = {
	duration: number;
	cellsUpdated: number;
	data?: T;
}

export type Cell<T> = {
	x: number;
	y: number;
	data?: T;
}

export type SimInfo = {
	name: string;
	version: string;
	create: (settings: SimSettings<any>) => Simulation;
}