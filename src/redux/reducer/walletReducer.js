import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isConnected: false,
  address: null,
  network: null,
  chainId: null,
  balance: null,
  isConnecting: false,
  error: null,
  pendingTransactions: [],
  transactionHistory: []
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setConnecting: (state, action) => {
      state.isConnecting = action.payload;
      state.error = null;
    },
    setConnected: (state, action) => {
      state.isConnected = true;
      state.isConnecting = false;
      state.address = action.payload.address;
      state.network = action.payload.network;
      state.chainId = action.payload.chainId;
      state.balance = action.payload.balance;
      state.error = null;
    },
    setDisconnected: (state) => {
      state.isConnected = false;
      state.address = null;
      state.network = null;
      state.chainId = null;
      state.balance = null;
      state.error = null;
    },
    updateNetwork: (state, action) => {
      state.network = action.payload.network;
      state.chainId = action.payload.chainId;
    },
    updateBalance: (state, action) => {
      state.balance = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isConnecting = false;
    },
    addPendingTransaction: (state, action) => {
      state.pendingTransactions.push(action.payload);
    },
    removePendingTransaction: (state, action) => {
      state.pendingTransactions = state.pendingTransactions.filter(
        tx => tx.hash !== action.payload
      );
    },
    addTransactionToHistory: (state, action) => {
      state.transactionHistory.unshift(action.payload);
    }
  }
});

export const {
  setConnecting,
  setConnected,
  setDisconnected,
  updateNetwork,
  updateBalance,
  setError,
  addPendingTransaction,
  removePendingTransaction,
  addTransactionToHistory
} = walletSlice.actions;

export default walletSlice.reducer; 