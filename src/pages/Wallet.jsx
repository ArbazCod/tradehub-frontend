import { useEffect, useState } from "react";

import WalletBalanceCard from "../components/wallet/WalletBalanceCard";
import TransactionHistoryTable from "../components/wallet/TransactionHistoryTable";
import AddMoneyModal from "../components/wallet/AddMoneyModal";

import {
  getWallet,
  getWalletHistory,
} from "../services/walletService";

function Wallet() {
  const [wallet, setWallet] =
    useState(null);

  const [history, setHistory] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [showModal, setShowModal] =
    useState(false);

  useEffect(() => {
    fetchWalletData();
  }, []);

  const fetchWalletData = async () => {
    try {
      setLoading(true);

      const walletRes =
        await getWallet();

      const historyRes =
        await getWalletHistory();

      setWallet(walletRes.data);

      setHistory(
        historyRes.transactions ||
          historyRes.data ||
          []
      );
    } catch (error) {
      console.error(
        "Wallet Error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-slate-900 text-lg">
          Loading Wallet...
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Wallet
          </h1>

          <p className="text-slate-600 mt-1">
            Manage your trading funds
          </p>
        </div>

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition"
        >
          Add Money
        </button>
      </div>

      {/* Balance */}

      <WalletBalanceCard
        balance={wallet?.balance || 0}
        totalCredits={wallet?.totalCredits || 0}
        totalDebits={wallet?.totalDebits || 0}
        transactionCount={wallet?.transactionCount || 0}
      />

      {/* History */}

      <TransactionHistoryTable
        transactions={history}
      />

      {/* Add Money Modal */}

      <AddMoneyModal
        isOpen={showModal}
        onClose={() =>
          setShowModal(false)
        }
        onSuccess={
          fetchWalletData
        }
      />
    </div>
  );
}

export default Wallet;