import type {SimInfo, SimSettings} from "../../Types.ts";
import type {Simulation} from "../../Simulation.ts";
import {SimulationImpl} from "./Simulation.ts";

const SimInfo: SimInfo = {
	name: "Sven's Sand Sim",
	version: "0.0.1",
	create(settings: SimSettings<any>): Simulation {
		return new SimulationImpl(this, settings);
	}
};

export default SimInfo;