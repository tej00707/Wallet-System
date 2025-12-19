import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getBalance, transfer } from "../api/api";

export default function Dashboard() {
  const [balance, setBalance] = useState(null);
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/signin");
      return;
    }

    async function fetchBalance() {
      try {
        const data = await getBalance(token);
        setBalance(data.balance);
      } catch {
        localStorage.removeItem("token");
        navigate("/signin");
      }
    }

    fetchBalance();
  }, [token, navigate]);

  async function handleTransfer(e) {
    e.preventDefault();
    setError("");

    try {
      await transfer(token, to, Number(amount));
      const data = await getBalance(token);
      setBalance(data.balance);
      setTo("");
      setAmount("");
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/signin");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-white p-6 rounded-lg"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-slate-800">
            Dashboard
          </h2>
          <button
            onClick={handleLogout}
            className="text-sm text-slate-600 hover:text-slate-900"
          >
            Logout
          </button>
        </div>

        <p className="text-lg text-slate-700 mb-4">
          Balance:{" "}
          <span className="font-semibold">₹{balance}</span>
        </p>

        {error && (
          <p className="text-sm text-red-600 mb-3">{error}</p>
        )}

        <form onSubmit={handleTransfer} className="space-y-4">
          <input
            type="text"
            placeholder="Send to (username)"
            className="w-full border border-slate-300 rounded px-3 py-2"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            className="w-full border border-slate-300 rounded px-3 py-2"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-slate-900 text-white py-2 rounded"
          >
            Send Money
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
