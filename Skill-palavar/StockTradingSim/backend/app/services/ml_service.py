import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from .data_service import get_stock_data

def train_and_predict(symbol):
    """
    Trains a simple Linear Regression model and predicts the next day's close price.
    """
    data = get_stock_data(symbol, period='1y', interval='1d')
    if not data:
        return {'error': 'No data found'}

    df = pd.DataFrame(data)
    df['Date'] = pd.to_datetime(df['Date'])
    df['Days'] = (df['Date'] - df['Date'].min()).dt.days
    
    X = df[['Days']]
    y = df['Close']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, shuffle=False)
    
    model = LinearRegression()
    model.fit(X_train, y_train)
    
    score = model.score(X_test, y_test)
    
    next_day_val = X.iloc[-1]['Days'] + 1
    # Create a DataFrame for prediction to suppress UserWarning about feature names
    next_day_df = pd.DataFrame([[next_day_val]], columns=['Days'])
    prediction = model.predict(next_day_df)[0]
    
    return {
        'symbol': symbol,
        'current_price': df['Close'].iloc[-1],
        'predicted_price': prediction,
        'model_accuracy': score
    }
