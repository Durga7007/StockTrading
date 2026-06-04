from flask import jsonify, request
from . import main_bp
from app import db
from app.models import User
from app.services.data_service import get_stock_data, get_current_price
from app.services.ml_service import train_and_predict
from app.services.trading_service import execute_trade, get_portfolio

@main_bp.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok', 'message': 'Stock Trading Sim API is running'})

@main_bp.route('/market/<symbol>', methods=['GET'])
def market_data(symbol):
    period = request.args.get('period', '1mo')
    data = get_stock_data(symbol.upper(), period=period)
    if data:
        return jsonify({'symbol': symbol.upper(), 'data': data})
    return jsonify({'error': 'Stock not found'}), 404

@main_bp.route('/price/<symbol>', methods=['GET'])
def current_price(symbol):
    price = get_current_price(symbol.upper())
    if price:
        return jsonify({'symbol': symbol.upper(), 'price': price})
    return jsonify({'error': 'Price not found'}), 404

@main_bp.route('/predict/<symbol>', methods=['GET'])
def predict(symbol):
    result = train_and_predict(symbol.upper())
    if 'error' in result:
        return jsonify(result), 400
    return jsonify(result)

@main_bp.route('/trade', methods=['POST'])
def trade():
    data = request.json
    user_id = data.get('user_id')
    symbol = data.get('symbol').upper()
    action = data.get('action')
    quantity = int(data.get('quantity'))
    
    result = execute_trade(user_id, symbol, action, quantity)
    if result.get('status') == 'error':
        return jsonify(result), 400
    return jsonify(result)

@main_bp.route('/portfolio/<int:user_id>', methods=['GET'])
def portfolio(user_id):
    data = get_portfolio(user_id)
    user = User.query.get(user_id)
    return jsonify({
        'user_id': user_id,
        'wallet_balance': user.wallet_balance if user else 0,
        'holdings': data
    })

@main_bp.route('/init_user', methods=['POST'])
def init_user():
    username = request.json.get('username', 'trader1')
    if User.query.filter_by(username=username).first():
        return jsonify({'message': 'User already exists'}), 200
    
    user = User(username=username)
    db.session.add(user)
    try:
        db.session.commit()
    except Exception:
        db.session.rollback()
        # Concurrency fallback: user likely created by another request
        existing_user = User.query.filter_by(username=username).first()
        if existing_user:
            return jsonify({'message': 'User already exists', 'user_id': existing_user.id}), 200
        else:
            return jsonify({'message': 'Database error'}), 500

    return jsonify({'message': f'User {username} created', 'user_id': user.id})
