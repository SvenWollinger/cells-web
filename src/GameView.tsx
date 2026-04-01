import { useRef, useEffect } from "react";
import {sleep} from "./sleep.ts";

type Props = {
	width: number;
	height: number;
}

function GameView({ width, height }: Props) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if(canvas == null) {
			throw Error("Canvas Element not created");
		}
		const ctx: CanvasRenderingContext2D = canvas.getContext("2d")!;

		// Example: resize canvas
		canvas.width = width;
		canvas.height = height;

		let animationFrameId: number;

		const render = async () => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);

			ctx.fillStyle = "blue";
			ctx.fillRect(0, 0, canvas.width, canvas.height);

			const size = 16;
			for(let y = 0; y < size; y++) {
				for(let x = 0; x < size; x++) {
					const sz = canvas.width / size;
					ctx.fillStyle = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
					ctx.fillRect(x * sz, y * sz, sz, sz);
				}
			}
			await sleep(250);


			animationFrameId = requestAnimationFrame(render);
		};

		render();

		// Cleanup
		return () => {
			cancelAnimationFrame(animationFrameId);
		};
	}, [height, width]);

	return <canvas ref={canvasRef} />;
}

export default GameView
