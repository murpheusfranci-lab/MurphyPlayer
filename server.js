const http = require('http');
const fs = require('fs');
const path = require('path');;

const musicFolder = './music'; // Put your songs in this folder

const server = http.createServer((req, res) => {
  if (req.url === '/songs') {
    fs.readdir(musicFolder, (err, files) => {
      if (err) {
        res.writeHead(500);
        return res.end('Error reading folder');
      }
      const songs = files.filter(f => f.endsWith('.mp3') || f.endsWith('.m4a'));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(songs));
    });
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});

