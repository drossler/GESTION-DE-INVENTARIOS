from flask import Flask, send_from_directory, jsonify
from flask_cors import CORS
import socket
import webbrowser
import os

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/health')
def health():
    return jsonify({'status': 'ok', 'app': 'Inventory Account'})

def get_local_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    s.settimeout(0)
    try:
        s.connect(('10.254.254.254', 1))
        return s.getsockname()[0]
    except Exception:
        return '127.0.0.1'
    finally:
        s.close()

if __name__ == '__main__':
    local_ip = get_local_ip()
    port = 5000
    
    print('\n' + '='*50)
    print('  Inventory Account - Server')
    print('='*50)
    print(f'\n  Local:   http://127.0.0.1:{port}')
    print(f'  Network: http://{local_ip}:{port}')
    print(f'\n  Comparte la URL "Network" con otros')
    print(f'  dispositivos en la misma red WiFi.\n')
    print('='*50 + '\n')
    
    webbrowser.open(f'http://127.0.0.1:{port}')
    
    app.run(host='0.0.0.0', port=port, debug=False)
