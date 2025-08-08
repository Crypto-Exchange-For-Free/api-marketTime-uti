import { checkSchema } from "express-validator";

export const memeMarketMiddleware = checkSchema({
  markets: { isArray: true },

});
