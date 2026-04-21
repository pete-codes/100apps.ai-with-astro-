import requests
from bs4 import BeautifulSoup
from datetime import datetime

def scrape_politics_news():
    """Scrape politics news from a news source"""
    
    # Using NewsAPI as a reliable source
    api_key = "YOUR_API_KEY_HERE"
    url = "https://newsapi.org/v2/everything"
    
    params = {
        "q": "politics",
        "sortBy": "popularity",
        "language": "en",
        "apiKey": api_key
    }
    
    try:
        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        
        articles = response.json().get("articles", [])
        
        print(f"Found {len(articles)} articles\n")
        
        for article in articles[:10]:  # Top 10
            print(f"Title: {article['title']}")
            print(f"Source: {article['source']['name']}")
            print(f"URL: {article['url']}")
            print(f"Published: {article['publishedAt']}\n")
            
    except requests.exceptions.RequestException as e:
        print(f"Error fetching news: {e}")

if __name__ == "__main__":
    scrape_politics_news()