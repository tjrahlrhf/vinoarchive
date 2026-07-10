"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createWine,
  deleteWine,
  updateWine,
  WINE_TYPES,
  type WineInput,
  type WineType,
} from "@/lib/wines";

function text(form: FormData, key: string): string {
  return String(form.get(key) ?? "").trim();
}

function optionalInt(form: FormData, key: string): number | null {
  const v = text(form, key);
  if (!v) return null;
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? n : null;
}

function optionalFloat(form: FormData, key: string): number | null {
  const v = text(form, key);
  if (!v) return null;
  const n = Number.parseFloat(v);
  return Number.isFinite(n) ? n : null;
}

function parseWineForm(form: FormData): WineInput {
  const name = text(form, "name");
  if (!name) throw new Error("Name is required");

  const rawType = text(form, "type");
  const type: WineType = (WINE_TYPES as readonly string[]).includes(rawType)
    ? (rawType as WineType)
    : "red";

  const rating = optionalInt(form, "rating");

  return {
    name,
    producer: text(form, "producer"),
    vintage: optionalInt(form, "vintage"),
    type,
    grape: text(form, "grape"),
    region: text(form, "region"),
    country: text(form, "country"),
    quantity: Math.max(0, optionalInt(form, "quantity") ?? 1),
    price: optionalFloat(form, "price"),
    rating: rating === null ? null : Math.min(100, Math.max(50, rating)),
    drink_from: optionalInt(form, "drink_from"),
    drink_until: optionalInt(form, "drink_until"),
    notes: text(form, "notes"),
  };
}

export async function addWineAction(form: FormData): Promise<void> {
  const id = createWine(parseWineForm(form));
  revalidatePath("/");
  redirect(`/wines/${id}`);
}

export async function updateWineAction(
  id: number,
  form: FormData
): Promise<void> {
  updateWine(id, parseWineForm(form));
  revalidatePath("/");
  revalidatePath(`/wines/${id}`);
  redirect(`/wines/${id}`);
}

export async function deleteWineAction(id: number): Promise<void> {
  deleteWine(id);
  revalidatePath("/");
  redirect("/");
}
