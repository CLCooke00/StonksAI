import { DataPoint, OptionsDataPoint, OptionsStrategy } from '../types';

export interface SimulationParams {
  initialInvestment: number;
  monthlyContribution: number;
  termInYears: number;
  annualReturn: number;
}

export interface OptionsParams {
    strategy: OptionsStrategy;
    stockPrice: number;
    strikePrice: number;
    premium: number;
    quantity: number; // Number of contracts
}


export const calculateProjection = (params: SimulationParams): { portfolioHistory: DataPoint[], roiHistory: DataPoint[] } => {
  const { initialInvestment, monthlyContribution, termInYears, annualReturn } = params;
  
  const portfolioHistory: DataPoint[] = [{ day: 0, value: initialInvestment }];
  const roiHistory: DataPoint[] = [{ day: 0, value: 0 }];
  
  const monthlyRate = annualReturn / 100 / 12;
  
  let currentValue = initialInvestment;
  let totalInvested = initialInvestment;

  for (let year = 1; year <= termInYears; year++) {
    for (let month = 1; month <= 12; month++) {
      currentValue *= (1 + monthlyRate);
      currentValue += monthlyContribution;
    }
    totalInvested += monthlyContribution * 12;
    
    portfolioHistory.push({ day: year, value: parseFloat(currentValue.toFixed(2)) });
    
    const roi = totalInvested > 0 ? ((currentValue - totalInvested) / totalInvested) * 100 : 0;
    roiHistory.push({ day: year, value: parseFloat(roi.toFixed(2)) });
  }

  return { portfolioHistory, roiHistory };
};

export const calculateOptionsProjection = (params: OptionsParams): OptionsDataPoint[] => {
    const { strategy, strikePrice, premium, stockPrice } = params;
    const data: OptionsDataPoint[] = [];
    const range = stockPrice * 0.5; // Calculate P/L for +/- 50% of current price
    const startPrice = Math.max(0, stockPrice - range);
    const endPrice = stockPrice + range;

    for (let price = startPrice; price <= endPrice; price += 1) {
        let profit = 0;
        switch(strategy) {
            case OptionsStrategy.LongCall:
                // Profit = (Stock Price - Strike Price - Premium) * 100
                // Loss is limited to the premium paid
                profit = (Math.max(0, price - strikePrice) - premium) * 100;
                break;
            case OptionsStrategy.CoveredCall:
                // Owner of stock sells a call option
                // Profit = min(Strike - Stock, 0) + Premium
                const stockGain = price - stockPrice;
                const optionGain = Math.min(premium, (strikePrice-price > 0 ? premium : strikePrice - price + premium));
                profit = (stockGain + optionGain) * 100; // Simplified for visualization
                // A better model:
                if (price > strikePrice) {
                    profit = (strikePrice - stockPrice + premium) * 100; // Max profit
                } else {
                    profit = (price - stockPrice + premium) * 100;
                }
                break;
        }
        data.push({ price: price, profit: parseFloat(profit.toFixed(2))});
    }

    return data;
}