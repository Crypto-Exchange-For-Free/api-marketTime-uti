import adminMiddleware from "@/common/middlewares/admin.middlewares";
import authMiddleware from "@/common/middlewares/auth.middleware";
import hiddenMarketController from "@/modules/hiddenMarket/hiddenMarket.controller";
import memeMarketController from "@/modules/memeMarket/MemeMarket.controller";
import { memeMarketMiddleware } from "@/modules/memeMarket/MemeMarket.middleware";
import { Router } from "express";
const router = Router();
router.get("/public/all", hiddenMarketController.getAllHiddenMarket);
router.post(
  "/admin/update/:marketId",
  authMiddleware,
  adminMiddleware,
  hiddenMarketController.updateStartTime
);
router.post(
  "/admin/reload",
  authMiddleware,
  adminMiddleware,
  hiddenMarketController.reloadHiddenMarket
);

router.post(
  "/admin/meme",
  authMiddleware,
  adminMiddleware,
  memeMarketMiddleware,
  memeMarketController.addMarket
);
router.delete(
  "/admin/meme/:id",
  authMiddleware,
  adminMiddleware,
  memeMarketController.deleteMarket
);
router.get("/public/meme", memeMarketController.getMarkets);

export default router;
