# WheelX Skill Usage Examples

## Quick Start

Use this skill when users need to query WheelX related information.

---

## Example Conversations

### 1. Query Wallet Assets

**User:** "Query assets for 0x69Efcb7710de973BE4aCf86600ec6044fa9D6eF3"

**Action:** Call token-balances API

```bash
curl "https://api.wheelx.fi/v1/token-balances?address=0x69Efcb7710de973BE4aCf86600ec6044fa9D6eF3"
```

---

### 2. Get Cross-chain Quote

**User:** "How much does it cost to cross 1 ETH from Arbitrum to Base?"

**Action:** Call quote API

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

**Response Example:**
```json
{
  "request_id": "0x...",
  "amount_out": "0.98",
  "fee": "0.002",
  "min_receive": "0.97",
  "estimated_time": 180,
  "router_type": "bridge",
  "tx": {
    "to": "0x...",
    "value": "1000000000000000000",
    "data": "0x..."
  }
}
```

---

### 3. View Order Status

**User:** "View status of order 0xabc123..."

**Action:** Call order API

```bash
curl "https://api.wheelx.fi/v1/order/0xabc123..."
```

---

### 4. View Transaction History

**User:** "View my transaction history"

**Action:** Call orders API

```bash
curl "https://api.wheelx.fi/v1/orders?address=0x69Efcb7710de973BE4aCf86600ec6044fa9D6eF3&limit=10"
```

---

## Common Chain ID Reference

| Chain | Chain ID |
|---|---|
| Ethereum | 1 |
| BSC | 56 |
| Polygon | 137 |
| Arbitrum | 42161 |
| Optimism | 10 |
| Base | 8453 |
| Mantle | 5000 |
| Avalanche | 43114 |
| Blast | 81457 |
| Monad/Plasma | 143 |
| Sonic | 146 |
| Flare | 14 |

---

## Important Notes

1. **Amount Units** - API uses token smallest units (e.g., ETH uses wei = 10^18)
2. **Quote Validity** - Quotes typically have 30-60 second validity
3. **No Signing Required** - This skill only queries, does not include transaction sending
