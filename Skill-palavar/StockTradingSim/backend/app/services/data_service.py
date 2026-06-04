import yfinance as yf
import pandas as pd

def get_stock_data(symbol, period='1mo', interval='1d'):
    """
    Fetches stock data for a given symbol.
    """
    try:
        ticker = yf.Ticker(symbol)
        df = ticker.history(period=period, interval=interval)
        if df.empty:
            return None
        
        # Reset index to make Date a column
        df.reset_index(inplace=True)
        
        # Select relevant columns
        data = df[['Date', 'Open', 'High', 'Low', 'Close', 'Volume']].to_dict(orient='records')
        return data
    except Exception as e:
        print(f"Error fetching data for {symbol}: {e}")
        return None

def get_current_price(symbol):
    """
    Fetches the current price of a stock.
    """
    try:
        ticker = yf.Ticker(symbol)
        data = ticker.history(period='1d')
        if not data.empty:
            return data['Close'].iloc[-1]
        return None
    except Exception as e:
        print(f"Error fetching current price for {symbol}: {e}")
        return None
