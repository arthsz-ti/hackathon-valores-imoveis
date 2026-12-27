import type { Imovel } from "@/models/imovel";

export const parseArea = (area: string): number => {
	return Number.parseFloat((area ?? "").replace(" m²", "").trim());
};

// Anúncio sem preço ou sem área não entra em nenhuma média
export const hasPriceAndArea = (imovel: Imovel): boolean =>
	imovel.price > 0 && parseArea(imovel.area) > 0;

// Função para calcular o preço por metro quadrado
export const calculatePricePerSqm = (imoveis: Imovel[]): number[] => {
	return imoveis.map((imovel) =>
		parseArea(imovel.area) > 0 ? imovel.price / parseArea(imovel.area) : 0,
	);
};

// Função para calcular o intervalo interquartil
export const calculateIQR = (
	values: number[],
): {
	lowerBound: number;
	upperBound: number;
} => {
	const sorted = values.sort((a, b) => a - b);
	const q1 = sorted[Math.floor(sorted.length / 4)];
	const q3 = sorted[Math.floor((3 * sorted.length) / 4)];
	const iqr = q3 - q1;
	return {
		lowerBound: q1 - 1.5 * iqr,
		upperBound: q3 + 1.5 * iqr,
	};
};

// Função para remover outliers
export const removeOutliers = (
	imoveis: Imovel[],
	category: "room" | "bathroom" | "garage" | "price",
): Imovel[] => {
	const pricesPerSqm = calculatePricePerSqm(imoveis);
	const { lowerBound, upperBound } = calculateIQR(pricesPerSqm);

	return imoveis.filter((imovel) => {
		const pricePerSqm =
			parseArea(imovel.area) > 0 ? imovel.price / parseArea(imovel.area) : 0;
		return pricePerSqm >= lowerBound && pricePerSqm <= upperBound;
	});
};
