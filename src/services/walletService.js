import { ethers } from 'ethers';

class WalletService {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.isInitialized = false;
  }

  // Check if MetaMask is installed
  isMetaMaskInstalled() {
    return typeof window.ethereum !== 'undefined' && window.ethereum.isMetaMask;
  }

  // Validate and normalize Ethereum address
  validateAddress(address) {
    try {
      if (!address) return null;
      
      // Check if it's a valid address format
      if (!ethers.utils.isAddress(address)) {
        throw new Error('Invalid Ethereum address format');
      }
      
      // Get checksum address (normalized)
      return ethers.utils.getAddress(address);
    } catch (error) {
      throw new Error(`Invalid address: ${error.message}`);
    }
  }

  // Initialize provider and signer
  async initialize() {
    if (!this.isMetaMaskInstalled()) {
      throw new Error('MetaMask is not installed. Please install MetaMask to use this feature.');
    }

    try {
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      this.provider = new ethers.providers.Web3Provider(window.ethereum);
      this.signer = this.provider.getSigner();
      this.isInitialized = true;

      return true;
    } catch (error) {
      throw new Error('Failed to connect to MetaMask: ' + error.message);
    }
  }

  // Get current account
  async getAccount() {
    if (!this.isInitialized) {
      await this.initialize();
    }
    
    const accounts = await this.provider.listAccounts();
    const address = accounts[0];
    return address ? this.validateAddress(address) : null;
  }

  // Get network information
  async getNetwork() {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const network = await this.provider.getNetwork();
    const chainId = network.chainId;
    
    let networkName = 'Unknown';
    switch (chainId) {
      case 1:
        networkName = 'Ethereum Mainnet';
        break;
      case 137:
        networkName = 'Polygon';
        break;
      case 56:
        networkName = 'BSC';
        break;
      case 11155111:
        networkName = 'Sepolia Testnet';
        break;
      case 80001:
        networkName = 'Mumbai Testnet';
        break;
      default:
        networkName = `Chain ID: ${chainId}`;
    }

    return {
      chainId,
      network: networkName,
      name: network.name
    };
  }

  // Get account balance
  async getBalance(address) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const normalizedAddress = this.validateAddress(address);
    const balance = await this.provider.getBalance(normalizedAddress);
    return ethers.utils.formatEther(balance);
  }

  // Send transaction
  async sendTransaction(to, amount, gasLimit = 21000) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // Validate and normalize the recipient address
    const normalizedTo = this.validateAddress(to);

    const tx = {
      to: normalizedTo,
      value: ethers.utils.parseEther(amount.toString()),
      gasLimit
    };

    const transaction = await this.signer.sendTransaction(tx);
    return transaction;
  }

  // Wait for transaction confirmation
  async waitForTransaction(hash, confirmations = 1) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const receipt = await this.provider.waitForTransaction(hash, confirmations);
    return receipt;
  }

  // Get transaction status
  async getTransactionStatus(hash) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const tx = await this.provider.getTransaction(hash);
    const receipt = await this.provider.getTransactionReceipt(hash);
    
    return {
      hash,
      status: receipt ? (receipt.status === 1 ? 'confirmed' : 'failed') : 'pending',
      confirmations: receipt ? receipt.confirmations : 0,
      gasUsed: receipt ? receipt.gasUsed.toString() : null,
      blockNumber: receipt ? receipt.blockNumber : null
    };
  }

  // Listen for account changes
  onAccountsChanged(callback) {
    if (this.isInitialized && window.ethereum) {
      window.ethereum.on('accountsChanged', callback);
    }
  }

  // Listen for network changes
  onChainChanged(callback) {
    if (this.isInitialized && window.ethereum) {
      window.ethereum.on('chainChanged', callback);
    }
  }

  // Remove listeners
  removeListeners() {
    if (window.ethereum) {
      window.ethereum.removeAllListeners('accountsChanged');
      window.ethereum.removeAllListeners('chainChanged');
    }
  }

  // Disconnect
  disconnect() {
    this.removeListeners();
    this.provider = null;
    this.signer = null;
    this.isInitialized = false;
  }
}

export default new WalletService(); 