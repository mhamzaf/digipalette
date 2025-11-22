import { createClient } from 'redis';

let redisClient = null;

export const connectRedis = async () => {
  try {
    redisClient = createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379',
    });

    redisClient.on('error', (err) => console.log('❌ Redis Error:', err));
    redisClient.on('connect', () => console.log('✅ Redis Connected'));

    await redisClient.connect();
    return redisClient;
  } catch (error) {
    console.log('⚠️ Redis Connection failed (optional):', error.message);
    return null;
  }
};

export const getRedisClient = () => redisClient;

export const setCache = async (key, value, ttl = 3600) => {
  if (!redisClient) return null;
  try {
    await redisClient.setEx(key, ttl, JSON.stringify(value));
    return value;
  } catch (error) {
    console.log('⚠️ Redis setCache error:', error.message);
    return null;
  }
};

export const getCache = async (key) => {
  if (!redisClient) return null;
  try {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log('⚠️ Redis getCache error:', error.message);
    return null;
  }
};

export const deleteCache = async (key) => {
  if (!redisClient) return null;
  try {
    return await redisClient.del(key);
  } catch (error) {
    console.log('⚠️ Redis deleteCache error:', error.message);
    return null;
  }
};

export const clearAllCache = async () => {
  if (!redisClient) return null;
  try {
    return await redisClient.flushAll();
  } catch (error) {
    console.log('⚠️ Redis clearAllCache error:', error.message);
    return null;
  }
};
