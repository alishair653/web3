import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { sendTransaction } from '../redux/action/walletActions';
import { ethers } from 'ethers';

const DemoTransaction = () => {
  const dispatch = useDispatch();
  const { isConnected, address } = useSelector(state => state.wallet);
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [isSending, setIsSending] = useState(false);

  const validateAddress = (address) => {
    try {
      return ethers.utils.isAddress(address);
    } catch (error) {
      return false;
    }
  };

  const handleSendTransaction = async (e) => {
    e.preventDefault();
    
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (!recipient || !amount) {
      alert('Please fill in all fields');
      return;
    }

    // Validate Ethereum address using ethers.js
    if (!validateAddress(recipient)) {
      alert('Please enter a valid Ethereum address');
      return;
    }

    // Validate amount
    if (isNaN(amount) || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setIsSending(true);
    try {
      await dispatch(sendTransaction(recipient, amount));
      setRecipient('');
      setAmount('');
    } catch (error) {
      console.error('Transaction failed:', error);
    } finally {
      setIsSending(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="card">
        <div className="card-body text-center">
          <i className="fa fa-wallet fa-3x text-muted mb-3"></i>
          <h5>Connect Your Wallet</h5>
          <p className="text-muted">Connect your MetaMask wallet to send transactions</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="mb-0">
          <i className="fa fa-paper-plane me-2"></i>
          Send Transaction
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSendTransaction}>
          <div className="mb-3">
            <label className="form-label">Recipient Address</label>
            <input
              type="text"
              className="form-control"
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              disabled={isSending}
            />
            <small className="text-muted">Enter a valid Ethereum address (0x followed by 40 hex characters)</small>
          </div>
          <div className="mb-3">
            <label className="form-label">Amount (ETH)</label>
            <input
              type="number"
              className="form-control"
              placeholder="0.001"
              step="0.001"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={isSending}
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isSending}
          >
            {isSending ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Sending Transaction...
              </>
            ) : (
              <>
                <i className="fa fa-paper-plane me-2"></i>
                Send Transaction
              </>
            )}
          </button>
        </form>
        
        <div className="mt-3 p-3 bg-light rounded">
          <small className="text-muted">
            <strong>Connected Address:</strong><br/>
            <code>{address}</code>
          </small>
        </div>
      </div>
    </div>
  );
};

export default DemoTransaction; 