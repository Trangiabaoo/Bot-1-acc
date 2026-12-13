const fs = require('fs');
const login = require('fca-unofficial');

// Đọc file cookie
let appState;
try {
    appState = JSON.parse(fs.readFileSync('appstate.json', 'utf8'));
} catch (e) {
    console.log('LỖI: Chưa có file appstate.json hoặc file bị sai định dạng!');
    process.exit(1);
}

// Đăng nhập
login({ appState: appState, forceLogin: true }, (err, api) => {
    if (err) return console.error('Lỗi đăng nhập Facebook:', err);

    console.log('=== BOT ONLINE ===');
    api.setOptions({ listenEvents: true, selfListen: false });

    api.listenMqtt(async (error, event) => {
        if (error) return console.error(error);
        if (event.type !== 'message') return;

        const body = event.body || '';
        const box = event.threadID;

        // Lệnh Bot
        if (body === '!help') {
            api.sendMessage('🤖 Bot 1 Acc đang chạy!\nLệnh: !help, !ping', box);
        }
        if (body === '!ping') {
            api.sendMessage('🏓 Pong!', box);
        }
    });
});
