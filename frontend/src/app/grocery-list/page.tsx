"use client";

import { useEffect, useState } from "react";

type Item = {
  id: number;
  name: string;
  done: boolean;
  category: string;
};


const categoryStyles: Record<string, { icon: string; color: string }> = {
  Produce: {
    icon: "🥬",
    color: "bg-green-100 text-green-700",
  },
  Dairy: {
    icon: "🥛",
    color: "bg-blue-100 text-blue-700",
  },
  Protein: {
    icon: "🥩",
    color: "bg-red-100 text-red-700",
  },
  Bakery: {
    icon: "🍞",
    color: "bg-yellow-100 text-yellow-700",
  },
  Pantry: {
    icon: "🥫",
    color: "bg-orange-100 text-orange-700",
  },
  Frozen: {
    icon: "❄️",
    color: "bg-cyan-100 text-cyan-700",
  },
  Snacks: {
    icon: "🍪",
    color: "bg-purple-100 text-purple-700",
  },
  Other: {
    icon: "📦",
    color: "bg-zinc-100 text-zinc-700",
  },
};


export default function GroceryListPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("Other");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");


  useEffect(() => {
    const saved = localStorage.getItem("grocery-items");
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("grocery-items", JSON.stringify(items));
  }, [items]);


  const addItem = () => {
    if (!input.trim()) return;

    setItems((prev) =>[
      {
        id: Date.now(),
        name: input,
        done: false,
        category: category,
      },
      ...prev,
    ]);

    setInput("");
    setCategory("Other");
  };

  const toggleItem = (id: number) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const deleteItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const saveEdit = (id: number) => {
    if (!editText.trim()) return;

    setItems(
      items.map((item) =>
        item.id === id ? { ...item, name: editText } : item
      )
    );

    setEditingId(null);
    setEditText("");
  };

  const groupedItems = items.reduce((groups, item) => {
  if (!groups[item.category]) {
    groups[item.category] = [];
  }

  groups[item.category].push(item);

  return groups;
}, {} as Record<string, Item[]>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Grocery List</h1>
          <p className="text-zinc-500">Track what you need to buy</p>
        </div>

      {items.length > 0 && (
        <button
          onClick={() => setItems([])}
          className="text-sm text-red-500 hover:text-red-600"
        >
          Clear all
        </button>
      )}
      </div>


      {items.length > 0 && (
        <p className="text-sm text-zinc-500">
          {items.length} item{items.length !== 1 ? "s" : ""}
        </p>
      )}


      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          placeholder="Add an item..."
          className="flex-1 border border-zinc-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-zinc-200 rounded-lg px-3 py-2 bg-white"
        >
          <option>Other</option>
          <option>Produce</option>
          <option>Dairy</option>
          <option>Protein</option>
          <option>Bakery</option>
          <option>Pantry</option>
          <option>Frozen</option>
          <option>Snacks</option>
        </select>
        <button
          onClick={addItem}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
        >
          Add
        </button>
      </div>

      {/* Empty state */}
      {items.length === 0 && (
        <div className="text-center py-16 border border-dashed border-zinc-300 rounded-xl bg-white">
          <p className="text-zinc-600 font-medium">Your grocery list is empty</p>
          <p className="text-sm text-zinc-400 mt-1">
            Add items above to start planning your shopping
          </p>
        </div>
      )}



            {/* List */}
      <div className="space-y-6">
        {Object.entries(groupedItems).map(([category, categoryItems]) => (
          <div key={category} className="space-y-3">
            <h2 className="text-lg font-semibold">{category}</h2>

            {categoryItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white border border-zinc-200 rounded-xl px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleItem(item.id)}
                    className="w-4 h-4 accent-green-500"
                  />

                  <div>
                    {editingId === item.id ? (
                      <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="border rounded px-2 py-1"
                      />
                    ) : (
                      <>
                        <p className={item.done ? "line-through text-zinc-400" : ""}>
                          {item.name}
                        </p>

                        <span
                          className={`inline-flex items-center gap-1 mt-1 rounded-full px-2 py-1 text-xs font-medium ${
                            categoryStyles[item.category].color
                          }`}
                        >
                          {categoryStyles[item.category].icon}
                          {item.category}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  {editingId === item.id ? (
                    <>
                      <button
                        onClick={() => saveEdit(item.id)}
                        className="text-sm text-green-600 hover:text-green-700"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => {
                          setEditingId(null);
                          setEditText("");
                        }}
                        className="text-sm text-zinc-500 hover:text-zinc-700"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setEditText(item.name);
                        }}
                        className="text-sm text-blue-500 hover:text-blue-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteItem(item.id)}
                        className="text-sm text-red-500 hover:text-red-600"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

          