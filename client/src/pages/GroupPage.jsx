import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";
import AddExpenseModal from "../components/AddExpenseModal";

export default function GroupPage() {
  const { id } = useParams();

  const [participants, setParticipants] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [balances, setBalances] = useState(null);
  const [name, setName] = useState("");
  const [showModal, setShowModal] = useState(false);

  const load = async () => {
    const g = await api.get("/groups");
    const group = g.data.find(x => x._id === id);
    setParticipants(group.participants);

    const e = await api.get(`/groups/${id}/expenses`);
    setExpenses(e.data);

    const b = await api.get(`/groups/${id}/balances`);
    setBalances(b.data);
  };

  useEffect(() => { load(); }, []);

  const addParticipant = async () => {
    if (!name) return;
    await api.post(`/groups/${id}/participants`, { name });
    setName("");
    load();
  };

  const removeParticipant = async (pid) => {
    await api.delete(`/participants/${pid}`);
    load();
  };

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-8">

      {/* Participants */}
      <div className="bg-white shadow rounded-xl p-5">
        <h2 className="text-lg font-semibold mb-3">Participants</h2>

        <div className="flex gap-2 mb-4">
          <input
            className="border rounded px-3 py-2 flex-1"
            placeholder="Participant name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <button
            onClick={addParticipant}
            className="bg-blue-600 text-white px-4 rounded">
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {participants.map(p => (
            <div
              key={p._id}
              className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full"
            >
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: p.color || "#60a5fa" }}
              />
              <span>{p.name}</span>
              <button
                className="text-red-500 text-sm"
                onClick={() => removeParticipant(p._id)}>
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Expenses */}
      <div className="bg-white shadow rounded-xl p-5">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-semibold">Expenses</h2>
          <button
            onClick={() => setShowModal(true)}
            className="bg-green-600 text-white px-4 py-1 rounded">
            + Add
          </button>
        </div>

        <div className="space-y-2">
          {expenses.map(e => (
            <div
              key={e._id}
              className="border rounded p-3 flex justify-between"
            >
              <span>{e.description}</span>
              <span className="font-medium">₹{e.amount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Balances & Settlements */}
      {balances && (
        <div className="bg-white shadow rounded-xl p-5">
          <h2 className="text-lg font-semibold mb-2">Balances</h2>

          {Object.entries(balances.balances).map(([id,val])=>(
            <div key={id} className="flex justify-between">
              <span>{id}</span>
              <span className={val >= 0 ? "text-green-600" : "text-red-600"}>
                ₹{val.toFixed(2)}
              </span>
            </div>
          ))}

          <h2 className="text-lg font-semibold mt-4">Settlements</h2>

          {balances.settlements.map((s,i)=>(
            <div key={i} className="text-sm">
              {s.from} ➜ {s.to} : ₹{s.amount}
            </div>
          ))}
        </div>
      )}

      {showModal &&
        <AddExpenseModal
          groupId={id}
          participants={participants}
          close={()=>{
            setShowModal(false);
            load();
          }}
        />
      }

    </div>
  );
}
