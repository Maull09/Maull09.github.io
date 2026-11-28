"use client";

import { useState } from "react";
import type { Locale } from "@/i18n";

export function ReceiptDemo({ locale }: { locale: Locale }) {
  const [amount, setAmount] = useState("45000");
  const [saved, setSaved] = useState(false);
  const id = locale === "id";

  return (
    <section className="receipt-demo" aria-labelledby="receipt-demo-title">
      <h2 id="receipt-demo-title">{id ? "Coba peninjauan draf transaksi" : "Try reviewing a transaction draft"}</h2>
      <p>{id ? "Simulasi lokal dengan data contoh. Ubah nominal, lalu konfirmasi untuk melihat tahap akhir alur. Data hanya berlaku selama halaman ini terbuka." : "A local simulation using sample data. Edit the amount, then confirm to see the final workflow step. Data lasts only while this page is open."}</p>
      <form onSubmit={(event) => { event.preventDefault(); setSaved(true); }}>
        <p>{id ? "Struk contoh — makan siang, Rp45.000" : "Sample receipt — lunch, IDR45,000"}</p>
        <label htmlFor="receipt-amount">{id ? "Nominal draf (IDR)" : "Draft amount (IDR)"}</label>
        <input id="receipt-amount" type="number" min="1" max="1000000000" step="1" required
          value={amount} onChange={(event) => { setAmount(event.target.value); setSaved(false); }} />
        <button type="submit">{id ? "Konfirmasi contoh" : "Confirm example"}</button>
        <button type="button" onClick={() => { setAmount("45000"); setSaved(false); }}>{id ? "Ulangi" : "Reset"}</button>
        <p role="status">{saved ? (id ? "Simulasi selesai. Draf dikonfirmasi sebesar " : "Simulation complete. Draft confirmed for ") + new Intl.NumberFormat(locale, { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(amount)) : (id ? "Menunggu peninjauan dan konfirmasi." : "Waiting for review and confirmation.")}</p>
      </form>
    </section>
  );
}
