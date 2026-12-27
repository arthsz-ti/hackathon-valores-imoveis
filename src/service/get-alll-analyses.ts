import type { Imovel } from "@/models/imovel";
import { hasPriceAndArea, removeOutliers } from "@/utils/analyses-helper";
import { TypeAnalyses } from "./type-analyses";
import { CategoryAnalyses } from "./categorie-analyses";

export class GenerateImoveisAnalyses {
	async execute(data: Imovel[]) {
		const imoveisWithoutOutliers = removeOutliers(
			data.filter(hasPriceAndArea),
			"price",
		);

		const typeAnalyses = new TypeAnalyses();
		const categoryAnalyses = new CategoryAnalyses();

		const averageTotal = typeAnalyses.execute(imoveisWithoutOutliers);

		const pricePerSqmByRoom = categoryAnalyses.execute(
			imoveisWithoutOutliers,
			"room",
		);
		const pricePerSqmByBathroom = categoryAnalyses.execute(
			imoveisWithoutOutliers,
			"bathroom",
		);
		const pricePerSqmByGarage = categoryAnalyses.execute(
			imoveisWithoutOutliers,
			"garage",
		);

		const report = {
			...averageTotal,
			category_analyses: {
				price_per_sqm_by_room: pricePerSqmByRoom,
				price_per_sqm_by_bathroom: pricePerSqmByBathroom,
				price_per_sqm_by_garage: pricePerSqmByGarage,
			},
		};

		return report;
	}
}
