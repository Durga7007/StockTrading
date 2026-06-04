from app import db
from app.models import User, Portfolio, Trade
from .data_service import get_current_price

def execute_trade(user_id, symbol, action, quantity):
    """
    Executes a buy or sell trade.
    """
    user = User.query.get(user_id)
    if not user:
        return {'status': 'error', 'message': 'User not found'}
    
    price = get_current_price(symbol)
    if not price:
        return {'status': 'error', 'message': 'Could not fetch current price'}
    
    total_cost = price * quantity

    if action.upper() == 'BUY':
        if user.wallet_balance < total_cost:
            return {'status': 'error', 'message': 'Insufficient funds'}
        
        user.wallet_balance -= total_cost
        
        portfolio_item = Portfolio.query.filter_by(user_id=user.id, symbol=symbol).first()
        if portfolio_item:
            # Update average price
            total_value = (portfolio_item.average_price * portfolio_item.quantity) + total_cost
            portfolio_item.quantity += quantity
            portfolio_item.average_price = total_value / portfolio_item.quantity
        else:
            new_item = Portfolio(user_id=user.id, symbol=symbol, quantity=quantity, average_price=price)
            db.session.add(new_item)
            
    elif action.upper() == 'SELL':
        portfolio_item = Portfolio.query.filter_by(user_id=user.id, symbol=symbol).first()
        if not portfolio_item or portfolio_item.quantity < quantity:
            return {'status': 'error', 'message': 'Insufficient stock quantity'}
        
        user.wallet_balance += total_cost
        portfolio_item.quantity -= quantity
        
        if portfolio_item.quantity == 0:
            db.session.delete(portfolio_item)
            
    else:
        return {'status': 'error', 'message': 'Invalid action'}

    trade = Trade(user_id=user.id, symbol=symbol, action=action, quantity=quantity, price=price)
    db.session.add(trade)
    db.session.commit()
    
    return {'status': 'success', 'message': f'Trade {action} executed', 'new_balance': user.wallet_balance}

def get_portfolio(user_id):
    user = User.query.get(user_id)
    if not user:
        return []
    
    portfolio = []
    for item in user.portfolio:
        current_price = get_current_price(item.symbol)
        value = current_price * item.quantity if current_price else 0
        portfolio.append({
            'symbol': item.symbol,
            'quantity': item.quantity,
            'average_price': item.average_price,
            'current_price': current_price,
            'total_value': value,
            'pl': value - (item.average_price * item.quantity)
        })
    return portfolio
