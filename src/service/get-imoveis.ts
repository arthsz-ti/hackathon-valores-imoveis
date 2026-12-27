import { database } from "@/database";
import { Imovel } from "@/models/imovel";
import { escapeLike } from "@/utils/validation";
import { Like } from "typeorm";

export class GetImoveisByStreet {
	async execute(street: string): Promise<Imovel[]> {
		const imoveisRepository = database.getRepository(Imovel);

		const imoveis = await imoveisRepository.find({
			where: { address: Like(`%${escapeLike(street)}%`) },
		});

		return imoveis;
	}
}
