"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { AdminGearItem } from "@/lib/admin/types";
import type { Brand } from "@/types/database";
import { GearFormModal } from "./GearFormModal";
import { deleteGearItemAction } from "@/lib/admin/actions-gear";
import { Search, Plus, Edit2, Trash2, Loader2 } from "lucide-react";

interface GearTableProps {
  initialItems: AdminGearItem[];
  brands: Brand[];
}

export function GearTable({ initialItems, brands }: GearTableProps) {
  const t = useTranslations("adminGear");
  const [items, setItems] = useState<AdminGearItem[]>(initialItems);
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminGearItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = items.filter((item) => {
    const s = search.toLowerCase();
    const match = item.model_name.toLowerCase().includes(s) || item.slug.toLowerCase().includes(s);
    return match && (selectedBrand === "all" || item.brand_id === selectedBrand);
  });

  const handleDelete = (id: string) => {
    if (!window.confirm(t("confirmDelete"))) return;
    setDeletingId(id);
    startTransition(async () => {
      const res = await deleteGearItemAction(id);
      if (res.success) setItems((prev) => prev.filter((i) => i.id !== id));
      setDeletingId(null);
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t("title")}</h1>
          <p className="mt-1 text-xs text-slate-500">{t("subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-500"
        >
          <Plus className="h-4 w-4" />
          <span>{t("addNew")}</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-10 pr-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
          />
        </div>
        <select
          value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 font-medium focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
        >
          <option value="all">{t("filterAllBrands")}</option>
          {brands.map((b) => (<option key={b.id} value={b.id}>{b.name}</option>))}
        </select>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase text-slate-500">
              <th className="py-3 px-4">{t("colModel")}</th>
              <th className="py-3 px-3">{t("colPrice")}</th>
              <th className="py-3 px-3">{t("colFlex")}</th>
              <th className="py-3 px-3">{t("colBalance")}</th>
              <th className="py-3 px-3">{t("colWeight")}</th>
              <th className="py-3 px-4 text-right">{t("colActions")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 relative">
                        {item.image_url ? (
                          <Image src={item.image_url} alt={item.model_name} fill className="object-cover" />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center text-xs">🏸</span>
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{item.model_name}</div>
                        <div className="text-[11px] text-slate-400">{item.brand?.name || item.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 font-semibold text-slate-800">฿{item.price_thb.toLocaleString()}</td>
                  <td className="py-3 px-3 capitalize text-slate-600">{item.shaft_flex || "-"}</td>
                  <td className="py-3 px-3 capitalize text-slate-600">{item.balance_type?.replace("_", " ") || "-"}</td>
                  <td className="py-3 px-3 text-slate-600">{item.weight_u || "-"}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                        className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-emerald-600"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id || isPending}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        {deletingId === item.id ? <Loader2 className="h-4 w-4 animate-spin text-red-500" /> : <Trash2 className="h-4 w-4" />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-400">
                  ไม่พบอุปกรณ์ที่ค้นหา
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <GearFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          brands={brands}
          initialData={editingItem}
          onSuccess={() => { window.location.reload(); }}
        />
      )}
    </div>
  );
}
