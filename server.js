const { PeerServer } = require('peer');

const server = PeerServer({
  port: process.env.PORT || 9000,
  path: '/peerjs',
  allow_discovery: false,
  alive_timeout: 60000,
  key: 'supportson',
  proxied: true,
  corsOptions: {
    origin: '*',
  },
});

server.on('connection', (client) => {
  console.log(`[peer] Connected: ${client.getId()}`);
});

server.on('disconnect', (client) => {
  console.log(`[peer] Disconnected: ${client.getId()}`);
});

console.log(`PeerJS server running on port ${process.env.PORT || 9000}`);
