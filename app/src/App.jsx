import { useState } from 'react'
import {
  LayoutDashboard, ClipboardList, Package, Factory, Truck, ReceiptText,
  Search, Bell, Plus, ChevronDown, MoreHorizontal, ArrowUpRight,
  Boxes, AlertTriangle, CheckCircle2, Clock3, X
} from 'lucide-react'
import './App.css'

const initialOrders = [
  { id: 'OBJ-2026-1842', customer: 'Jan Novák', type: 'Zakázková sestava', status: 'Montáž', stage: 'assembly', parts: 'Hotovo', date: '1. 12. 2026', total: '42 890 Kč', progress: 68 },
  { id: 'OBJ-2026-1841', customer: 'Alena Svobodová', type: 'Skladem', status: 'Expedice', stage: 'dispatch', parts: 'Skladem', date: '1. 12. 2026', total: '31 490 Kč', progress: 82 },
  { id: 'OBJ-2026-1838', customer: 'Tomáš Dvořák', type: 'Zakázková sestava', status: 'Nedostatek dílů', stage: 'waiting', parts: '2 chybí', date: '30. 11. 2026', total: '56 200 Kč', progress: 35 },
  { id: 'OBJ-2026-1835', customer: 'Lucie Marešová', type: 'Zakázková sestava', status: 'Diagnostika', stage: 'diagnostic', parts: 'Hotovo', date: '30. 11. 2026', total: '48 990 Kč', progress: 74 },
  { id: 'OBJ-2026-1832', customer: 'Petr Kovář', type: 'Skladem', status: 'Dokončeno', stage: 'done', parts: 'Skladem', date: '29. 11. 2026', total: '27 990 Kč', progress: 100 },
]

const navItems = [
  ['Přehled', LayoutDashboard], ['Objednávky', ClipboardList], ['Sklad', Package],
  ['Montáž', Factory], ['Expedice', Truck], ['Fakturace', ReceiptText],
]

function App() {
  const [activeNav, setActiveNav] = useState('Přehled')
  const [orders, setOrders] = useState(initialOrders)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [toast, setToast] = useState('')

  const notify = (message) => {
    setToast(message)
    window.clearTimeout(window.__toastTimer)
    window.__toastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  const advanceOrder = (id) => {
    setOrders((items) => items.map((order) => {
      if (order.id !== id) return order
      if (order.stage === 'assembly') return { ...order, stage: 'diagnostic', status: 'Diagnostika', progress: 74 }
      if (order.stage === 'diagnostic') return { ...order, stage: 'dispatch', status: 'Expedice', progress: 82 }
      if (order.stage === 'dispatch') return { ...order, stage: 'done', status: 'Dokončeno', progress: 100 }
      return order
    }))
    notify(`Objednávka ${id} byla posunuta do dalšího kroku`)
  }

  const filteredOrders = orders.filter((order) =>
    `${order.id} ${order.customer} ${order.status}`.toLowerCase().includes(search.toLowerCase())
  )

  const statusClass = (stage) => ({ waiting: 'warning', done: 'success', assembly: 'blue', diagnostic: 'purple', dispatch: 'orange' }[stage] || 'neutral')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Boxes size={21} /></div><span>PROVENTO</span></div>
        <nav>
          <p className="nav-label">OPERACE</p>
          {navItems.map(([label, Icon]) => (
            <button key={label} className={activeNav === label ? 'nav-item active' : 'nav-item'} onClick={() => setActiveNav(label)}>
              <Icon size={18} /><span>{label}</span>{label === 'Objednávky' && <b>24</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-user">
          <div className="avatar">JP</div><div><strong>Jan Polák</strong><small>Správce provozu</small></div><MoreHorizontal size={17} />
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="search"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Hledat objednávky, zákazníky..." /><kbd>⌘ K</kbd></div>
          <button className="icon-button" aria-label="Notifikace"><Bell size={19} /><i /></button>
        </header>

        <div className="content">
          <div className="page-heading">
            <div><p className="eyebrow">VÝKONNOST PROVOZU</p><h1>Dobré ráno, Honzo</h1></div>
            <button className="primary" onClick={() => setShowModal(true)}><Plus size={18} />Nová objednávka</button>
          </div>

          {activeNav === 'Přehled' ? (
            <>
              <section className="metrics">
                <article><div className="metric-icon blue"><ClipboardList size={20} /></div><div><p>Aktivní objednávky</p><h2>24</h2><small className="up"><ArrowUpRight size={13} /> 8 % tento týden</small></div></article>
                <article><div className="metric-icon purple"><Factory size={20} /></div><div><p>Ve výrobě</p><h2>8</h2><small>2 dokončeny dnes</small></div></article>
                <article><div className="metric-icon orange"><Clock3 size={20} /></div><div><p>K čekající expedici</p><h2>5</h2><small>3 připraveny k vyzvednutí</small></div></article>
                <article><div className="metric-icon green"><CheckCircle2 size={20} /></div><div><p>Dnes dokončeno</p><h2>12</h2><small className="up"><ArrowUpRight size={13} /> 15 % proti včera</small></div></article>
              </section>

              <section className="grid-row">
                <article className="panel orders-panel">
                  <div className="panel-head"><div><h2>Aktivní objednávky</h2><p>Přehled probíhajících zakázek</p></div><button className="text-button" onClick={() => setActiveNav('Objednávky')}>Zobrazit vše</button></div>
                  <div className="table">
                    <div className="table-head"><span>Objednávka</span><span>Zákazník</span><span>Typ</span><span>Stav</span><span>Akce</span></div>
                    {filteredOrders.slice(0, 5).map((order) => (
                      <div className="table-row" key={order.id}>
                        <div><strong>{order.id}</strong><small>{order.date}</small></div>
                        <div className="customer"><div className="mini-avatar">{order.customer.split(' ').map(n => n[0]).join('')}</div>{order.customer}</div>
                        <span>{order.type}</span>
                        <span className={`status ${statusClass(order.stage)}`}><i />{order.status}</span>
                        <button className="row-action" onClick={() => advanceOrder(order.id)} aria-label="Další krok"><ChevronDown size={16} /></button>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="panel pipeline-panel">
                  <div className="panel-head"><div><h2>Tok objednávky</h2><p>Aktuální stav workflow</p></div><MoreHorizontal size={18} /></div>
                  <div className="pipeline">
                    {[['Příjem', 24, 'success'], ['Sklad', 18, 'success'], ['Montáž', 8, 'blue'], ['Diagnostika', 5, 'purple'], ['Expedice', 5, 'orange']].map(([label, count, tone]) => (
                      <div className="pipeline-step" key={label}><div className={`pipeline-dot ${tone}`}>{count}</div><div><strong>{label}</strong><small>{count === 24 ? 'Nově načteno' : count === 18 ? 'Připraveno' : 'Právě probíhá'}</small></div></div>
                    ))}
                  </div>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="panel stock-panel">
                  <div className="panel-head"><div><h2>Dostupnost skladu</h2><p>Díly pod minimální zásobou</p></div><button className="text-button" onClick={() => setActiveNav('Sklad')}>Spravovat</button></div>
                  <div className="stock-list">
                    {[['Intel Core i7-14700K', 'CPU-INT-1470', 2, 5], ['DDR5 32GB 5600MHz', 'MEM-DD5-32', 1, 8], ['RTX 4070 SUPER', 'GPU-4070-S', 0, 3]].map(([name, sku, qty, min]) => (
                      <div className="stock-row" key={sku}><div className="part-icon"><Boxes size={18} /></div><div><strong>{name}</strong><small>{sku}</small></div><div className="stock-count"><b>{qty}</b> / {min}<small>ks / min.</small></div></div>
                    ))}
                  </div>
                </article>

                <article className="panel activity-panel">
                  <div className="panel-head"><div><h2>Poslední události</h2><p>Aktivita informačního systému</p></div></div>
                  <div className="activity-list">
                    <div><span className="activity-icon success"><CheckCircle2 size={15} /></span><p><strong>Diagnostika dokončena</strong><small>OBJ-2026-1835 · před 8 min</small></p></div>
                    <div><span className="activity-icon warning"><AlertTriangle size={15} /></span><p><strong>Nedostatek dílů</strong><small>OBJ-2026-1838 · před 24 min</small></p></div>
                    <div><span className="activity-icon blue"><Truck size={15} /></span><p><strong>Zásilka předána dopravci</strong><small>OBJ-2026-1832 · před 1 h</small></p></div>
                  </div>
                </article>
              </section>
            </>
          ) : (
            <section className="panel full-view">
              <div className="panel-head"><div><h2>{activeNav}</h2><p>{activeNav === 'Objednávky' ? 'Správa životního cyklu zakázek' : 'Modul informačního systému'}</p></div><button className="secondary">Exportovat</button></div>
              {activeNav === 'Objednávky' ? (
                <div className="table"><div className="table-head"><span>Objednávka</span><span>Zákazník</span><span>Typ</span><span>Stav</span><span>Akce</span></div>{filteredOrders.map(order => (
                  <div className="table-row" key={order.id}><div><strong>{order.id}</strong><small>{order.date}</small></div><div className="customer"><div className="mini-avatar">{order.customer.split(' ').map(n=>n[0]).join('')}</div>{order.customer}</div><span>{order.type}</span><span className={`status ${statusClass(order.stage)}`}><i />{order.status}</span><button className="row-action" onClick={() => advanceOrder(order.id)}><ChevronDown size={16} /></button></div>
                ))}</div>
              ) : <div className="placeholder"><div className="placeholder-icon"><Boxes size={28} /></div><h3>Modul {activeNav}</h3><p>Tento provozní modul je součástí prototypu a je připraven k napojení na informační systém.</p></div>}
            </section>
          )}
        </div>
      </main>

      {showModal && <div className="modal-backdrop" onMouseDown={() => setShowModal(false)}><div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head"><div><p className="eyebrow">NOVÁ ZAKÁZKA</p><h2>Vytvořit objednávku</h2></div><button className="icon-button" onClick={() => setShowModal(false)}><X size={18} /></button></div>
        <label>Zákazník<input defaultValue="Nový zákazník" /></label>
        <label>Typ objednávky<select defaultValue="Custom"><option value="Custom">Zakázková sestava</option><option value="Stock">Předem sestavená skladem</option></select></label>
        <div className="modal-actions"><button className="secondary" onClick={() => setShowModal(false)}>Zrušit</button><button className="primary" onClick={() => { setShowModal(false); notify('Objednávka byla automaticky načtena do systému') }}>Načíst objednávku</button></div>
      </div></div>}
      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  )
}

export default App
