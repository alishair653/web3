import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { connectWallet, disconnectWallet, refreshWalletData } from '../redux/action/walletActions';
import toast from 'react-hot-toast';

const WalletConnect = () => {
  const dispatch = useDispatch();
  const { 
    isConnected, 
    address, 
    network, 
    balance, 
    isConnecting, 
    error,
    pendingTransactions 
  } = useSelector(state => state.wallet);

  useEffect(() => {
    // Refresh wallet data on component mount
    if (isConnected) {
      dispatch(refreshWalletData());
    }
  }, [dispatch, isConnected]);

  const handleConnect = () => {
    dispatch(connectWallet());
  };

  const handleDisconnect = () => {
    dispatch(disconnectWallet());
  };

  const formatAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const getNetworkIcon = (networkName) => {
    if (networkName.includes('Ethereum')) return '🔵';
    if (networkName.includes('Polygon')) return '🟣';
    if (networkName.includes('BSC')) return '🟡';
    if (networkName.includes('Testnet')) return '🧪';
    return '🌐';
  };

  const getNetworkColor = (networkName) => {
    if (networkName.includes('Ethereum')) return 'text-primary';
    if (networkName.includes('Polygon')) return 'text-success';
    if (networkName.includes('BSC')) return 'text-warning';
    if (networkName.includes('Testnet')) return 'text-info';
    return 'text-secondary';
  };

  if (isConnecting) {
    return (
      <div className="btn btn-outline-primary disabled">
        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        Connecting...
      </div>
    );
  }

  if (isConnected) {
    return (
      <div className="dropdown">
        <button 
          className="btn btn-outline-success dropdown-toggle" 
          type="button" 
          data-bs-toggle="dropdown" 
          aria-expanded="false"
        >
          <i className="fa fa-wallet me-2"></i>
          {formatAddress(address)}
          {pendingTransactions.length > 0 && (
            <span className="badge bg-warning text-dark ms-2">
              {pendingTransactions.length}
            </span>
          )}
        </button>
        <ul className="dropdown-menu dropdown-menu-end">
          <li>
            <div className="dropdown-item-text">
              <small className="text-muted">Address</small><br/>
              <code className="small">{address}</code>
            </div>
          </li>
          <li><hr className="dropdown-divider" /></li>
          <li>
            <div className="dropdown-item-text">
              <small className="text-muted">Network</small><br/>
              <span className={getNetworkColor(network)}>
                {getNetworkIcon(network)} {network}
              </span>
            </div>
          </li>
          <li><hr className="dropdown-divider" /></li>
          <li>
            <div className="dropdown-item-text">
              <small className="text-muted">Balance</small><br/>
              <strong>{parseFloat(balance).toFixed(4)} ETH</strong>
            </div>
          </li>
          <li><hr className="dropdown-divider" /></li>
          <li>
            <button 
              className="dropdown-item text-danger" 
              onClick={handleDisconnect}
            >
              <i className="fa fa-sign-out me-2"></i>
              Disconnect Wallet
            </button>
          </li>
        </ul>
      </div>
    );
  }

  return (
    <button 
      className="btn btn-outline-primary" 
      onClick={handleConnect}
      title="Connect MetaMask Wallet"
    >
      <i className="fa fa-wallet me-2"></i>
      Connect Wallet
    </button>
  );
};

export default WalletConnect; 