import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("imoveis")
export class Imovel {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	address: string;

	@Column()
	neighbor: string;

	@Column()
	area: string;

	@Column()
	type: string;

	@Column()
	room: string;

	@Column()
	bathroom: string;

	@Column()
	garage: string;

	@Column()
	price: number;
}
