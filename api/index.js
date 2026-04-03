const fetch = require('node-fetch');

const TMDB_API_KEY = process.env.TMDB_API_KEY || 'd1007bf32c19224b866b56f63c3bd4a4';
const TMDB_BASE = 'https://api.themoviedb.org/3';

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const path = req.url.replace('/api/', '').replace(/^\//, '');
  const queryIndex = path.indexOf('?');
  const cleanPath = queryIndex > -1 ? path.slice(0, queryIndex) : path;
  const existingQuery = queryIndex > -1 ? path.slice(queryIndex + 1) : '';

  const validEndpoints = [
    'trending/movie/week',
    'trending/tv/week',
    'movie/popular',
    'tv/popular',
    'search/multi',
    'tv/',
    'movie/'
  ];

  const isValid = validEndpoints.some(ep => cleanPath.startsWith(ep) || cleanPath === ep);
  
  if (!isValid) {
    res.status(404).json({ error: 'Invalid endpoint' });
    return;
  }

  try {
    const separator = existingQuery ? '&' : '?';
    const tmdbUrl = `${TMDB_BASE}/${cleanPath}${existingQuery}${separator}api_key=${TMDB_API_KEY}`;
    
    const response = await fetch(tmdbUrl);
    const data = await response.json();
    
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch from TMDB', message: error.message });
  }
};
