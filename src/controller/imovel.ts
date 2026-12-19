import { GenerateImoveisAnalyses } from "@/service/get-alll-analyses";
import { GetImoveisByStreet } from "@/service/get-imoveis";
import type { NextFunction, Request, Response } from "express";

export class ImovelController {
	async handle(
		request: Request,
		response: Response,
		_next: NextFunction,
	) {
		const { street } = request.body;
		const getImoveisByStreet = new GetImoveisByStreet();
		const analyses = new GenerateImoveisAnalyses();

		try {
			const imoveis = await getImoveisByStreet.execute(street);

			if (imoveis.length === 0) {
				response.status(404).json({ error: "No imoveis found" });
				return;
			}

			const analysesData = await analyses.execute(imoveis);

			response.status(200).json({
				imoveisData: imoveis,
				imoveisLeght: imoveis.length,
				analyses: analysesData,
			});
		} catch (err) {
			response.status(400).json({ error: err.message });
		}
	}
}
