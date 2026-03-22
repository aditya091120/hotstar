const express = require('express');
const cors = require('cors');
const https = require('https');
const http = require('http');
const url = require('url');
require('dotenv').config();
const connectDB = require('./config/database');

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Video proxy route for streaming
app.get('/api/proxy-video', (req, res) => {
  try {
    const videoUrl = req.query.url;
    if (!videoUrl) {
      return res.status(400).json({ error: 'Video URL required' });
    }

    console.log('Proxying video from:', videoUrl);

    const parsedUrl = new url.URL(videoUrl);
    const isHttps = parsedUrl.protocol === 'https:';
    const client = isHttps ? https : http;

    const options = {
      hostname: parsedUrl.hostname,
      path: parsedUrl.pathname + parsedUrl.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Range': req.headers.range || '',
      },
    };

    const proxyReq = client.request(options, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, {
        'Content-Type': proxyRes.headers['content-type'],
        'Content-Length': proxyRes.headers['content-length'],
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'max-age=3600',
      });
      proxyRes.pipe(res);
    });

    proxyReq.on('error', (error) => {
      console.error('Proxy error:', error);
      res.status(500).json({ error: 'Failed to proxy video' });
    });

    proxyReq.end();
  } catch (error) {
    console.error('Video proxy error:', error);
    res.status(500).json({ error: 'Failed to stream video' });
  }
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/shows', require('./routes/showRoutes'));
app.use('/api/watchlist', require('./routes/watchlistRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/history', require('./routes/watchHistoryRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error', error: err.message });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
