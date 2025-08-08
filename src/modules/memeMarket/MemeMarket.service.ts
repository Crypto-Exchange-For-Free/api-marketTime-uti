import { MemeMarket } from "@/databases/mysql/entities/MemeMarket";

class MemeMarketService{
    async addMemeMarket(markets: string[]){
        const newMarkets  = markets.map( marketId => {
           return MemeMarket.create({marketId});
        })
        await MemeMarket.insert(newMarkets);
        return newMarkets;
    }

    async getMemeMarket(){
        return await MemeMarket.find({order: {id: 'DESC'}});
    }

    async deleteMemeMarket(marketId: string){
        return await MemeMarket.delete({marketId});
    }

}
const memeMarketService = new MemeMarketService();
export default memeMarketService;