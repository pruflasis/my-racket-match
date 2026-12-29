"use client";

import React, { useState, useTransition } from "react";
import type { AffiliateLinkWithGear } from "@/lib/admin/actions-affiliate";
import type { AdminGearItem, AffiliateFormData } from "@/lib/admin/types";
import type { AffiliatePlatform } from "@/types/database";
import {
  upsertAffiliateLinkAction,
  toggleAffiliateStockAction,
  deleteAffiliateLinkAction,
} from "@/lib/admin/actions-affiliate";
import { Plus, ExternalLink, Trash2, Loader2, X, Check } from "lucide-react";

interface AffiliateManagerProps {
  initialLinks: AffiliateLinkWithGear[];
  gearItems: AdminGearItem[];
}

export function AffiliateManager({ initialLinks, gearItems }: AffiliateManagerProps) {
  const [links, setLinks] = useState(initialLinks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const [form, setForm] = useState<AffiliateFormData>({
    gear_id: gearItems[0]?.id || "",
    platform: "shopee",
    shop_name: "Official Flagship Store",
    current_price: 3500,
    affiliate_url: "",
    is_official_mall: true,
    is_active: true,
  });

  const handleToggle = (id: string, currentStatus: boolean) => {
    setTogglingId(id);
    startTransition(async () => {
      const res = await toggleAffiliateStockAction(id, !currentStatus);
      if (res.success) {
        setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, is_active: !currentStatus } : l)));
      }
      setTogglingId(null);
    });
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("ยืนยันการลบลิงก์นี้?")) return;
    startTransition(async () => {
      const res = await deleteAffiliateLinkAction(id);
      if (res.success) setLinks((prev) => prev.filter((l) => l.id !== id));
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await upsertAffiliateLinkAction(form);
      if (res.success) {
        setIsModalOpen(false);
        window.location.reload();
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">จัดการลิงก์ร้านค้าพันธมิตร</h1>
          <p className="mt-1 text-xs text-slate-500">
            ระบบจัดการลิงก์ Shopee / Lazada / Supersports แยกตามรุ่นไม้ พร้อมสวิตช์ In-stock
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm({ gear_id: gearItems[0]?.id || "", platform: "shopee", shop_name: "Official Store", current_price: 3500, affiliate_url: "", is_official_mall: true, is_active: true });
            setIsModalOpen(true);
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-500"
        >
          <Plus className="h-4 w-4" />
          <span>+ เพิ่มลิงก์ร้านค้า</span>
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase text-slate-500">
              <th className="py-3 px-4">รุ่นไม้แบด</th>
              <th className="py-3 px-3">แพลตฟอร์ม</th>
              <th className="py-3 px-3">ร้านค้า</th>
              <th className="py-3 px-3">ราคา</th>
              <th className="py-3 px-3">สถานะสินค้า (In-Stock)</th>
              <th className="py-3 px-4 text-right">การจัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {links.length > 0 ? (
              links.map((link) => (
                <tr key={link.id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4 font-bold text-slate-900">{link.gear?.model_name || "ไม่ระบุรุ่น"}</td>
                  <td className="py-3 px-3">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-700">
                      {link.platform}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600">{link.shop_name || "-"}</td>
                  <td className="py-3 px-3 font-semibold text-slate-800">฿{link.current_price?.toLocaleString() || "-"}</td>
                  <td className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => handleToggle(link.id, link.is_active)}
                      disabled={togglingId === link.id}
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        link.is_active ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {link.is_active ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                      <span>{link.is_active ? "In-Stock" : "Out-of-Stock"}</span>
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <a href={link.affiliate_url} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-emerald-600">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button type="button" onClick={() => handleDelete(link.id)} className="text-slate-400 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={6} className="py-8 text-center text-slate-400">ยังไม่มีข้อมูลลิงก์ร้านค้า</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="text-base font-bold text-slate-900">เพิ่ม/แก้ไข ลิงก์ร้านค้า</h2>
              <button type="button" onClick={() => setIsModalOpen(false)} className="rounded-lg p-1 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700">เลือกรุ่นไม้แบด *</label>
                <select
                  value={form.gear_id}
                  onChange={(e) => setForm({ ...form, gear_id: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                >
                  {gearItems.map((g) => (
                    <option key={g.id} value={g.id}>{g.model_name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700">แพลตฟอร์ม *</label>
                  <select
                    value={form.platform}
                    onChange={(e) => setForm({ ...form, platform: e.target.value as AffiliatePlatform })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="shopee">Shopee</option>
                    <option value="lazada">Lazada</option>
                    <option value="supersports">Supersports</option>
                    <option value="amazon">Amazon</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700">ราคาปัจจุบัน (THB)</label>
                  <input
                    type="number"
                    value={form.current_price}
                    onChange={(e) => setForm({ ...form, current_price: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-700">ชื่อร้านค้า (Shop Name)</label>
                <input
                  type="text"
                  value={form.shop_name}
                  onChange={(e) => setForm({ ...form, shop_name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700">ลิงก์ Affiliate URL *</label>
                <input
                  required
                  type="url"
                  placeholder="https://..."
                  value={form.affiliate_url}
                  onChange={(e) => setForm({ ...form, affiliate_url: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="is_official"
                  checked={form.is_official_mall}
                  onChange={(e) => setForm({ ...form, is_official_mall: e.target.checked })}
                  className="rounded text-emerald-600"
                />
                <label htmlFor="is_official" className="text-slate-700 font-bold">Official Mall (ของแท้ 100%)</label>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-1.5 font-bold text-white hover:bg-emerald-500 shadow-xs"
                >
                  {isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>บันทึก</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
