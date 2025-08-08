import { HttpStatusCode } from "@/common/constants";
import { ResponseCustom } from "@/common/interfaces/express";
import { RequestCustom } from "@/common/types/express";
import { NextFunction } from "express";
import memeMarketService from "./MemeMarket.service";

class MemeMarketController {
  async addMarket(
    request: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const { markets } = request.body;
      memeMarketService.addMemeMarket(markets);
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
      });
    } catch (error) {
      next(error);
    }
  }

  async getMarkets(
    _: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const data = await memeMarketService.getMemeMarket();
      return response.status(HttpStatusCode.OK).json({
        data,
        httpStatusCode: HttpStatusCode.OK,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteMarket(
    request: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const { id } = request.params;
      memeMarketService.deleteMemeMarket(id);
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
      });
    } catch (error) {
      next(error);
    }
  }
}
const memeMarketController = new MemeMarketController();
export default memeMarketController;
