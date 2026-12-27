import type { Imovel } from "@/models/imovel";
import { parseArea } from "@/utils/analyses-helper";

export class TypeAnalyses {
	public execute(imoveis: Imovel[]) {
		const totalByType: Record<
			string,
			{ totalPrice: number; totalArea: number; quantity: number }
		> = {};

		const geralData = {
			totalPrice: 0,
			totalArea: 0,
			quantity: 0,
		};

		for (const imovel of imoveis) {
			const area = parseArea(imovel.area);
			const price = imovel.price;
			const type = imovel.type;

			if (!totalByType[type]) {
				totalByType[type] = { totalPrice: 0, totalArea: 0, quantity: 0 };
			}

			totalByType[type].totalPrice += price;
			totalByType[type].totalArea += area;
			totalByType[type].quantity += 1;

			geralData.totalPrice += price;
			geralData.totalArea += area;
			geralData.quantity += 1;
		}

		const averagePerType = {};

		for (const type in totalByType) {
			const { totalPrice, totalArea, quantity } = totalByType[type];

			const avgPrice = totalPrice / quantity;
			const avgArea = totalArea / quantity;

			averagePerType[type] = {
				avgPrice,
				avgArea,
				pricePerSqm: totalPrice / totalArea,
				quantity,
			};
		}

		return {
			averagePerType,
			average: {
				avgPrice: geralData.totalPrice / geralData.quantity,
				avgArea: geralData.totalArea / geralData.quantity,
				pricePerSqm: geralData.totalPrice / geralData.totalArea,
				quantity: geralData.quantity,
			},
		};
	}
}
