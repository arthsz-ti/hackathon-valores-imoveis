// Entradas que vão para o banco ou para o endereço de outro serviço.

export const parseStreet = (value: unknown): string | null => {
	if (typeof value !== "string") return null;
	const street = value.trim().replace(/\s+/g, " ");
	return street.length >= 4 && street.length <= 120 ? street : null;
};

// No LIKE, % e _ são curingas: sem isto, "%" devolveria a tabela inteira.
export const escapeLike = (text: string): string =>
	text.replace(/[\\%_]/g, "\\$&");

export const isNumeric = (value: unknown): value is string =>
	typeof value === "string" && /^-?\d{1,20}(\.\d{1,20})?$/.test(value);
