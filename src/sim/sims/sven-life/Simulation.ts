import type {Simulation} from "../../Simulation.ts";
import type {SimInfo, SimSettings, StepResults} from "../../Types.ts";

export class SimulationImpl implements Simulation {
	info: SimInfo;

	height: number;
	width: number;

	constructor(info: SimInfo, settings: SimSettings<void>) {
		this.info = info;
		this.width = settings.width;
		this.height = settings.height;
	}

	step(): StepResults<void> {
		return {
			duration: 0,
			cellsUpdated: 0
		};
	}
}