import config from "@/common/config";
import logger from "@/common/logger/logger";
import { DataSource, DataSourceOptions } from "typeorm";
import { Markets } from "../mysql/entities/Markets";
import { HiddenMarket } from "../mysql/entities/HiddenMarket";
import { MemeMarket } from "../mysql/entities/MemeMarket";
class MysqlDatabase {
  connections: Array<{ nameSchema: string; dataSource: DataSource }> = [];

  initConnection(database: string, entities: any[]) {
    return {
      nameSchema: database,
      dataSource: new DataSource({
        ...config.mysqlConfig,
        database,
        entities,
      } as DataSourceOptions),
    };
  }
  marketTimeConnection = this.initConnection("market_time_production", [ HiddenMarket, MemeMarket ]);
  peatioConnection = this.initConnection("peatio_production", [ Markets ]);
  get marketTimeDataSource() {
    return this.marketTimeConnection.dataSource;
  }
  get peatioDataSource() {
    return this.peatioConnection.dataSource;
  }

  constructor() {
    this.connections = [this.marketTimeConnection, this.peatioConnection];
  }

  async _initialDatabase(dataSource: DataSource, nameSchema: string) {
    try {
      await dataSource.initialize();
      logger.info(`Connect to ${nameSchema} Successfully!`);
    } catch (error) {
      logger.error(`Can't connect to  ${nameSchema} Error: ${error}`);
      process.exit(1);
    }
  }

  async _disconnect(dataSource: DataSource, nameSchema: string) {
    try {
      await dataSource.destroy();
      logger.info(`Destroy to ${nameSchema} Successfully!`);
    } catch (error) {
      logger.error(`Can't Destroy to  ${nameSchema} Error: ${error}`);
      process.exit(1);
    }
  }

  async connect(): Promise<void> {
    await Promise.all(
      this.connections.map(({ dataSource, nameSchema }) =>
        this._initialDatabase(dataSource, nameSchema)
      )
    );
  }

  async disconnectAll(): Promise<void> {
    await Promise.all(
      this.connections.map(({ dataSource, nameSchema }) =>
        this._disconnect(dataSource, nameSchema)
      )
    );
  }
}

const mysqlDatabase = new MysqlDatabase();

export default mysqlDatabase;
