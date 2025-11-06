# Ethereum Crypto Wallet - Educational Project

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Ethers.js](https://img.shields.io/badge/Ethers.js-5.2-764ABC?style=for-the-badge&logo=ethereum&logoColor=white) ![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white)

## Автор

**Розробник:** Сергій Щербаков
**Email:** sergiyscherbakov@ukr.net
**Telegram:** @s_help_2010

### 💰 Підтримати розробку
Задонатити на каву USDT (BINANCE SMART CHAIN):
**`0xDFD0A23d2FEd7c1ab8A0F9A4a1F8386832B6f95A`**

---

## Project Description

This is an educational cryptocurrency wallet application built for learning blockchain development fundamentals. The project demonstrates interaction with the Ethereum blockchain using the ethers.js library, including wallet connection, balance checking, and transaction sending capabilities.

**Key Features:**
- Connect to Ethereum Sepolia testnet
- Display wallet balance in ETH
- Send ETH transactions
- Modern UI with multi-wallet support (ETH, ERC20, BTC tabs)

## Technologies Used

- **HTML5** - Page structure
- **CSS3** - Styling and layout (Flexbox)
- **JavaScript (ES6+)** - Application logic
- **Ethers.js v5.2** - Ethereum blockchain interaction library
- **Ethereum Sepolia Testnet** - Test network for development

## Project Structure

```
ДОМАШНЕ ЗАВДАННЯ/
├── Index.html              # Main HTML file with wallet UI
├── index.js                # JavaScript logic for wallet operations
├── styles.css              # CSS styles for the interface
├── images/                 # Image assets
│   ├── img001.jpg          # Background image
│   └── 1.jpg               # Additional images
├── .gitignore              # Git ignore rules
└── README.md               # This documentation
```

## Installation and Setup

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (to load ethers.js library from CDN)
- Basic understanding of Ethereum and blockchain concepts

### Steps to Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sergiyscherbakov/ethereum-wallet-lesson-26.git
   cd ethereum-wallet-lesson-26
   ```

2. **Open the application:**
   - Double-click on `Index.html`, or
   - Right-click → "Open with" → Choose your browser, or
   - Use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000

     # Node.js (with http-server)
     npx http-server
     ```
   - Navigate to `http://localhost:8000` in your browser

3. **The wallet will automatically connect** to Ethereum Sepolia testnet and display the balance

## How It Works

### Architecture Overview

```
┌─────────────┐
│  HTML UI    │  ← User Interface
└──────┬──────┘
       │
┌──────▼──────┐
│  index.js   │  ← Application Logic
└──────┬──────┘
       │
┌──────▼──────┐
│  ethers.js  │  ← Blockchain Library
└──────┬──────┘
       │
┌──────▼──────┐
│  Sepolia    │  ← Ethereum Testnet
│  Testnet    │
└─────────────┘
```

### Key Components

#### 1. HTML Structure (Index.html)

The interface includes:
- **Header** with wallet type tabs (ETH, ERC20, BTC)
- **Wallet Info** section displaying balance and account address
- **Send Form** with input fields for recipient address and amount
- **Send Button** to execute transactions

```html
<div class="wallet-container">
    <div class="wallet-info">
        <h2>Ethereum</h2>
        <p>Balance: <span id="ethBalance">4.250</span> ETH</p>
        <p>Account: <span id="ethAccount">0x...</span></p>
    </div>
    <div class="send-form">
        <input type="text" id="ethSendTo" placeholder="Receiver" />
        <input type="number" id="ethSendAmount" placeholder="Amount" />
        <button id="ethSendButton">Send</button>
    </div>
</div>
```

#### 2. JavaScript Logic (index.js)

**Configuration:**
```javascript
const userAddress = "0xC48dF47aa99AcD592iCdc972429153iFc58bfa1d";
const rpc = "https://ethereum-sepolia-rpc.publicnode.com";
const privateKey = "408cb6b92897658910e8028cd945747a19846f5aac8f8152677dbe02cb0ec913";
```

**Main Functions:**

##### `onConnect()` - Initialize Connection
```javascript
const onConnect = async () => {
  const provider = new ethers.providers.JsonRpcProvider(rpc);
  const signer = new ethers.Wallet(privateKey, provider);
  const network = await provider.getNetwork();

  ethData.provider = provider;
  ethData.signer = signer;
  ethData.userAddress = signer.address;
  ethData.chainId = network.chainId;

  prepareEthWrapper();
}
```

This function:
1. Creates a JSON RPC provider connection to Sepolia testnet
2. Initializes a wallet signer with the private key
3. Gets network information (chain ID)
4. Stores connection data in `ethData` object
5. Calls `prepareEthWrapper()` to display wallet info

##### `prepareEthWrapper()` - Display Wallet Information
```javascript
const prepareEthWrapper = async () => {
  ethAccount.textContent = ethData.userAddress;
  const balance = await ethData.provider.getBalance(ethData.userAddress);
  const balanceForUI = ethers.utils.formatUnits(balance, 18);
  ethBalance.textContent = Number(balanceForUI).toFixed(6);
}
```

This function:
1. Displays the wallet address in the UI
2. Fetches the current ETH balance from the blockchain
3. Converts balance from Wei to ETH (18 decimals)
4. Displays formatted balance (6 decimal places)

##### `onSendEth()` - Send ETH Transaction
```javascript
const onSendEth = async () => {
  const sendToValue = ethSendTo.value;
  const sendAmountValue = ethers.utils.parseUnits(ethSendAmount.value, 18);

  const tx = await ethData.signer.sendTransaction({
    to: sendToValue,
    value: sendAmountValue
  });

  console.log("Hash:", tx.hash);
  const result = await tx.wait();
  alert(`Sending ${ethSendAmount.value} ETH to ${sendToValue}`);

  prepareEthWrapper(); // Update balance
}
```

This function:
1. Gets recipient address and amount from input fields
2. Converts amount from ETH to Wei (smallest unit)
3. Creates and sends transaction using the signer
4. Logs transaction hash to console
5. Waits for transaction confirmation
6. Shows alert to user
7. Updates the displayed balance

#### 3. CSS Styling (styles.css)

**Key Design Features:**
- **Dark theme** (#1c1c1c background)
- **Purple accent colors** (#3d1c56, #5c2e7e, #8a6eb7)
- **Background image** (images/img001.jpg) with cover sizing
- **Flexbox layout** for responsive design
- **Centered wallet container** (400px width)
- **Active tab highlighting**

```css
body {
    background-color: #1c1c1c;
    background-image: url('images/img001.jpg');
    display: flex;
    flex-direction: column;
    align-items: center;
}

.wallet-container {
    background-color: #3d1c56;
    width: 400px;
    margin-top: 20vh;
    border-radius: 10px;
    padding: 20px;
}
```

## Code Flow Diagram

```
Page Load
    ↓
onConnect() called automatically
    ↓
Create Provider (RPC connection)
    ↓
Create Signer (with private key)
    ↓
Get Network Info
    ↓
prepareEthWrapper()
    ↓
Display Address + Fetch Balance
    ↓
Display Balance in UI
    ↓
[User clicks Send Button]
    ↓
onSendEth() triggered
    ↓
Parse inputs (address, amount)
    ↓
Create transaction object
    ↓
Send transaction
    ↓
Wait for confirmation
    ↓
Update balance
```

## Important Concepts

### 1. Ethers.js Provider
The **provider** is a read-only connection to the blockchain. It allows you to:
- Query blockchain data (balances, transactions, blocks)
- Listen to events
- Call view/pure functions on smart contracts

### 2. Ethers.js Signer
The **signer** is a provider with write access using a private key. It allows you to:
- Send transactions
- Sign messages
- Interact with smart contracts (state-changing functions)

### 3. Wei and ETH Conversion
- **Wei** is the smallest unit of Ether (1 ETH = 10^18 Wei)
- `ethers.utils.parseUnits(value, 18)` - converts ETH to Wei
- `ethers.utils.formatUnits(value, 18)` - converts Wei to ETH

### 4. Sepolia Testnet
Sepolia is a test network where:
- ETH has no real value
- Used for testing and development
- Faucets provide free test ETH

## Security Warnings ⚠️

### CRITICAL SECURITY NOTES:

1. **NEVER use real private keys in frontend code**
   - The private key in this project is for TESTING ONLY
   - Real applications should use wallet connectors (MetaMask, WalletConnect)
   - Never commit private keys to version control

2. **This is for EDUCATIONAL purposes only**
   - Only use test networks (Sepolia, Goerli, Mumbai)
   - Only use wallets with test funds
   - Do not deploy with hardcoded private keys

3. **Production Best Practices:**
   - Use browser wallet extensions (MetaMask, Coinbase Wallet)
   - Implement wallet connection libraries (Web3Modal, RainbowKit)
   - Never expose private keys in client-side code
   - Use hardware wallets for significant amounts
   - Implement proper key management solutions

## Getting Test ETH

To test this application, you need Sepolia testnet ETH:

1. **Sepolia Faucets:**
   - [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
   - [Infura Sepolia Faucet](https://www.infura.io/faucet/sepolia)
   - [QuickNode Faucet](https://faucet.quicknode.com/ethereum/sepolia)

2. **Steps:**
   - Copy your wallet address from the app
   - Visit a faucet website
   - Paste your address
   - Request test ETH (usually 0.5 - 1 ETH per request)
   - Wait a few minutes for the transaction to confirm

## Customization Guide

### Change RPC Provider

Replace the RPC URL in `index.js`:
```javascript
// Current: Public Sepolia node
const rpc = "https://ethereum-sepolia-rpc.publicnode.com";

// Alternative providers:
// Alchemy (requires API key)
const rpc = "https://eth-sepolia.g.alchemy.com/v2/YOUR-API-KEY";

// Infura (requires API key)
const rpc = "https://sepolia.infura.io/v3/YOUR-API-KEY";
```

### Change Network

To use a different network, update RPC URL and chain ID:

```javascript
// Ethereum Mainnet (NEVER use real private keys!)
const rpc = "https://ethereum-rpc.publicnode.com";
// Chain ID: 1

// Polygon Mumbai Testnet
const rpc = "https://rpc-mumbai.maticvigil.com";
// Chain ID: 80001
```

### Customize Styling

Edit `styles.css` to change colors, layout, or fonts:

```css
/* Change color scheme */
body {
    background-color: #your-color;
}

.wallet-container {
    background-color: #your-color;
}

/* Change font */
body {
    font-family: 'Your Font', sans-serif;
}

/* Change container size */
.wallet-container {
    width: 500px; /* Adjust width */
}
```

### Add More Wallet Types

The UI has tabs for ETH, ERC20, and BTC. To implement them:

1. Add click handlers for each tab in `index.js`
2. Create separate functions for each wallet type
3. Update the display based on active tab

## Extending the Project

### Suggested Improvements:

1. **Add ERC20 Token Support**
   - Display token balances
   - Send token transactions
   - Add token contract addresses

2. **Transaction History**
   - Fetch past transactions
   - Display in a list
   - Show transaction details

3. **MetaMask Integration**
   - Replace private key with MetaMask connection
   - Use `window.ethereum` provider
   - Request account access

4. **QR Code Support**
   - Generate QR code for wallet address
   - Scan QR codes for recipient addresses

5. **Multi-language Support**
   - Add Ukrainian/English toggle
   - Translate all UI elements

6. **Error Handling**
   - Add try-catch blocks
   - Display user-friendly error messages
   - Validate inputs before sending

7. **Gas Estimation**
   - Show estimated transaction fees
   - Allow custom gas price settings

## Troubleshooting

### Issue: Balance shows 0.000000
**Solution:** Make sure you have test ETH from a faucet

### Issue: Transaction fails
**Possible causes:**
- Insufficient balance (need ETH for gas fees)
- Invalid recipient address
- Network congestion
**Solution:** Check console for error messages, verify inputs

### Issue: Page doesn't load
**Solution:** Check browser console for errors, ensure internet connection

### Issue: ethers.js not loading
**Solution:** Check CDN link in Index.html, try alternative CDN:
```html
<script src="https://cdn.jsdelivr.net/npm/ethers@5.2.0/dist/ethers.umd.min.js"></script>
```

## Learning Resources

### Ethers.js Documentation
- [Official Ethers.js Docs](https://docs.ethers.io/v5/)
- [Ethers.js GitHub](https://github.com/ethers-io/ethers.js/)

### Ethereum Development
- [Ethereum.org](https://ethereum.org/en/developers/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Remix IDE](https://remix.ethereum.org/)

### Web3 Development
- [Web3.js vs Ethers.js](https://moralis.io/web3-js-vs-ethers-js-guide-to-eth-javascript-libraries/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [WalletConnect](https://walletconnect.com/)

### Testing Networks
- [Sepolia Testnet](https://sepolia.dev/)
- [Ethereum Testnets](https://ethereum.org/en/developers/docs/networks/#ethereum-testnets)

## Technical Details

### Dependencies
- **ethers.js v5.2** - Loaded from CDN
  - No npm installation required
  - Loaded via `<script>` tag in HTML

### Browser Compatibility
- Chrome 90+ ✅
- Firefox 88+ ✅
- Edge 90+ ✅
- Safari 14+ ✅
- Opera 76+ ✅

### Network Requirements
- **RPC Endpoint:** https://ethereum-sepolia-rpc.publicnode.com
- **Chain ID:** 11155111 (Sepolia)
- **Currency Symbol:** ETH
- **Block Explorer:** https://sepolia.etherscan.io/

## Code Comments Explained

The code includes detailed Ukrainian comments. Here's what they mean:

```javascript
// "Ініціалізація асинхронної функції prepareEthWrapper, яка не повертає значення"
// Translation: Initializing async function prepareEthWrapper that doesn't return a value

// "Встановлення вмісту тексту елемента ethAccount за допомогою адреси користувача"
// Translation: Setting the text content of ethAccount element using user address

// "Отримання балансу Ethereum за адресою користувача асинхронно"
// Translation: Getting Ethereum balance for user address asynchronously

// "Форматування балансу для відображення в інтерфейсі користувача"
// Translation: Formatting balance for display in user interface
```

## File Descriptions

| File | Purpose | Size |
|------|---------|------|
| `Index.html` | Main page structure and UI elements | ~1.4 KB |
| `index.js` | Wallet logic and blockchain interactions | ~2.9 KB |
| `styles.css` | Visual styling and layout | ~1.4 KB |
| `images/img001.jpg` | Background image for UI | Variable |

## Version History

- **v1.0** - Initial release
  - Basic wallet functionality
  - Send ETH transactions
  - Display balance and address
  - Connect to Sepolia testnet

## Future Enhancements

- [ ] Add MetaMask integration
- [ ] Implement ERC20 token support
- [ ] Add transaction history
- [ ] QR code scanner for addresses
- [ ] Multi-language support (EN/UA)
- [ ] Gas price estimation
- [ ] Network switcher (Sepolia/Goerli/Mumbai)
- [ ] Transaction status notifications
- [ ] Wallet address validation
- [ ] Amount validation
- [ ] Responsive mobile design

## Contributing

This is an educational project. Suggestions and improvements are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - Free to use for educational purposes

---

**Disclaimer:** This is an educational project for learning blockchain development. Never use it with real funds or real private keys. Always use testnet networks and test funds for development and learning purposes.
