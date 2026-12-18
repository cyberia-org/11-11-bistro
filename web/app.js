const FALLBACK = [
  {id:1,name:"Club Sandwich",category:"Sandwich",price:120,veg:false},
  {id:2,name:"Veg Grilled Sandwich",category:"Sandwich",price:90,veg:true},
  {id:3,name:"Chicken Burger",category:"Burger",price:130,veg:false},
  {id:4,name:"Veg Burger",category:"Burger",price:90,veg:true},
  {id:5,name:"Steamed Chicken Momo",category:"Momo",price:110,veg:false},
  {id:6,name:"Veg Fried Momo",category:"Momo",price:90,veg:true},
  {id:7,name:"Margherita Pizza",category:"Pizza",price:199,veg:true},
  {id:8,name:"Chicken Pizza",category:"Pizza",price:249,veg:false},
  {id:9,name:"Blue Lagoon Mocktail",category:"Mocktail",price:110,veg:true},
  {id:10,name:"Cappuccino",category:"Cafe",price:100,veg:true}];
let wasm = null;
try { wasm = await import("./pkg/bistro_wasm.js"); await wasm.default(); } catch (e) { console.info("WASM unavailable, using fallback", e.message); wasm = null; }
const menu = c => wasm ? JSON.parse(wasm.menu_json(c)) : FALLBACK.filter(i => c === "All" || i.category === c);
const total = ids => wasm ? wasm.order_total(ids.join(",")) : ids.reduce((s, id) => s + (FALLBACK.find(i => i.id === id)?.price ?? 0), 0);
const cats = ["All","Sandwich","Burger","Momo","Pizza","Mocktail","Cafe"];
let cur = "All", picks = [];
const tabs = document.getElementById("tabs"), list = document.getElementById("items"), tot = document.getElementById("total");
function render(){
  tabs.replaceChildren(...cats.map(c => { const b = document.createElement("button"); b.textContent = c; b.setAttribute("role","tab"); b.setAttribute("aria-selected", c === cur); b.onclick = () => { cur = c; render(); }; return b; }));
  list.replaceChildren(...menu(cur).map(i => { const li = document.createElement("li");
    const s = document.createElement("span"); s.innerHTML = `<span class="${i.veg?"veg":"nonveg"}">●</span> `; s.append(`${i.name} – ₹${i.price}`);
    const b = document.createElement("button"); b.textContent = "Add"; b.onclick = () => { picks.push(i.id); upd(); };
    li.append(s, b); return li; }));
  upd();
}
function upd(){ tot.textContent = "₹" + total(picks); }
document.getElementById("clear").onclick = () => { picks = []; upd(); };
render();
