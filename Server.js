const http = require('http');
const fs = require('fs');
const path = require('path');

const musicFolder = path.join(__dirname, 'music');

const server = http.createServer((req, res) => {
  if (req.url === '/songs') {
    // Return list of songs
    fs.readdir(musicFolder, (err, files) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Unable to scan music folder' }));
        return;
      }

      // Only include audio files
      const songs = files.filter(file =>
        file.toLowerCase().endsWith('.mp3') ||
        file.toLowerCase().endsWith('.m4a')
      );

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(songs));
    });

  } else if (req.url.startsWith('/music/')) {
    // Serve individual music files
    const fileName = decodeURIComponent(req.url.replace('/music/', ''));
    const filePath = path.join(musicFolder, fileName);

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('File not found');
        return;
      }

      // Set content type based on extension
      const ext = path.extname(fileName).toLowerCase();
      let contentType = 'audio/mpeg';
      if (ext === '.m4a') contentType = 'audio/mp4';

      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    });

  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
