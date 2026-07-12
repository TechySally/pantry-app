
"use client";

import { useEffect, useMemo, useState } from "react";

type PantryItem = {
  id: number;
  name: string;
  quantity: string;
  category: string;
  expiration: string;
};

const categories = [
  "Produce","Dairy","Protein","Bakery","Pantry","Frozen","Snacks","Other"
];

const styles: Record<string,{icon:string;badge:string}>={
Produce:{icon:"🥬",badge:"bg-green-100 text-green-700"},
Dairy:{icon:"🥛",badge:"bg-blue-100 text-blue-700"},
Protein:{icon:"🥩",badge:"bg-red-100 text-red-700"},
Bakery:{icon:"🍞",badge:"bg-yellow-100 text-yellow-700"},
Pantry:{icon:"🥫",badge:"bg-orange-100 text-orange-700"},
Frozen:{icon:"❄️",badge:"bg-cyan-100 text-cyan-700"},
Snacks:{icon:"🍪",badge:"bg-purple-100 text-purple-700"},
Other:{icon:"📦",badge:"bg-zinc-100 text-zinc-700"},
};

export default function PantryPage(){
const [items,setItems]=useState<PantryItem[]>([]);
const [name,setName]=useState("");
const [quantity,setQuantity]=useState("");
const [category,setCategory]=useState("Other");
const [expiration,setExpiration]=useState("");
const [search,setSearch]=useState("");
const [editing,setEditing]=useState<number|null>(null);

useEffect(()=>{
 const saved=localStorage.getItem("pantry-items");
 if(saved) setItems(JSON.parse(saved));
},[]);
useEffect(()=>{
 localStorage.setItem("pantry-items",JSON.stringify(items));
},[items]);

function addItem(){
 if(!name.trim()) return;
 setItems([{id:Date.now(),name,quantity,category,expiration},...items]);
 setName("");setQuantity("");setCategory("Other");setExpiration("");
}

function save(id:number,field:keyof PantryItem,value:string){
 setItems(items.map(i=>i.id===id?{...i,[field]:value}:i));
}

function status(date:string){
 if(!date) return "⚪ No expiration";
 const diff=(new Date(date).getTime()-Date.now())/86400000;
 if(diff<0) return "🔴 Expired";
 if(diff<=3) return "🟡 Expires Soon";
 return "🟢 Fresh";
}

const filtered=useMemo(()=>items.filter(i=>i.name.toLowerCase().includes(search.toLowerCase())),[items,search]);

return (
<div className="space-y-6">
<div>
<h1 className="text-3xl font-bold">Pantry</h1>
<p className="text-zinc-500">Track what you already have.</p>
</div>

<input className="w-full border rounded-lg p-2" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/>

<div className="grid md:grid-cols-5 gap-2">
<input className="border rounded p-2" placeholder="Item" value={name} onChange={e=>setName(e.target.value)}/>
<input className="border rounded p-2" placeholder="Quantity" value={quantity} onChange={e=>setQuantity(e.target.value)}/>
<select className="border rounded p-2" value={category} onChange={e=>setCategory(e.target.value)}>
{categories.map(c=><option key={c}>{c}</option>)}
</select>
<input type="date" className="border rounded p-2" value={expiration} onChange={e=>setExpiration(e.target.value)}/>
<button onClick={addItem} className="rounded bg-green-600 text-white">Add</button>
</div>

{filtered.length===0?
<div className="border rounded-xl border-dashed p-12 text-center text-zinc-500">Your pantry is empty.</div>
:
<div className="space-y-3">
{filtered.map(item=>(
<div key={item.id} className="border rounded-xl p-4 flex justify-between">
<div className="space-y-2">
{editing===item.id?<>
<input className="border rounded p-1" value={item.name} onChange={e=>save(item.id,"name",e.target.value)}/>
<input className="border rounded p-1" value={item.quantity} onChange={e=>save(item.id,"quantity",e.target.value)}/>
<select className="border rounded p-1" value={item.category} onChange={e=>save(item.id,"category",e.target.value)}>
{categories.map(c=><option key={c}>{c}</option>)}
</select>
<input type="date" className="border rounded p-1" value={item.expiration} onChange={e=>save(item.id,"expiration",e.target.value)}/>
</>:<>
<h2 className="font-semibold">{item.name}</h2>
<p>Quantity: {item.quantity||"-"}</p>
<span className={`inline-flex gap-1 px-2 py-1 rounded-full text-xs ${styles[item.category].badge}`}>{styles[item.category].icon} {item.category}</span>
<p>{status(item.expiration)}</p>
{item.expiration&&<p>Expires: {item.expiration}</p>}
</>}
</div>
<div className="flex gap-2 items-start">
<button className="text-blue-600" onClick={()=>setEditing(editing===item.id?null:item.id)}>{editing===item.id?"Done":"Edit"}</button>
<button className="text-red-600" onClick={()=>setItems(items.filter(i=>i.id!==item.id))}>Delete</button>
</div>
</div>
))}
</div>}
</div>);
}
