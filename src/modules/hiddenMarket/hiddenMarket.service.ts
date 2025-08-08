import BadRequestException from "../../common/exception/BadRequestException";
import I18nMessage from "../../common/i18n/I18n";
import { HiddenMarket } from "../../databases/mysql/entities/HiddenMarket";
import { Markets } from "../../databases/mysql/entities/Markets";
import schedule from "node-schedule";
class HiddenMarketService {
  async copyHiddenMarket() {
    const markets = await Markets.find({
      select: ["id"],
      where: { state: "hidden" },
    });
    markets.forEach(async (market) => {
      const hiddenMarketExist = await HiddenMarket.findOne({ where: { marketId: market.id}})
      if(!hiddenMarketExist){
        const { id } = market;
        const hiddenMarket = HiddenMarket.create({ marketId: id });
        await hiddenMarket.save();
      }
    
    });
  }
  

  async updateStartDate(marketId: string, startTime: string) {
    const hiddenMarket = await HiddenMarket.findOne({ where: { marketId } });
    if (!hiddenMarket)
      throw new BadRequestException({
        errorMessage: "Hidden market not found",
        errorCode: I18nMessage.badRequest,
      });
    const startDateTime = new Date(startTime);
    hiddenMarket.startTime = startDateTime;
    this.setTimeStart(marketId, startDateTime);
    return await hiddenMarket.save();
  }
  private scheduledJobs: Map<string, any> = new Map();
 private async setTimeStart(marketId: string, startTime: Date) {
  const preJob = this.scheduledJobs.get(marketId);
  if(preJob){
    preJob.cancel();
  }
    const job = schedule.scheduleJob(startTime, () => this.updateMarketStatus(marketId));
    this.scheduledJobs.set(marketId, job);
  }

 private async updateMarketStatus(marketId: string) {
    const market = await Markets.findOne({ where: { id: marketId } });
    if (!market)
      throw new BadRequestException({
        errorMessage: "Market not found",
        errorCode: I18nMessage.badRequest,
      });
    market.state = "enabled";
    market.updatedAt = new Date();
    return await market.save();
  }

  async getAllHiddenMarket() {
    return await HiddenMarket.find({order: {id: "DESC"}});
  }
}
export default new HiddenMarketService();
