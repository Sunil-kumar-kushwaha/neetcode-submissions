class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {

        let maxProfit : number = 0;
        let minPrice : number = Infinity;
        for(let price of prices) {
            maxProfit = Math.max(maxProfit, price - minPrice);
            minPrice  = Math.min(price, minPrice)
        }

        return maxProfit;
    }
}
