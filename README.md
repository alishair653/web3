# 🛒 React E-commerce with Blockchain Integration

A modern e-commerce platform built with React, Redux, and Node.js, featuring comprehensive blockchain wallet integration for seamless cryptocurrency transactions.

## ✨ Features

### 🛍️ E-commerce Features
- **Product Catalog**: Browse and search products
- **Shopping Cart**: Add/remove items with real-time updates
- **User Authentication**: Login/Register system
- **Order Management**: Complete checkout process
- **Responsive Design**: Mobile-friendly interface

### 🔗 Blockchain Features
- **MetaMask Integration**: Connect/disconnect wallet seamlessly
- **Multi-Network Support**: Ethereum, Polygon, BSC, and testnets
- **Real-time Network Detection**: Automatic UI updates on network changes
- **Transaction Management**: Send and track cryptocurrency transactions
- **Wallet Balance Display**: Real-time balance updates
- **Transaction History**: Complete transaction tracking with status
- **UI State Synchronization**: Loading states, success messages, error handling

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MetaMask browser extension
- Git

### Installation

1. **Clone the project**
```bash
git clone https://dredsoft-admin@bitbucket.org/dredsoft/ecommerce.git
```

2. **Navigate to project directory**
```bash
cd ecommerce
```

3. **Install dependencies**
```bash
npm install

# If you encounter peer dependency issues, use:
npm install react-material-ui-carousel --save --legacy-peer-deps
```

4. **Start the development server**
```bash
npm start
```

5. **Open your browser**
```
http://localhost:3000
```

## 🔗 Blockchain Wallet Setup

### 1. Install MetaMask
- Download [MetaMask](https://metamask.io/) browser extension
- Create a new wallet or import existing one
- Switch to a testnet for testing (Sepolia/Mumbai)

### 2. Connect Wallet
- Click "Connect Wallet" in the navbar
- Approve the connection request in MetaMask
- View your wallet address and balance

### 3. Test Transactions
- Use the demo transaction form on the home page
- Send test transactions to verify functionality
- Monitor transaction status in real-time

## 🧪 Testing Guide

### Wallet Connection Test
1. Click "Connect Wallet" button
2. Approve MetaMask connection
3. Verify address display in navbar
4. Check wallet details in dropdown

### Network Switching Test
1. Switch networks in MetaMask:
   - Ethereum Mainnet → Sepolia Testnet
   - Sepolia → Mumbai Testnet
   - Mumbai → Polygon
2. Verify UI updates automatically
3. Check network icons and balance updates

### Transaction Test
1. Fill transaction form with test address:
   ```
   0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6
   ```
2. Enter amount: `0.001` ETH
3. Click "Send Transaction"
4. Approve in MetaMask
5. Monitor transaction status

## 🏗️ Project Structure

```
ecommerce/
├── api/                    # Backend API
│   ├── controllers/       # API controllers
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   └── server.js         # Express server
├── src/
│   ├── components/       # React components
│   │   ├── WalletConnect.jsx      # Wallet connection
│   │   ├── TransactionStatus.jsx  # Transaction monitoring
│   │   └── DemoTransaction.jsx    # Test transaction form
│   ├── pages/            # Page components
│   ├── redux/            # State management
│   │   ├── action/       # Redux actions
│   │   ├── reducer/      # Redux reducers
│   │   └── store.js      # Redux store
│   ├── services/         # External services
│   │   └── walletService.js  # Blockchain interactions
│   └── index.js          # App entry point
└── package.json
```

## 🔧 Key Technologies

### Frontend
- **React 18** - UI framework
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Bootstrap** - Styling
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM

### Blockchain
- **Ethers.js** - Ethereum interactions
- **MetaMask** - Wallet provider
- **Web3** - Blockchain utilities

## 🌐 Supported Networks

| Network | Chain ID | Status |
|---------|----------|--------|
| Ethereum Mainnet | 1 | ✅ Supported |
| Polygon | 137 | ✅ Supported |
| BSC | 56 | ✅ Supported |
| Sepolia Testnet | 11155111 | ✅ Supported |
| Mumbai Testnet | 80001 | ✅ Supported |

## 🔒 Security Features

- **No Private Key Storage**: Keys never leave MetaMask
- **User Approval**: All transactions require user confirmation
- **Address Validation**: Ethereum address format checking
- **Network Validation**: Supported network verification
- **Error Handling**: Comprehensive error management

## 📱 UI Features

### Connection States
- **Disconnected**: "Connect Wallet" button
- **Connecting**: Loading spinner with "Connecting..." text
- **Connected**: Wallet address with dropdown menu

### Transaction States
- **Pending**: Loading spinner with transaction hash
- **Confirmed**: Success icon with confirmation details
- **Failed**: Error icon with failure message

### Visual Feedback
- **Loading Spinners**: During all async operations
- **Toast Notifications**: Success, error, and status messages
- **Color-coded Status**: Different colors for different states
- **Network Icons**: Visual indicators for networks

## 🐛 Troubleshooting

### Common Issues

**MetaMask not detected**
- Install MetaMask extension
- Refresh browser
- Ensure MetaMask is unlocked

**Network not supported**
- Switch to supported testnet
- Check network configuration
- Verify chain ID

**Transaction fails**
- Check wallet balance
- Verify gas fees
- Ensure sufficient funds

**UI not updating**
- Refresh browser
- Check console errors
- Verify Redux state

## 📚 Documentation

For detailed blockchain implementation documentation, see:
- [Blockchain Implementation Guide](./BLOCKCHAIN_IMPLEMENTATION.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the troubleshooting section
- Review the blockchain documentation
- Open an issue on the repository

---

**Happy Shopping with Crypto! 🚀💎**
