import type { Metadata } from "next";
import KitKlienClient from "@/components/KitKlienClient";

export const metadata: Metadata = {
  title: "Kit Klien & Pemasaran — Mazarin Digital",
  description:
    "4 Dokumen Fondasi, Template Marketing Plan Bilingual, dan Pitch Deck 9 Slide yang mudah diisi lewat HP.",
};

export default function KitKlienPage() {
  return <KitKlienClient />;
}
