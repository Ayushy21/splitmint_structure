import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [groups, setGroups] = useState([]);
  const [name, setName] = useState("");

  const loadGroups = async () => {
    const res = await api.get("/groups");
    setGroups(res.data);
  };

  useEffect(() => {
    loadGroups();
  }, []);

  const createGroup = async () => {
    if (!name) return;
    await api.post("/groups", { name });
    setName("");
    loadGroups();
  };

  const deleteGroup = async (id) => {
    await api.delete(`/groups/${id}`);
    loadGroups();
  };

  return (
    <div className="p-6 max-w-xl mx-auto">

      <h1 className="text-2xl font-bold mb-4">Your Groups</h1>

      <div className="flex mb-6 gap-2">
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="New Group Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={createGroup}
          className="bg-black text-white px-4 rounded"
        >
          Create
        </button>
      </div>

      <div className="space-y-3">
        {groups.map((g) => (
          <div
            key={g._id}
            className="border rounded p-3 flex justify-between items-center shadow-sm"
          >
            <span
              className="cursor-pointer font-medium"
              onClick={() => (location.href = `/groups/${g._id}`)}
            >
              {g.name}
            </span>

            <button
              onClick={() => deleteGroup(g._id)}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
