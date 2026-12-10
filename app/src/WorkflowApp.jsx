import { useEffect, useState } from 'react'
import {
  LayoutDashboard, ClipboardList, Package, Factory, Truck, ReceiptText,
  Search, Bell, Plus, ChevronDown, MoreHorizontal,
  Boxes, AlertTriangle, CheckCircle2, Clock3, X, CircleAlert,
} from 'lucide-react'
import './App.css'

const navItems = [
  ['Přehled', LayoutDashboard], ['Objednávky', ClipboardList], ['Sklad', Package],
  ['Montáž', Factory], ['Expedice', Truck], ['Fakturace', ReceiptText],
]

const initialParts = [
  { sku: 'CPU-INT-1470', name: 'Intel Core i7-14700K', quantity: 2, minimum: 5 },
  { sku: 'MEM-DD5-32', name: 'DDR5 32GB 5600MHz', quantity: 3, minimum: 8 },
  { sku: 'GPU-4070-S', name: 'RTX 4070 SUPER', quantity: 0, minimum: 3 },
]

const initialOrders = [
  { id: 'OBJ-2026-1842', customer: 'Jan Novák', type: 'custom', configuration: 'gaming', status: 'Montáž', stage: 'assembly', createdAt: '1. 12. 2026', total: 42890, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32', 'GPU-4070-S'], missingParts: [], hardwareDone: false, osReady: false, diagnosticAttempts: 0, defectCause: '', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false },
  { id: 'OBJ-2026-1841', customer: 'Alena Svobodová', type: 'stock', configuration: 'stock', status: 'Expedice', stage: 'ready_dispatch', createdAt: '1. 12. 2026', total: 31490, requiredParts: [], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: '', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false },
  { id: 'OBJ-2026-1838', customer: 'Tomáš Dvořák', type: 'custom', configuration: 'gaming', status: 'Nedostatek dílů', stage: 'waiting_parts', createdAt: '30. 11. 2026', total: 56200, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32', 'GPU-4070-S'], missingParts: ['GPU-4070-S'], hardwareDone: false, osReady: false, diagnosticAttempts: 0, defectCause: '', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false, delayNotified: true, ediOrdered: true },
  { id: 'OBJ-2026-1835', customer: 'Lucie Marešová', type: 'custom', configuration: 'basic', status: 'Diagnostika', stage: 'diagnostics', createdAt: '30. 11. 2026', total: 48990, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32'], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 0, defectCause: '', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false },
  { id: 'OBJ-2026-1832', customer: 'Petr Kovář', type: 'stock', configuration: 'stock', status: 'Dokončeno', stage: 'done', createdAt: '29. 11. 2026', total: 27990, requiredParts: [], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: '', repairNote: '', shipmentDetailsSent: true, packed: true, dispatched: true, dispatchedAt: '2026-11-30', invoiceSent: true, invoiceNumber: 'FA-2026-1832', invoicedAt: '2026-11-30', invoiceDueAt: '2026-12-14', delivered: true, deliveredAt: '2026-12-02', paid: true, paidAt: '2026-12-03', carrier: 'Zásilkovna', trackingNumber: 'ZK-8301742965' },
]

const demoOrders = [
  { id: 'OBJ-2026-1843', customer: 'Marek Černý', type: 'custom', configuration: 'basic', status: 'Kontrola skladu', stage: 'stock_check', createdAt: '2. 12. 2026', total: 36990, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32'], missingParts: [], hardwareDone: false, osReady: false, diagnosticAttempts: 0, defectCause: '', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false },
  { id: 'OBJ-2026-1844', customer: 'Klára Veselá', type: 'custom', configuration: 'basic', status: 'Vychystání dílů', stage: 'picking', createdAt: '2. 12. 2026', total: 38990, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32'], missingParts: [], hardwareDone: false, osReady: false, diagnosticAttempts: 0, defectCause: '', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false },
  { id: 'OBJ-2026-1845', customer: 'David Procházka', type: 'custom', configuration: 'gaming', status: 'Předání do montáže', stage: 'parts_handover', createdAt: '3. 12. 2026', total: 62490, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32', 'GPU-4070-S'], missingParts: [], hardwareDone: false, osReady: false, diagnosticAttempts: 0, defectCause: '', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false },
  { id: 'OBJ-2026-1846', customer: 'Tereza Kučerová', type: 'custom', configuration: 'basic', status: 'Oprava', stage: 'repair', createdAt: '3. 12. 2026', total: 45990, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32'], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: 'Nestabilní paměťový modul při zátěžovém testu', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false },
  { id: 'OBJ-2026-1847', customer: 'Ondřej Fiala', type: 'stock', configuration: 'stock', status: 'Převzetí sestavy', stage: 'warehouse_receipt', createdAt: '4. 12. 2026', total: 28990, requiredParts: [], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: '', repairNote: '', shipmentDetailsSent: true, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false, carrier: 'PPL' },
  { id: 'OBJ-2026-1848', customer: 'Barbora Němcová', type: 'custom', configuration: 'basic', status: 'Balení', stage: 'packing', createdAt: '4. 12. 2026', total: 41990, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32'], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: '', repairNote: '', shipmentDetailsSent: true, warehouseReceived: true, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false, carrier: 'DPD' },
  { id: 'OBJ-2026-1849', customer: 'Filip Horák', type: 'stock', configuration: 'stock', status: 'Předání dopravci', stage: 'carrier_handover', createdAt: '5. 12. 2026', total: 33990, requiredParts: [], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: '', repairNote: '', shipmentDetailsSent: true, warehouseReceived: true, packed: true, dispatched: false, invoiceSent: false, delivered: false, paid: false, carrier: 'Zásilkovna', trackingNumber: 'ZK-8419305276' },
  { id: 'OBJ-2026-1850', customer: 'Kateřina Bílá', type: 'custom', configuration: 'gaming', status: 'Čeká na doručení a úhradu', stage: 'awaiting_delivery', createdAt: '5. 12. 2026', total: 58790, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32', 'GPU-4070-S'], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: '', repairNote: '', shipmentDetailsSent: true, warehouseReceived: true, packed: true, dispatched: true, dispatchedAt: '2026-12-06', invoiceSent: true, invoiceNumber: 'FA-2026-1850', invoicedAt: '2026-12-06', invoiceDueAt: '2026-12-20', delivered: false, paid: false, carrier: 'PPL', trackingNumber: 'PPL-2048561937' },
  { id: 'OBJ-2026-1851', customer: 'Michal Urban', type: 'custom', configuration: 'basic', status: 'Čeká na doručení a úhradu', stage: 'awaiting_delivery', createdAt: '5. 12. 2026', total: 44990, requiredParts: ['CPU-INT-1470', 'MEM-DD5-32'], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: '', repairNote: '', shipmentDetailsSent: true, warehouseReceived: true, packed: true, dispatched: true, dispatchedAt: '2026-12-04', invoiceSent: true, invoiceNumber: 'FA-2026-1851', invoicedAt: '2026-12-04', invoiceDueAt: '2026-12-18', delivered: true, deliveredAt: '2026-12-07', paid: false, carrier: 'DPD', trackingNumber: 'DPD-7783159241' },
  { id: 'OBJ-2026-1852', customer: 'Veronika Malá', type: 'stock', configuration: 'stock', status: 'Čeká na doručení a úhradu', stage: 'awaiting_delivery', createdAt: '6. 12. 2026', total: 31990, requiredParts: [], missingParts: [], hardwareDone: true, osReady: true, diagnosticAttempts: 1, defectCause: '', repairNote: '', shipmentDetailsSent: true, warehouseReceived: true, packed: true, dispatched: true, dispatchedAt: '2026-12-05', invoiceSent: true, invoiceNumber: 'FA-2026-1852', invoicedAt: '2026-12-05', invoiceDueAt: '2026-12-19', delivered: false, paid: true, paidAt: '2026-12-06', carrier: 'PPL', trackingNumber: 'PPL-2067453810' },
]

const getSeededOrders = () => {
  const seeds = [...initialOrders, ...demoOrders]
  const stored = readStored('provento-orders-v1', null)
  if (!Array.isArray(stored)) return seeds

  const storedById = new Map(stored.map((order) => [order.id, order]))
  const seededIds = new Set(seeds.map((order) => order.id))
  return [
    ...seeds.map((order) => {
      const merged = { ...order, ...storedById.get(order.id) }
      if (merged.invoiceSent) {
        merged.invoiceNumber ||= order.invoiceNumber || `FA-${order.id.split('-')[1]}-${order.id.split('-')[2]}`
        merged.invoicedAt ||= order.invoicedAt || order.dispatchedAt || order.createdAt
        merged.invoiceDueAt ||= order.invoiceDueAt
      }
      return merged
    }),
    ...stored.filter((order) => !seededIds.has(order.id)),
  ]
}

const formatDate = (value) => {
  if (!value) return '—'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  return new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${value}T12:00:00`))
}

const stageLabels = {
  stock_check: 'Kontrola skladu', waiting_parts: 'Čeká na díly', picking: 'Vychystání dílů',
  parts_handover: 'Předání do montáže', assembly: 'Montáž', diagnostics: 'Diagnostika',
  repair: 'Oprava', ready_dispatch: 'Připraveno k expedici', warehouse_receipt: 'Převzetí sestavy',
  packing: 'Balení', carrier_handover: 'Předání dopravci', awaiting_delivery: 'Čeká na doručení a úhradu',
  done: 'Dokončeno',
}

const readStored = (key, fallback) => {
  try {
    const stored = window.localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

function OrderTable({ orders, parts, onAction, onOpenDiagnostic, onOpenRepair }) {
  const actionButtons = (order) => {
    const button = (label, action, icon = ChevronDown) => {
      const Icon = icon
      return <button className="workflow-action" key={action} onClick={() => action === 'diagnostic' ? onOpenDiagnostic(order) : action === 'repair' ? onOpenRepair(order) : onAction(order, action)}>{label}<Icon size={14} /></button>
    }
    switch (order.stage) {
      case 'stock_check': return button('Ověřit dostupnost', 'check-stock', Boxes)
      case 'waiting_parts': return <div className="action-stack">{button('Zaevidovat příjem', 'receive-parts', Package)}<small>Informace zákazníkovi odeslána · EDI objednávka odeslána</small></div>
      case 'picking': return button('Vychystat díly', 'pick-parts', Package)
      case 'parts_handover': return button('Předat do montáže', 'handover-parts', Factory)
      case 'assembly': return <div className="action-stack">{!order.hardwareDone && button('Dokončit montáž PC', 'hardware', Factory)}{!order.osReady && button('Připravit obraz OS', 'prepare-os', CheckCircle2)}<small>{order.hardwareDone ? 'Montáž hotova' : 'Montáž čeká'} · {order.osReady ? 'OS připraven' : 'OS čeká'}</small></div>
      case 'diagnostics': return button('Spustit diagnostiku', 'diagnostic', CheckCircle2)
      case 'repair': return button('Zaznamenat opravu', 'repair', AlertTriangle)
      case 'ready_dispatch': return button('Odeslat údaje dopravci', 'shipment-details', Truck)
      case 'warehouse_receipt': return button('Převzít otestovanou sestavu', 'warehouse-receipt', Package)
      case 'packing': return button('Potvrdit zabalení', 'pack', Boxes)
      case 'carrier_handover': return button('Předat dopravci', 'carrier-handover', Truck)
      case 'awaiting_delivery': return <div className="action-stack">
        {!order.invoiceSent && button('Vystavit a odeslat fakturu', 'invoice', ReceiptText)}
        {!order.delivered && button('Potvrdit doručení', 'delivery', Truck)}
        {!order.paid && button('Zaúčtovat platbu', 'payment', CheckCircle2)}
        <small>{order.invoiceSent ? `Faktura ${order.invoiceNumber || 'odeslána'}` : 'Faktura čeká'} · {order.delivered ? 'Doručeno' : 'Nedoručeno'} · {order.paid ? 'Uhrazeno' : 'Neuhrazeno'}</small>
      </div>
      default: return <span className="complete-label"><CheckCircle2 size={15} /> Uzavřeno</span>
    }
  }

  if (!orders.length) return <div className="empty-state"><ClipboardList size={23} /><strong>Žádné odpovídající objednávky</strong><span>Upravte hledání nebo vyberte jinou část procesu.</span></div>

  return <div className="table workflow-table">
    <div className="table-head"><span>Objednávka</span><span>Zákazník</span><span>Konfigurace</span><span>Stav</span><span>Další úkon</span></div>
    {orders.map((order) => {
      const lowParts = order.missingParts?.map((sku) => parts.find((part) => part.sku === sku)?.name || sku) || []
      return <div className="table-row" key={order.id}>
        <div><strong>{order.id}</strong><small>{order.createdAt} · {order.total.toLocaleString('cs-CZ')} Kč</small></div>
        <div className="customer"><div className="mini-avatar">{order.customer.split(' ').map((part) => part[0]).join('')}</div>{order.customer}</div>
        <span>{order.type === 'stock' ? 'Skladem' : order.configuration === 'gaming' ? 'Herní sestava' : 'Základní sestava'}</span>
        <div><span className={`status ${order.stage === 'done' ? 'success' : order.stage === 'waiting_parts' || order.stage === 'repair' ? 'warning' : order.stage === 'awaiting_delivery' ? 'orange' : 'blue'}`}><i />{stageLabels[order.stage] || order.status}</span>{lowParts.length > 0 && <small className="missing-parts">Chybí: {lowParts.join(', ')}</small>}</div>
        <div className="order-action-cell">{actionButtons(order)}</div>
      </div>
    })}
  </div>
}

function NeonFountain() {
  return <div className="fountain-art" aria-hidden="true">
    <svg viewBox="0 0 200 150" role="presentation">
      <path className="fountain-arc fountain-arc-cyan" d="M56 77C65 23 85 17 100 48C115 17 135 23 144 77" />
      <path className="fountain-arc fountain-arc-pink" d="M71 75C78 42 91 37 100 56C109 37 122 42 129 75" />
      <path className="fountain-water" d="M100 58V82M71 74C57 60 51 49 48 36M129 74C143 60 149 49 152 36" />
      <path className="fountain-bowl" d="M46 78Q100 96 154 78L141 99Q100 111 59 99Z" />
      <path className="fountain-stem" d="M88 101H112L119 124H81Z" />
      <path className="fountain-basin" d="M29 125Q100 145 171 125L159 139Q100 153 41 139Z" />
      <path className="fountain-ripple" d="M34 145Q100 157 166 145" />
      <circle className="fountain-drop drop-one" cx="45" cy="56" r="2" />
      <circle className="fountain-drop drop-two" cx="155" cy="57" r="2" />
      <circle className="fountain-drop drop-three" cx="100" cy="31" r="2" />
    </svg>
  </div>
}

function InvoiceCenter({ orders, onAction }) {
  const invoices = orders
    .filter((order) => order.invoiceSent || order.stage === 'awaiting_delivery' || order.stage === 'done')
    .sort((left, right) => (right.invoicedAt || right.dispatchedAt || '').localeCompare(left.invoicedAt || left.dispatchedAt || ''))
  const issued = invoices.filter((order) => order.invoiceSent)
  const outstanding = issued.filter((order) => !order.paid)
  const outstandingTotal = outstanding.reduce((sum, order) => sum + order.total, 0)
  const paidTotal = issued.filter((order) => order.paid).reduce((sum, order) => sum + order.total, 0)

  return <>
    <section className="invoice-metrics">
      <article><span className="invoice-metric-icon issued"><ReceiptText size={18} /></span><div><small>Vystavené faktury</small><strong>{issued.length}</strong><span>z {invoices.length} expedičních zakázek</span></div></article>
      <article><span className="invoice-metric-icon due"><Clock3 size={18} /></span><div><small>Neuhrazeno</small><strong>{outstanding.length}</strong><span>{outstandingTotal.toLocaleString('cs-CZ')} Kč k inkasu</span></div></article>
      <article><span className="invoice-metric-icon paid"><CheckCircle2 size={18} /></span><div><small>Uhrazeno</small><strong>{paidTotal.toLocaleString('cs-CZ')} Kč</strong><span>{issued.filter((order) => order.paid).length} zaevidovaných plateb</span></div></article>
    </section>
    <section className="panel invoice-panel">
      <div className="panel-head"><div><h2>Faktury a platby</h2><p>Vystavené doklady, splatnost a stav zásilek</p></div><span className="section-count">{invoices.length} záznamů</span></div>
      {invoices.length ? <div className="invoice-list">
        <div className="invoice-list-head"><span>Doklad / zakázka</span><span>Zákazník</span><span>Vystaveno / splatnost</span><span>Částka</span><span>Úhrada a zásilka</span><span>Další úkon</span></div>
        {invoices.map((order) => {
          const isOverdue = order.invoiceSent && !order.paid && order.invoiceDueAt && new Date(`${order.invoiceDueAt}T23:59:59`) < new Date()
          const paymentLabel = !order.invoiceSent ? 'Nevystaveno' : order.paid ? 'Uhrazeno' : isOverdue ? 'Po splatnosti' : 'Čeká na úhradu'
          return <article className="invoice-row" key={order.id}>
            <div className="invoice-reference"><strong>{order.invoiceNumber || 'Čeká na vystavení'}</strong><small>{order.id}</small></div>
            <div className="invoice-customer"><strong>{order.customer}</strong><small>{order.carrier || 'Dopravce nezařazen'}{order.trackingNumber ? ` · ${order.trackingNumber}` : ''}</small></div>
            <div className="invoice-dates"><span>{formatDate(order.invoicedAt)}</span><small>Splatnost {formatDate(order.invoiceDueAt)}</small></div>
            <strong className="invoice-amount">{order.total.toLocaleString('cs-CZ')} Kč</strong>
            <div className="invoice-statuses"><span className={`invoice-state ${order.paid ? 'paid' : isOverdue ? 'overdue' : 'pending'}`}>{paymentLabel}</span><small>{order.delivered ? 'Zásilka doručena' : order.dispatched ? 'Na cestě k zákazníkovi' : 'Čeká na expedici'}</small></div>
            <div className="invoice-actions">
              {!order.invoiceSent && order.stage === 'awaiting_delivery' && <button className="invoice-action" onClick={() => onAction(order, 'invoice')}>Vystavit fakturu</button>}
              {order.invoiceSent && !order.paid && <button className="invoice-action" onClick={() => onAction(order, 'payment')}>Zaúčtovat platbu</button>}
              {order.dispatched && !order.delivered && <button className="invoice-action secondary-action" onClick={() => onAction(order, 'delivery')}>Potvrdit doručení</button>}
              {order.paid && order.delivered && <span className="complete-label"><CheckCircle2 size={14} /> Uzavřeno</span>}
            </div>
          </article>
        })}
      </div> : <div className="empty-state"><ReceiptText size={23} /><strong>Zatím nejsou žádné faktury</strong><span>Expedované objednávky se zde objeví po předání dopravci.</span></div>}
    </section>
  </>
}

function WorkflowApp() {
  const [activeNav, setActiveNav] = useState('Přehled')
  const [orders, setOrders] = useState(getSeededOrders)
  const [parts, setParts] = useState(() => readStored('provento-parts-v1', initialParts))
  const [events, setEvents] = useState(() => readStored('provento-events-v1', [
    { id: 1, text: 'Objednávka OBJ-2026-1835 čeká na diagnostiku', time: 'Dnes' },
    { id: 2, text: 'Dodavatelská objednávka EDI-1838 odeslána', time: 'Dnes' },
    { id: 3, text: 'Objednávka OBJ-2026-1832 dokončena', time: 'Včera' },
  ]))
  const [search, setSearch] = useState('')
  const [dialog, setDialog] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => { window.localStorage.setItem('provento-orders-v1', JSON.stringify(orders)) }, [orders])
  useEffect(() => { window.localStorage.setItem('provento-parts-v1', JSON.stringify(parts)) }, [parts])
  useEffect(() => { window.localStorage.setItem('provento-events-v1', JSON.stringify(events)) }, [events])

  const notify = (message) => {
    setToast(message)
    window.clearTimeout(window.__proventoToastTimer)
    window.__proventoToastTimer = window.setTimeout(() => setToast(''), 2800)
  }

  const recordEvent = (text) => setEvents((current) => [{ id: Date.now(), text, time: 'Právě teď' }, ...current].slice(0, 8))
  const updateOrder = (orderId, updates) => setOrders((current) => current.map((order) => order.id === orderId ? { ...order, ...updates } : order))

  const finishIfPaidAndDelivered = (order, updates) => {
    const completed = (updates.delivered ?? order.delivered) && (updates.paid ?? order.paid) && (updates.invoiceSent ?? order.invoiceSent)
    if (completed) return { ...updates, stage: 'done', status: 'Dokončeno' }
    return updates
  }

  const runAction = (order, action) => {
    if (action === 'diagnostic') { setDialog({ type: 'diagnostic', order }); return }
    if (action === 'repair') { setDialog({ type: 'repair', order }); return }

    if (action === 'check-stock' || action === 'pick-parts') {
      const missingParts = order.requiredParts.filter((sku) => (parts.find((part) => part.sku === sku)?.quantity || 0) < 1)
      if (missingParts.length) {
        const updates = { stage: 'waiting_parts', status: 'Nedostatek dílů', missingParts, delayNotified: true, ediOrdered: true }
        updateOrder(order.id, updates)
        recordEvent(`Zjištěn nedostatek dílů pro ${order.id}; zákazník informován a EDI odesláno`)
        notify('Nedostupné díly byly objednány přes EDI; zákazník byl informován o zpoždění')
        return
      }
      if (action === 'pick-parts') {
        setParts((current) => current.map((part) => order.requiredParts.includes(part.sku) ? { ...part, quantity: part.quantity - 1 } : part))
        updateOrder(order.id, { stage: 'parts_handover', status: stageLabels.parts_handover, missingParts: [] })
        recordEvent(`Díly pro ${order.id} byly vychystány`)
        notify('Díly byly odečteny ze skladu a vychystány')
      } else {
        updateOrder(order.id, { stage: 'picking', status: stageLabels.picking, missingParts: [] })
        recordEvent(`Skladová dostupnost objednávky ${order.id} potvrzena`)
        notify('Díly jsou dostupné; objednávka čeká na vychystání')
      }
      return
    }

    if (action === 'receive-parts') {
      const needed = order.missingParts || []
      setParts((current) => current.map((part) => needed.includes(part.sku) ? { ...part, quantity: part.quantity + 1 } : part))
      updateOrder(order.id, { stage: 'picking', status: stageLabels.picking, missingParts: [], receivedAt: new Date().toLocaleDateString('cs-CZ') })
      recordEvent(`Příjem chybějících dílů pro ${order.id} zaevidován`)
      notify('Příjem dílů zaevidován; objednávka pokračuje k vychystání')
      return
    }

    const transitions = {
      'handover-parts': { stage: 'assembly', status: stageLabels.assembly },
      'shipment-details': { stage: 'warehouse_receipt', status: stageLabels.warehouse_receipt, shipmentDetailsSent: true },
      'warehouse-receipt': { stage: 'packing', status: stageLabels.packing, warehouseReceived: true },
      pack: { stage: 'carrier_handover', status: stageLabels.carrier_handover, packed: true },
      'carrier-handover': { stage: 'awaiting_delivery', status: stageLabels.awaiting_delivery, dispatched: true, dispatchedAt: new Date().toLocaleDateString('cs-CZ') },
    }
    if (action === 'hardware' || action === 'prepare-os') {
      const updates = action === 'hardware' ? { hardwareDone: true } : { osReady: true }
      const otherDone = action === 'hardware' ? order.osReady : order.hardwareDone
      if (otherDone) Object.assign(updates, { stage: 'diagnostics', status: stageLabels.diagnostics })
      updateOrder(order.id, updates)
      const taskLabel = action === 'hardware' ? 'Montáž počítače' : 'Příprava obrazu OS'
      recordEvent(`${taskLabel} pro ${order.id} dokončena`)
      notify(otherDone ? 'Obě přípravné větve dokončeny; lze spustit diagnostiku' : `${taskLabel} dokončena`)
      return
    }
    if (action === 'invoice') {
      const invoiceNumber = `FA-${new Date().getFullYear()}-${order.id.slice(-4)}`
      const invoiceDate = new Date()
      const dueDate = new Date(invoiceDate)
      dueDate.setDate(dueDate.getDate() + 14)
      const updates = finishIfPaidAndDelivered(order, {
        invoiceSent: true,
        invoiceNumber,
        invoicedAt: invoiceDate.toISOString().slice(0, 10),
        invoiceDueAt: dueDate.toISOString().slice(0, 10),
      })
      updateOrder(order.id, updates)
      recordEvent(`Elektronická faktura ${invoiceNumber} odeslána zákazníkovi`)
      notify(`Faktura ${invoiceNumber} vystavena a odeslána`)
      return
    }
    if (action === 'delivery' || action === 'payment') {
      const updates = action === 'delivery' ? { delivered: true, deliveredAt: new Date().toLocaleDateString('cs-CZ') } : { paid: true, paidAt: new Date().toLocaleDateString('cs-CZ') }
      const completeUpdates = finishIfPaidAndDelivered(order, updates)
      updateOrder(order.id, completeUpdates)
      const message = action === 'delivery' ? `Doručení objednávky ${order.id} potvrzeno` : `Platba objednávky ${order.id} zaevidována`
      recordEvent(message)
      notify(completeUpdates.stage === 'done' ? `${message}; objednávka dokončena` : message)
      return
    }
    if (transitions[action]) {
      updateOrder(order.id, transitions[action])
      const message = `${order.id}: ${transitions[action].status}`
      recordEvent(message)
      notify(message)
    }
  }

  const submitDialog = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    if (dialog.type === 'create') {
      const customer = String(formData.get('customer') || '').trim()
      const type = String(formData.get('type'))
      const configuration = type === 'stock' ? 'stock' : String(formData.get('configuration'))
      const requiredParts = configuration === 'gaming' ? ['CPU-INT-1470', 'MEM-DD5-32', 'GPU-4070-S'] : configuration === 'basic' ? ['CPU-INT-1470', 'MEM-DD5-32'] : []
      const nextId = Math.max(1842, ...orders.map((order) => Number(order.id.split('-').at(-1)) || 0)) + 1
      const missingParts = requiredParts.filter((sku) => (parts.find((part) => part.sku === sku)?.quantity || 0) < 1)
      const stage = type === 'stock' ? 'ready_dispatch' : missingParts.length ? 'waiting_parts' : 'picking'
      const order = { id: `OBJ-${new Date().getFullYear()}-${nextId}`, customer, type, configuration, status: stageLabels[stage], stage, createdAt: new Date().toLocaleDateString('cs-CZ'), total: configuration === 'gaming' ? 56200 : type === 'stock' ? 31490 : 42890, requiredParts, missingParts, hardwareDone: type === 'stock', osReady: type === 'stock', diagnosticAttempts: 0, defectCause: '', repairNote: '', shipmentDetailsSent: false, packed: false, dispatched: false, invoiceSent: false, delivered: false, paid: false, delayNotified: stage === 'waiting_parts', ediOrdered: stage === 'waiting_parts' }
      setOrders((current) => [order, ...current])
      setDialog(null)
      setActiveNav('Objednávky')
      recordEvent(`Objednávka ${order.id} přijata; systém ji zařadil do stavu ${stageLabels[stage]}`)
      notify(stage === 'waiting_parts' ? 'Nedostatek dílů zjištěn automaticky; zákazník informován a EDI odesláno' : `Objednávka přijata a směrována do kroku: ${stageLabels[stage]}`)
      return
    }

    const order = dialog.order
    if (dialog.type === 'diagnostic') {
      const result = String(formData.get('result'))
      const attempts = order.diagnosticAttempts + 1
      if (result === 'failed') {
        const defectCause = String(formData.get('defectCause') || '').trim()
        updateOrder(order.id, { stage: 'repair', status: stageLabels.repair, diagnosticAttempts: attempts, defectCause })
        recordEvent(`Diagnostika ${order.id} odhalila závadu: ${defectCause}`)
        notify('Závada uložena; objednávka předána k opravě')
      } else {
        updateOrder(order.id, { stage: 'ready_dispatch', status: stageLabels.ready_dispatch, diagnosticAttempts: attempts })
        recordEvent(`Diagnostika objednávky ${order.id} úspěšná`)
        notify('Diagnostika úspěšná; sestava je připravena k expedici')
      }
    } else {
      const repairNote = String(formData.get('repairNote') || '').trim()
      updateOrder(order.id, { stage: 'diagnostics', status: stageLabels.diagnostics, repairNote, repairedAt: new Date().toLocaleDateString('cs-CZ') })
      recordEvent(`Oprava objednávky ${order.id} zaznamenána; čeká na opakovanou diagnostiku`)
      notify('Oprava zaznamenána; sestava se vrací k diagnostice')
    }
    setDialog(null)
  }

  const openNewOrder = () => setDialog({ type: 'create' })
  const visibleOrders = orders.filter((order) => {
    const matchesSearch = `${order.id} ${order.customer} ${order.status}`.toLocaleLowerCase('cs').includes(search.toLocaleLowerCase('cs'))
    const stagesByNav = {
      Sklad: ['stock_check', 'waiting_parts', 'picking', 'parts_handover'],
      Montáž: ['assembly', 'diagnostics', 'repair'],
      Expedice: ['ready_dispatch', 'warehouse_receipt', 'packing', 'carrier_handover'],
      Fakturace: ['awaiting_delivery'],
    }
    return matchesSearch && (!stagesByNav[activeNav] || stagesByNav[activeNav].includes(order.stage))
  })
  const activeOrders = orders.filter((order) => order.stage !== 'done').length
  const inProduction = orders.filter((order) => ['assembly', 'diagnostics', 'repair'].includes(order.stage)).length
  const awaitingDispatch = orders.filter((order) => ['ready_dispatch', 'warehouse_receipt', 'packing', 'carrier_handover'].includes(order.stage)).length
  const completed = orders.filter((order) => order.stage === 'done').length
  const navTitle = activeNav === 'Přehled' ? 'Provozní přehled' : activeNav

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Boxes size={21} /></div><span>PROVENTO</span></div>
      <nav><p className="nav-label">OPERACE</p>{navItems.map(([label, Icon]) => <div className="nav-entry" key={label}><button title={label} className={activeNav === label ? 'nav-item active' : 'nav-item'} onClick={() => setActiveNav(label)}><Icon size={18} /><span>{label}</span>{label === 'Objednávky' && <b>{activeOrders}</b>}</button>{label === 'Fakturace' && <NeonFountain />}</div>)}</nav>
      <div className="sidebar-user"><div className="avatar">JP</div><div><strong>Jan Polák</strong><small>Správce provozu</small></div><MoreHorizontal size={17} /></div>
    </aside>

    <main className="main">
      <header className="topbar">
        <div className="search"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Hledat objednávky, zákazníky..." aria-label="Hledat objednávky" /><kbd>Ctrl K</kbd></div>
        <button className="icon-button" aria-label="Události" onClick={() => setActiveNav('Přehled')}><Bell size={19} /><i /></button>
      </header>

      <div className="content">
        <div className="page-heading"><div><p className="eyebrow">ŘÍZENÍ ZAKÁZEK A VÝROBY</p><h1>{activeNav === 'Přehled' ? 'Dobré ráno, Honzo' : navTitle}</h1></div><button className="primary" onClick={openNewOrder}><Plus size={18} />Nová objednávka</button></div>

        {activeNav === 'Přehled' && <>
          <section className="metrics">
            <article><div className="metric-icon blue"><ClipboardList size={20} /></div><div><p>Aktivní objednávky</p><h2>{activeOrders}</h2><small>Včetně čekajících na díly</small></div></article>
            <article><div className="metric-icon purple"><Factory size={20} /></div><div><p>Ve výrobě</p><h2>{inProduction}</h2><small>Montáž, diagnostika a opravy</small></div></article>
            <article><div className="metric-icon orange"><Clock3 size={20} /></div><div><p>K expedici</p><h2>{awaitingDispatch}</h2><small>Čekají na další úkon skladu</small></div></article>
            <article><div className="metric-icon green"><CheckCircle2 size={20} /></div><div><p>Dokončené</p><h2>{completed}</h2><small>Doručeno, uhrazeno a vyfakturováno</small></div></article>
          </section>
          <section className="grid-row">
            <article className="panel pipeline-panel"><div className="panel-head"><div><h2>Tok objednávek</h2><p>Aktuální rozpracovanost</p></div><MoreHorizontal size={18} /></div><div className="pipeline">{[['Příjem', orders.length, 'success', null], ['Sklad', orders.filter((order) => ['stock_check', 'waiting_parts', 'picking', 'parts_handover'].includes(order.stage)).length, 'success', 'Sklad'], ['Montáž', inProduction, 'blue', 'Montáž'], ['Expedice', awaitingDispatch, 'orange', 'Expedice'], ['Fakturace', orders.filter((order) => order.stage === 'awaiting_delivery').length, 'purple', 'Fakturace']].map(([label, count, tone, nav]) => <button className="pipeline-step" key={label} onClick={() => nav && setActiveNav(nav)}><div className={`pipeline-dot ${tone}`}>{count}</div><div><strong>{label}</strong><small>{label === 'Příjem' ? 'Celkem objednávek' : 'Otevřené úkoly'}</small></div></button>)}</div></article>
            <article className="panel activity-panel"><div className="panel-head"><div><h2>Poslední události</h2><p>Provozní historie systému</p></div></div><div className="activity-list">{events.slice(0, 4).map((event, index) => <div key={event.id}><span className={`activity-icon ${index === 0 ? 'blue' : 'success'}`}>{index === 0 ? <Clock3 size={15} /> : <CheckCircle2 size={15} />}</span><p><strong>{event.text}</strong><small>{event.time}</small></p></div>)}</div></article>
          </section>
          <section className="panel stock-panel overview-stock"><div className="panel-head"><div><h2>Dostupnost skladu</h2><p>Komponenty pod minimální zásobou</p></div><button className="text-button" onClick={() => setActiveNav('Sklad')}>Otevřít sklad</button></div><div className="stock-list">{parts.map((part) => <div className="stock-row" key={part.sku}><div className="part-icon"><Boxes size={18} /></div><div><strong>{part.name}</strong><small>{part.sku}</small></div><div className={`stock-count ${part.quantity < part.minimum ? 'stock-low' : ''}`}><b>{part.quantity}</b> / {part.minimum}<small>ks / min.</small></div></div>)}</div></section>
        </>}

        {activeNav === 'Sklad' && <section className="panel stock-panel stock-view"><div className="panel-head"><div><h2>Skladové položky</h2><p>Stav zásob a čekající příjmy od dodavatele</p></div><span className="section-count">{parts.length} položky</span></div><div className="stock-list">{parts.map((part) => <div className="stock-row" key={part.sku}><div className="part-icon"><Boxes size={18} /></div><div><strong>{part.name}</strong><small>{part.sku}</small></div><div className={`stock-count ${part.quantity < part.minimum ? 'stock-low' : ''}`}><b>{part.quantity}</b> / {part.minimum}<small>ks / min.</small></div></div>)}</div><p className="module-note"><AlertTriangle size={15} /> Příjem přiřazený k EDI objednávce automaticky navýší skladovou zásobu a obnoví workflow zakázky.</p></section>}

        {activeNav !== 'Přehled' && activeNav !== 'Sklad' && activeNav !== 'Fakturace' && <section className="panel full-view"><div className="panel-head"><div><h2>{activeNav === 'Objednávky' ? 'Všechny objednávky' : `${activeNav} · čekající úkoly`}</h2><p>Objednávky seřazené podle aktuálního kroku procesu</p></div><span className="section-count">{visibleOrders.length} úkolů</span></div><OrderTable orders={visibleOrders} parts={parts} onAction={runAction} onOpenDiagnostic={(order) => setDialog({ type: 'diagnostic', order })} onOpenRepair={(order) => setDialog({ type: 'repair', order })} /></section>}

        {activeNav === 'Fakturace' && <InvoiceCenter orders={orders} onAction={runAction} />}

        {activeNav === 'Přehled' && <section className="panel full-view overview-orders"><div className="panel-head"><div><h2>Objednávky a navazující úkoly</h2><p>Vyberte akci pro pokračování v životním cyklu zakázky</p></div><button className="text-button" onClick={() => setActiveNav('Objednávky')}>Zobrazit všechny</button></div><OrderTable orders={visibleOrders.slice(0, 5)} parts={parts} onAction={runAction} onOpenDiagnostic={(order) => setDialog({ type: 'diagnostic', order })} onOpenRepair={(order) => setDialog({ type: 'repair', order })} /></section>}
      </div>
    </main>

    {dialog && <div className="modal-backdrop" onMouseDown={() => setDialog(null)}><form className="modal" onSubmit={submitDialog} onMouseDown={(event) => event.stopPropagation()}>
      <div className="modal-head"><div><p className="eyebrow">{dialog.type === 'create' ? 'PŘÍJEM OBJEDNÁVKY' : dialog.type === 'diagnostic' ? 'KONTROLA SESTAVY' : 'ZÁZNAM O OPRAVĚ'}</p><h2>{dialog.type === 'create' ? 'Založit objednávku' : dialog.type === 'diagnostic' ? `Diagnostika ${dialog.order.id}` : `Oprava ${dialog.order.id}`}</h2></div><button type="button" className="icon-button" aria-label="Zavřít" onClick={() => setDialog(null)}><X size={18} /></button></div>
      {dialog.type === 'create' && <>
        <label>Zákazník<input name="customer" placeholder="Jméno zákazníka" required autoFocus /></label>
        <label>Typ objednávky<select name="type" defaultValue="custom"><option value="custom">Zakázková sestava</option><option value="stock">Předem sestavená skladem</option></select></label>
        <label>Konfigurace<select name="configuration" defaultValue="basic"><option value="basic">Základní sestava · CPU a RAM</option><option value="gaming">Herní sestava · CPU, RAM a GPU</option></select></label>
        <p className="form-hint">Po založení systém nastaví počáteční stav a provede kontrolu požadovaných skladových dílů.</p>
      </>}
      {dialog.type === 'diagnostic' && <>
        <label>Výsledek automatizovaného testu<select name="result" defaultValue="passed"><option value="passed">Úspěšný · bez závady</option><option value="failed">Neúspěšný · zaznamenat závadu</option></select></label>
        <label>Popis závady při neúspěchu<input name="defectCause" placeholder="Např. nestabilní paměťový modul" /></label>
        <p className="form-hint">Po neúspěšném testu se uloží příčina a objednávka přejde do opravy. Úspěšný test uvolní sestavu k expedici.</p>
      </>}
      {dialog.type === 'repair' && <>
        <div className="defect-summary"><CircleAlert size={16} /><span>Zjištěná závada: {dialog.order.defectCause || 'Neuvedena'}</span></div>
        <label>Provedená oprava<input name="repairNote" placeholder="Popište provedenou opravu" required autoFocus /></label>
        <p className="form-hint">Po uložení se sestava vrátí do diagnostiky a spustí se opakovaný test.</p>
      </>}
      <div className="modal-actions"><button type="button" className="secondary" onClick={() => setDialog(null)}>Zrušit</button><button type="submit" className="primary">{dialog.type === 'create' ? 'Přijmout objednávku' : dialog.type === 'diagnostic' ? 'Uložit výsledek' : 'Uložit opravu'}</button></div>
    </form></div>}
    {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
  </div>
}

export default WorkflowApp