class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0;
        let minPrice = Infinity;
        for(let price of prices) {
            maxProfit = Math.max(maxProfit, price - minPrice);
            minPrice  = Math.min(price, minPrice)
        }

        return maxProfit;
    }
}
