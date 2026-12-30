import { GenerateImoveisAnalyses } from "@/service/get-alll-analyses";
import { GetImoveisByStreet } from "@/service/get-imoveis";
import { parseStreet } from "@/utils/validation";
import type { NextFunction, Request, Response } from "express";

export class ImovelController {
	async handle(
		request: Request,
		response: Response,
		_next: NextFunction,
	) {
		const street = parseStreet(request.body?.street);
		if (!street) {
			response.status(400).json({ error: "Informe a rua, com 4 a 120 letras" });
			return;
		}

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
			console.error("Falha ao buscar imóveis", err);
			response.status(500).json({ error: "Não foi possível buscar os imóveis" });
		}
	}
}
