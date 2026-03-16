# WheelX Skill for Claude Code

A Claude Code skill for interacting with WheelX cross-chain bridge and swap APIs. This skill provides tools to query wallet balances, get cross-chain quotes, check order status, and retrieve blockchain information.

## Quick Start

When users need to interact with WheelX services, use this skill to:
- Query wallet token balances across multiple chains
- Get cross-chain swap/bridge quotes
- Check order status and transaction history
- Retrieve supported chain information

## API Reference

**Base URL:** `https://api.wheelx.fi/v1`

### Available Endpoints

1. **Chain Info** - `GET /chain-info`
   - Get all supported chains and their popular token addresses

2. **Token Info** - `GET /token-info?address={keyword_or_address}`
   - Search tokens by symbol, name, or contract address

3. **Token Balances** - `GET /token-balances?address={wallet_address}`
   - Get wallet token balances across all supported chains

4. **Cross-chain Quote** - `POST /quote`
   - Get swap/bridge quotes without sending transactions

5. **Order Status** - `GET /order/{request_id}`
   - Check status of a specific order

6. **Order History** - `GET /orders?address={wallet}&limit=10&offset=0`
   - Get transaction history for wallet(s)

## Usage Examples

### Query Wallet Balances
```bash
curl "https://api.wheelx.fi/v1/token-balances?address=0x69Efcb7710de973BE4aCf86600ec6044fa9D6eF3"
```

### Get Cross-chain Quote
```bash
curl -X POST "https://api.wheelx.fi/v1/quote" \
  -H "Content-Type: application/json" \
  -d '{
    "from_chain": 42161,
    "to_chain": 8453,
    "from_token": "0x0000000000000000000000000000000000000000",
    "to_token": "0x0000000000000000000000000000000000000000",
    "from_address": "0x69Efcb7710de973BE4aCf86600ec6044fa9D6eF3",
    "to_address": "0x69Efcb7710de973BE4aCf86600ec6044fa9D6eF3",
    "amount": "1000000000000000000",
    "slippage": 50
  }'
```

### Check Order Status
```bash
curl "https://api.wheelx.fi/v1/order/0xabc123..."
```

## JavaScript Helper Functions

The repository includes a `tools.js` file with helper functions:

```javascript
const { getTokenBalances, getQuote, getOrder, getOrders, CHAIN_IDS } = require('./tools.js');

// Get wallet balances
const balances = await getTokenBalances('0x...');

// Get cross-chain quote
const quote = await getQuote({
  from_chain: CHAIN_IDS.arbitrum,
  to_chain: CHAIN_IDS.base,
  from_token: '0x0000000000000000000000000000000000000000',
  to_token: '0x0000000000000000000000000000000000000000',
  from_address: '0x...',
  to_address: '0x...',
  amount: '1000000000000000000',
  slippage: 50
});

// Check order status
const order = await getOrder('0x...');

// Get order history
const history = await getOrders(['0x...'], 10, 0);
```

## File Structure

- `README.md` - This documentation file
- `SKILL.md` - Detailed API documentation
- `examples.md` - Usage examples and sample conversations
- `tools.js` - JavaScript helper functions for API calls

## Important Notes

1. **Read-Only Operations** - This skill only performs queries and gets quotes. It does NOT sign or send transactions.
2. **Amount Units** - All amounts are in token smallest units (e.g., wei for ETH = 10^18).
3. **Quote Validity** - Quotes have limited validity (typically 30-60 seconds).
4. **Supported Chains** - WheelX supports EVM chains, Bitcoin, and Solana for cross-chain operations.
5. **Error Handling** - Always check API responses for error messages and handle them appropriately.

## Integration with Claude Code

When users ask about:
- "Check my wallet balances" → Use `token-balances` API
- "Get a quote for cross-chain swap" → Use `quote` API
- "What chains are supported?" → Use `chain-info` API
- "Check my transaction status" → Use `order` API
- "Show my transaction history" → Use `orders` API

## Related Links

- [WheelX Documentation](https://docs.wheelx.fi)
- [WheelX API](https://api.wheelx.fi)
- [WheelX Website](https://wheelx.fi)

---

*This skill is maintained for LLM agents (Claude Code, OpenClaw) to interact with WheelX cross-chain bridge services.*