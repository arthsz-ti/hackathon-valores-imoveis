import type { Imovel } from "@/models/imovel";
import { parseArea } from "@/utils/analyses-helper";

export class CategoryAnalyses {
	public execute(
		imoveis: Imovel[],
		category: "room" | "bathroom" | "garage",
	): Record<string, number> {
		const priceByCategory: Record<
			string,
			{ totalPrice: number; totalArea: number }
		> = {};

		for (const imovel of imoveis) {
			const area = parseArea(imovel.area);
			const price = imovel.price;
			const categoryValue = imovel[category];

			if (categoryValue === "--") continue;

			const categoryKey = `${categoryValue}`;
			if (!priceByCategory[categoryKey]) {
				priceByCategory[categoryKey] = { totalPrice: 0, totalArea: 0 };
			}

			priceByCategory[categoryKey].totalPrice += price;
			priceByCategory[categoryKey].totalArea += area;
		}

		const pricePerSqmByCategory: Record<string, number> = {};
		for (const categoryKey in priceByCategory) {
			const { totalPrice, totalArea } = priceByCategory[categoryKey];
			pricePerSqmByCategory[categoryKey] = totalPrice / totalArea;
		}

		return pricePerSqmByCategory;
	}
}
