import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("hidden_market", { schema: "market_time_production" })
export class HiddenMarket extends BaseEntity {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;
  @Column("varchar", { primary: true, name: "market_id", length: 20 })
  marketId: string;

  @Column("datetime", { name: "start_time", nullable: true })
  startTime: Date | null;
}
