import "express-async-errors";
import { RequestCustom } from "../../common/types/express";
import { ResponseCustom } from "../../common/interfaces/express";
import hiddenMarketService from "./hiddenMarket.service";
import { NextFunction } from "express";
import { HttpStatusCode } from "../../common/constants";
class HiddenMarketController {
  // admin
  async updateStartTime(
    request: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    const { startTime } = request.body;
    const { marketId } = request.params;
    try {
      await hiddenMarketService.updateStartDate(marketId, startTime);
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
      });
    } catch (error) {
      next(error);
    }
  }
  // public
  async getAllHiddenMarket(
    _: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const hiddenMarkets = await hiddenMarketService.getAllHiddenMarket();
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
        data: { hiddenMarkets },
      });
    } catch (error) {
      next(error);
    }
  }

  async reloadHiddenMarket(
    _: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      await hiddenMarketService.copyHiddenMarket();
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
      });
    } catch (error) {
      next(error);
    }
  }
}
export default new HiddenMarketController();
