import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { checkTransactionStatus } from '../redux/action/walletActions';

const TransactionStatus = () => {
  const dispatch = useDispatch();
  const { pendingTransactions, transactionHistory } = useSelector(state => state.wallet);

  useEffect(() => {
    // Check status of pending transactions every 10 seconds
    const interval = setInterval(() => {
      pendingTransactions.forEach(tx => {
        dispatch(checkTransactionStatus(tx.hash));
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [dispatch, pendingTransactions]);

  const formatHash = (hash) => {
    if (!hash) return '';
    return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <span className="spinner-border spinner-border-sm text-warning me-2" role="status"></span>;
      case 'confirmed':
        return <i className="fa fa-check-circle text-success me-2"></i>;
      case 'failed':
        return <i className="fa fa-times-circle text-danger me-2"></i>;
      default:
        return <i className="fa fa-question-circle text-secondary me-2"></i>;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'text-warning';
      case 'confirmed':
        return 'text-success';
      case 'failed':
        return 'text-danger';
      default:
        return 'text-secondary';
    }
  };

  if (pendingTransactions.length === 0 && transactionHistory.length === 0) {
    return null;
  }

  return (
    <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1050 }}>
      <div className="card" style={{ width: '350px', maxHeight: '400px' }}>
        <div className="card-header d-flex justify-content-between align-items-center">
          <h6 className="mb-0">
            <i className="fa fa-exchange me-2"></i>
            Transactions
          </h6>
          {pendingTransactions.length > 0 && (
            <span className="badge bg-warning text-dark">
              {pendingTransactions.length} Pending
            </span>
          )}
        </div>
        <div className="card-body p-0" style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {/* Pending Transactions */}
          {pendingTransactions.length > 0 && (
            <div className="p-3 border-bottom">
              <h6 className="text-warning mb-2">
                <i className="fa fa-clock me-2"></i>
                Pending Transactions
              </h6>
              {pendingTransactions.map((tx, index) => (
                <div key={tx.hash} className="mb-2 p-2 bg-light rounded">
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">To: {formatHash(tx.to)}</small>
                    <small className="text-muted">{tx.amount} ETH</small>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-1">
                    <code className="small">{formatHash(tx.hash)}</code>
                    {getStatusIcon(tx.status)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Transaction History */}
          {transactionHistory.length > 0 && (
            <div className="p-3">
              <h6 className="text-success mb-2">
                <i className="fa fa-history me-2"></i>
                Recent Transactions
              </h6>
              {transactionHistory.slice(0, 5).map((tx, index) => (
                <div key={tx.hash} className="mb-2 p-2 border rounded">
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">To: {formatHash(tx.to)}</small>
                    <small className="text-muted">{tx.amount} ETH</small>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-1">
                    <code className="small">{formatHash(tx.hash)}</code>
                    <span className={getStatusColor(tx.status)}>
                      {getStatusIcon(tx.status)}
                      {tx.status}
                    </span>
                  </div>
                  {tx.blockNumber && (
                    <small className="text-muted">
                      Block: {tx.blockNumber} | Gas: {tx.gasUsed}
                    </small>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionStatus; 