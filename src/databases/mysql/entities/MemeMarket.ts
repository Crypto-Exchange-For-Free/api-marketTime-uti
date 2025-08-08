import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("meme_market", { schema: "market_time_production" })
export class MemeMarket extends BaseEntity {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;
  @Column("varchar", { primary: true, name: "market_id", length: 20, unique: true })
  marketId: string;
}
