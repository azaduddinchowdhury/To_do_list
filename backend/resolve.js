const dns = require('dns');
dns.setServers(['8.8.8.8']); // Google DNS

const srvHost = '_mongodb._tcp.cluster0.4nafhqh.mongodb.net';

dns.resolveSrv(srvHost, (err, addresses) => {
  if (err) {
    console.error('SRV Error:', err);
    return;
  }
  console.log('SRV Records:', addresses);
  
  // Also get the TXT record for auth options
  dns.resolveTxt('cluster0.4nafhqh.mongodb.net', (err, txt) => {
    if (err) {
      console.error('TXT Error:', err);
    } else {
      console.log('TXT Records:', txt);
    }
  });
});
