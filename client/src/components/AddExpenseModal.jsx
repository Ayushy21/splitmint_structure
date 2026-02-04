import { useState } from "react";
import api from "../api";

export default function AddExpenseModal({ groupId, participants, close }) {

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState("");
  const [splitMode, setSplitMode] = useState("equal");

  const [selected, setSelected] = useState(
    participants.map(p => p._id)
  );

  const [values, setValues] = useState({});

  const toggle = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    );
  };

  const buildSplits = () => {
    if (splitMode === "equal")
      return selected.map(id => ({ participantId: id, value: 0 }));

    return selected.map(id => ({
      participantId: id,
      value: Number(values[id] || 0)
    }));
  };

  const submit = async () => {
    await api.post("/expenses", {
      groupId,
      description,
      amount: Number(amount),
      payerParticipantId: payer,
      splitMode,
      splits: buildSplits()
    });
    close();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-white w-96 rounded-xl shadow-lg p-5 space-y-4">

        <h2 className="text-lg font-semibold">Add Expense</h2>

        <input
          className="border rounded p-2 w-full"
          placeholder="Description"
          onChange={e => setDescription(e.target.value)}
        />

        <input
          className="border rounded p-2 w-full"
          placeholder="Amount"
          onChange={e => setAmount(e.target.value)}
        />

        <select
          className="border rounded p-2 w-full"
          onChange={e => setPayer(e.target.value)}
        >
          <option value="">Paid by</option>
          {participants.map(p=>(
            <option key={p._id} value={p._id}>{p.name}</option>
          ))}
        </select>

        <select
          className="border rounded p-2 w-full"
          value={splitMode}
          onChange={e=>setSplitMode(e.target.value)}
        >
          <option value="equal">Equal</option>
          <option value="custom">Custom</option>
          <option value="percentage">Percentage</option>
        </select>

        <div>
          <p className="font-medium mb-1">Split Between</p>

          {participants.map(p=>(
            <div key={p._id}
              className="flex items-center gap-2 mb-1">

              <input
                type="checkbox"
                checked={selected.includes(p._id)}
                onChange={()=>toggle(p._id)}
              />

              <span className="flex-1">{p.name}</span>

              {splitMode !== "equal" &&
                selected.includes(p._id) && (
                  <input
                    className="border rounded p-1 w-20"
                    placeholder={splitMode==="custom"?"₹":"%"}
                    onChange={e =>
                      setValues({ ...values, [p._id]: e.target.value })
                    }
                  />
                )}
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={close}
            className="px-4 py-1 rounded border">
            Cancel
          </button>

          <button
            onClick={submit}
            className="bg-blue-600 text-white px-4 py-1 rounded">
            Save
          </button>
        </div>

      </div>

    </div>
  );
}
