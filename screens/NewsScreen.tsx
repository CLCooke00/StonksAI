import React, { useState, useEffect } from 'react';
import { NewsArticle } from '../types';
import { fetchNews } from '../services/newsService';
import NewsCard from '../components/NewsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import TickerTape from '../components/TickerTape';

const NewsScreen: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const getNews = async () => {
      setIsLoading(true);
      const newsData = await fetchNews();
      setArticles(newsData);
      setIsLoading(false);
    };

    getNews();
  }, []);

  return (
    <div>
        <TickerTape />
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {isLoading ? (
            <div className="md:col-span-2">
                <LoadingSpinner />
            </div>
        ) : (
            articles.map((article, index) => <NewsCard key={article.id} article={article} index={index}/>)
        )}
        </div>
    </div>
  );
};

export default NewsScreen;