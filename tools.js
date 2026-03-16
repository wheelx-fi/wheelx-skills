#!/usr/bin/env node

/**
 * WheelX API Helper Tools
 *
 * Provides directly callable API functions for querying holdings, quotes, and order status
 */

const BASE_URL = 'https://api.wheelx.fi/v1';

/**
 * Get wallet token holdings
 * @param {string} address - Wallet address
 * @returns {Promise<object>} Holdings data
 */
async function getTokenBalances(address) {
  const response = await fetch(`${BASE_URL}/token-balances?address=${address}`);
  return response.json();
}

/**
 * Get cross-chain quote
 * @param {object} params - Quote parameters
 * @returns {Promise<object>} Quote data
 */
async function getQuote(params) {
  const response = await fetch(`${BASE_URL}/quote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params)
  });
  return response.json();
}

/**
 * Query order status
 * @param {string} requestId - Order request_id
 * @returns {Promise<object>} Order data
 */
async function getOrder(requestId) {
  const response = await fetch(`${BASE_URL}/order/${requestId}`);
  return response.json();
}

/**
 * Query historical orders
 * @param {string|string[]} addresses - Wallet address(es)
 * @param {number} limit - Return count
 * @param {number} offset - Offset
 * @returns {Promise<object>} Order history
 */
async function getOrders(addresses, limit = 10, offset = 0) {
  const addrs = Array.isArray(addresses) ? addresses.join(',') : addresses;
  const response = await fetch(`${BASE_URL}/orders?address=${addrs}&limit=${limit}&offset=${offset}`);
  return response.json();
}

// Common chain ID mapping
const CHAIN_IDS = {
  ethereum: 1,
  bsc: 56,
  polygon: 137,
  arbitrum: 42161,
  optimism: 10,
  base: 8453,
  mantle: 5000,
  avalanche: 43114,
  blast: 81457,
  monad: 143,
  plasma: 143,
  sonic: 146,
  flare: 14,
  celo: 42220,
  gnosis: 100,
  ronin: 2020,
  metis: 1088,
  cro: 25,
  sei: 1329,
  xdc: 50,
  plume: 98866
};

module.exports = {
  getTokenBalances,
  getQuote,
  getOrder,
  getOrders,
  CHAIN_IDS,
  BASE_URL
};
