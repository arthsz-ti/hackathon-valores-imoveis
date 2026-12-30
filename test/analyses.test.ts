import assert from "node:assert/strict";
import { test } from "node:test";
import type { Imovel } from "../src/models/imovel";
import { GenerateImoveisAnalyses } from "../src/service/get-alll-analyses";
import { escapeLike, isNumeric, parseStreet } from "../src/utils/validation";

const imovel = (price: number, area = "100 m²"): Imovel => ({
	id: 1,
	address: "Rua A, 1",
	neighbor: "Centro",
	area,
	type: "Casa",
	room: "2",
	bathroom: "1",
	garage: "--",
	price,
});

test("a média por m² ignora anúncio sem preço ou área", async () => {
	const report = await new GenerateImoveisAnalyses().execute([
		imovel(300000),
		imovel(400000),
		imovel(500000),
		imovel(Number.NaN),
		imovel(400000, "--"),
	]);
	assert.equal(report.average.avgPrice, 400000);
	assert.equal(report.average.pricePerSqm, 4000);
	assert.equal(report.average.quantity, 3);
	assert.equal(report.averagePerType["Casa"].pricePerSqm, 4000);
	assert.equal(report.category_analyses.price_per_sqm_by_room["2"], 4000);
});

test("preço fora da curva não entra na média", async () => {
	const prices = [390000, 400000, 410000, 400000, 4000000];
	const report = await new GenerateImoveisAnalyses().execute(prices.map((p) => imovel(p)));
	assert.equal(report.average.quantity, 4);
});

test("entradas inválidas são recusadas", () => {
	for (const bad of ["", "ab", "a".repeat(121), undefined, { a: 1 }, ["Rua"]]) {
		assert.equal(parseStreet(bad), null);
	}
	assert.equal(parseStreet("  Rua   das Flores "), "Rua das Flores");
	assert.equal(escapeLike("50%_\\"), "50\\%\\_\\\\");
	assert.ok(isNumeric("-23.18"));
	assert.ok(!isNumeric("1&key=x") && !isNumeric(["1"]));
});
