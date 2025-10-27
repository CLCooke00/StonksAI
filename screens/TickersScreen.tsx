
import React, { useState, useEffect, useMemo } from 'react';
import { Ticker } from '../types';
import { fetchTickers } from '../services/tickerService';
import TickerRow from '../components/TickerRow';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchBar from '../components/SearchBar';

const TickersScreen: React.FC = () => {
  const [tickers, setTickers] = useState<Ticker[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const getTickers = async () => {
      setIsLoading(true);
      const tickerData = await fetchTickers();
      setTickers(tickerData);
      setIsLoading(false);
    };

    getTickers();
  }, []);

  const filteredTickers = useMemo(() => {
    if (!searchTerm) {
      return tickers;
    }
    return tickers.filter(
      (ticker) =>
        ticker.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticker.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [tickers, searchTerm]);

  return (
    <div>
      <SearchBar
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        placeholder="Search symbols or names..."
      />
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="divide-y divide-gray-800">
          {filteredTickers.map((ticker, index) => (
            <TickerRow key={ticker.symbol} ticker={ticker} index={index}/>
          ))}
        </div>
      )}
    </div>
  );
};

export default TickersScreen;
