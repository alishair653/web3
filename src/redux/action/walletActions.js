import { 
  setConnecting, 
  setConnected, 
  setDisconnected, 
  updateNetwork, 
  updateBalance, 
  setError,
  addPendingTransaction,
  removePendingTransaction,
  addTransactionToHistory
} from '../reducer/walletReducer';
import walletService from '../../services/walletService';
import toast from 'react-hot-toast';

// Connect wallet
export const connectWallet = () => async (dispatch) => {
  try {
    dispatch(setConnecting(true));
    
    await walletService.initialize();
    const address = await walletService.getAccount();
    const network = await walletService.getNetwork();
    const balance = await walletService.getBalance(address);

    dispatch(setConnected({
      address,
      network: network.network,
      chainId: network.chainId,
      balance
    }));

    // Set up listeners
    walletService.onAccountsChanged((accounts) => {
      if (accounts.length === 0) {
        dispatch(disconnectWallet());
      } else {
        dispatch(updateAccount(accounts[0]));
      }
    });

    walletService.onChainChanged((chainId) => {
      dispatch(updateChain(parseInt(chainId, 16)));
    });

    toast.success('Wallet connected successfully!');
  } catch (error) {
    dispatch(setError(error.message));
    toast.error(error.message);
  }
};

// Disconnect wallet
export const disconnectWallet = () => async (dispatch) => {
  try {
    walletService.disconnect();
    dispatch(setDisconnected());
    toast.success('Wallet disconnected');
  } catch (error) {
    console.error('Error disconnecting wallet:', error);
  }
};

// Update account when changed
export const updateAccount = (address) => async (dispatch) => {
  try {
    const balance = await walletService.getBalance(address);
    const network = await walletService.getNetwork();
    
    dispatch(setConnected({
      address,
      network: network.network,
      chainId: network.chainId,
      balance
    }));
    
    toast.success('Account updated');
  } catch (error) {
    dispatch(setError(error.message));
  }
};

// Update chain when network changes
export const updateChain = (chainId) => async (dispatch) => {
  try {
    const network = await walletService.getNetwork();
    dispatch(updateNetwork({
      network: network.network,
      chainId: network.chainId
    }));
    
    toast.success(`Switched to ${network.network}`);
  } catch (error) {
    dispatch(setError(error.message));
  }
};

// Send transaction
export const sendTransaction = (to, amount) => async (dispatch, getState) => {
  try {
    const { wallet } = getState();
    
    if (!wallet.isConnected) {
      throw new Error('Please connect your wallet first');
    }

    toast.loading('Confirming transaction in wallet...', { id: 'transaction' });
    
    const transaction = await walletService.sendTransaction(to, amount);
    
    // Add to pending transactions
    dispatch(addPendingTransaction({
      hash: transaction.hash,
      to,
      amount,
      timestamp: Date.now(),
      status: 'pending'
    }));

    toast.success('Transaction sent! Waiting for confirmation...', { id: 'transaction' });

    // Wait for confirmation
    const receipt = await walletService.waitForTransaction(transaction.hash);
    
    if (receipt.status === 1) {
      dispatch(removePendingTransaction(transaction.hash));
      dispatch(addTransactionToHistory({
        hash: transaction.hash,
        to,
        amount,
        timestamp: Date.now(),
        status: 'confirmed',
        gasUsed: receipt.gasUsed.toString(),
        blockNumber: receipt.blockNumber
      }));
      
      // Update balance
      const newBalance = await walletService.getBalance(wallet.address);
      dispatch(updateBalance(newBalance));
      
      toast.success('Transaction confirmed!', { id: 'transaction' });
    } else {
      dispatch(removePendingTransaction(transaction.hash));
      toast.error('Transaction failed!', { id: 'transaction' });
    }

  } catch (error) {
    dispatch(setError(error.message));
    toast.error(error.message, { id: 'transaction' });
  }
};

// Check transaction status
export const checkTransactionStatus = (hash) => async (dispatch) => {
  try {
    const status = await walletService.getTransactionStatus(hash);
    
    if (status.status === 'confirmed') {
      dispatch(removePendingTransaction(hash));
      dispatch(addTransactionToHistory({
        hash: status.hash,
        timestamp: Date.now(),
        status: 'confirmed',
        gasUsed: status.gasUsed,
        blockNumber: status.blockNumber
      }));
      
      toast.success('Transaction confirmed!');
    } else if (status.status === 'failed') {
      dispatch(removePendingTransaction(hash));
      toast.error('Transaction failed!');
    }
    
    return status;
  } catch (error) {
    console.error('Error checking transaction status:', error);
  }
};

// Refresh wallet data
export const refreshWalletData = () => async (dispatch, getState) => {
  try {
    const { wallet } = getState();
    
    if (!wallet.isConnected || !wallet.address) {
      return;
    }

    const balance = await walletService.getBalance(wallet.address);
    const network = await walletService.getNetwork();
    
    dispatch(updateBalance(balance));
    dispatch(updateNetwork({
      network: network.network,
      chainId: network.chainId
    }));
  } catch (error) {
    console.error('Error refreshing wallet data:', error);
  }
}; 