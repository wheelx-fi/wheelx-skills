# WheelX Skill

A tool for querying wallet assets, cross-chain quotes, order status, and chain information.

## API Base URL

```
https://api.wheelx.fi/v1
```

## Available Features

### 1. Query Chain Information (Chain Info)

Get all chain information supported by WheelX, including popular token addresses.

**Endpoint:** `GET /chain-info`

**Example:**
```
https://api.wheelx.fi/v1/chain-info
```

**Response Fields:**
- `chains` - Chain list
  - `chain_id` - Chain ID
  - `name` - Chain name
  - `server_name` - Server name
  - `is_testnet` - Whether it's a testnet
  - `is_popular` - Whether it's popular
  - `eth_token` - Native ETH address
  - `usdc_token` - USDC address
  - `usdt_token` - USDT address
  - `rpc_url` - RPC URL
  - `is_evm` - Whether it's EVM compatible

---

### 2. Query Token Information (Token Info)

Search token information by keyword or contract address.

**Endpoint:** `GET /token-info?address={keyword_or_address}`

**Parameters:**
- `address`: Can be token symbol (e.g., "USDC"), name, or contract address

**Examples:**
```
https://api.wheelx.fi/v1/token-info?address=USDC
https://api.wheelx.fi/v1/token-info?address=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
```

**Response Fields:**
- `symbol` - Token symbol
- `name` - Token name
- `decimals` - Decimals
- `address` - Contract address
- `chain_id` - Chain ID
- `logo` - Token logo URL
- `tags` - Tags
- `categories` - Categories

---

### 3. Query Wallet Token Holdings

Get token holdings for a specified wallet across all chains.

**Endpoint:** `GET /token-balances?address={wallet_address}`

**Example:**
```
https://api.wheelx.fi/v1/token-balances?address=0x69Efcb7710de973BE4aCf86600ec6044fa9D6eF3
```

**Response Fields:**
- `chain_id` - Chain ID
- `token.symbol` - Token symbol
- `token.name` - Token name
- `balance` - Holding amount
- `price` - USD price

**Common Chain IDs:**
| Chain | Chain ID | USDC Address |
|---|---|---|
| Ethereum | 1 | 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48 |
| BSC | 56 | 0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d |
| Polygon | 137 | 0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359 |
| Arbitrum | 42161 | 0xaf88d065e77c8cC2239327C5EDb3A432268e5831 |
| Optimism | 10 | 0x0b2C639c533813f1aF6D2D07a9d2A7a87a30a5f5 |
| Base | 8453 | 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 |
| Mantle | 5000 | 0x09Bc4E0D864854c6aFB6eB9A9cdF58aC190D0dF9 |
| Avalanche | 43114 | 0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E |
| Blast | 81457 | 0x4300000000000000000000000000000000000003 |
| Monad/Plasma | 143 | 0x754704Bc059F8C67012fEd69BC8A327a5aafb603 |
| Sonic | 146 | 0x039e2fb66102314ce7b64ce5ce3e5183bc94ad38 |
| Flare | 14 | - |
| Celo | 42220 | - |
| Gnosis | 100 | - |
| Ronin | 2020 | - |
| Metis | 1088 | - |
| Cronos | 25 | - |
| Sei | 1329 | - |
| XDC | 50 | - |
| Plume | 98866 | 0x222365EF19F7947e5484218551B56bb3965Aa7aF |
| Abstract | 2741 | 0x84A71ccD554Cc1b02749b35d22F684CC8ec987e1 |

**Note:** Native tokens (ETH, BNB, etc.) use address `0x0000000000000000000000000000000000000000`

---

### 4. Get Cross-chain Quote (Quote)

Get swap/bridge quotes (without sending transactions).

**Endpoint:** `POST /quote`

**Request Body:**
```json
{
  "from_chain": 42161,
  "to_chain": 8453,
  "from_token": "0x0000000000000000000000000000000000000000",
  "to_token": "0x0000000000000000000000000000000000000000",
  "from_address": "0x...",
  "to_address": "0x...",
  "amount": "1000000000000000000",
  "slippage": 50
}
```

**Parameter Description:**
| Parameter | Type | Description |
|---|---|---|
| from_chain | integer | Source chain ID |
| to_chain | integer | Destination chain ID |
| from_token | string | Source token address (use 0x0...0 for native tokens) |
| to_token | string | Destination token address |
| from_address | string | Sender wallet address |
| to_address | string | Receiver wallet address |
| amount | string | Input amount (in token smallest units) |
| slippage | integer | Slippage (50 = 0.5%) |
| affiliation | string | Referral code (optional) |

**Response Fields:**
- `request_id` - Quote ID
- `amount_out` - Output amount
- `fee` - Fee
- `min_receive` - Minimum receive amount
- `estimated_time` - Estimated time (seconds)
- `router_type` - Router type (swap/bridge/wrap/unwrap)
- `price_impact` - Price impact
- `tx` - Transaction data (to, value, data, gas)
- `approve` - Approval information (if needed)

---

### 5. Query Order Status

Query single order status by request_id.

**Endpoint:** `GET /order/{request_id}`

**Example:**
```
https://api.wheelx.fi/v1/order/0x1234...
```

**Response Fields:**
- `order_id` - Order ID
- `from_amount` / `to_amount` - Input/output amount
- `status` - Order status (Open/Filled/Failed/Refund)
- `open_tx_hash` - Opening transaction hash
- `fill_tx_hash` - Filling transaction hash
- `points` - Reward points

---

### 6. Query Historical Orders

Query wallet transaction history.

**Endpoint:** `GET /orders?address={wallet}&limit=10&offset=0`

**Parameters:**
| Parameter | Type | Description |
|---|---|---|
| address | array | Wallet address(es) |
| network | string | mainnet/testnet |
| limit | integer | Return count (1-50) |
| offset | integer | Offset |

---

## Usage Examples

### Query Holdings
When user says "Query assets for 0x...", call token-balances API.

### Query Chain Information
When user says "Which chains are supported?" or "View chain information", call chain-info API.

### Query Token Information
When user says "Search for USDC" or "Query token information", call token-info API.

### Get Quote
When user says "Cross-chain 1 ETH from Arbitrum to Base", call quote API.

### View Order
When user says "View order 0x1234...", call order API.

### View History
When user says "View my transaction history", call orders API.

---

## Important Notes

- **No transaction signing/sending** - This skill is only for queries and quotes
- All amounts are in **token smallest units** (e.g., ETH uses wei = 10^18)
- Quotes have time validity, need to refresh before actual transactions
- Supports EVM, Bitcoin, Solana cross-chain

---

## Related Links

- Documentation: https://docs.wheelx.fi
- API: https://api.wheelx.fi
