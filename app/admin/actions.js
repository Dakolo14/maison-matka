"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, isAdmin, passwordMatches, startSession } from "@/lib/auth";
import { createProperty, deleteProperty, setPublished, updateProperty } from "@/lib/db";
import { STATUSES } from "@/lib/properties";

// Refresh every public page that shows listings.
function refreshSite() {
  updateTag("properties");
  revalidatePath("/", "layout");
}

export async function login(_prev, formData) {
  if (!passwordMatches(formData.get("password") ?? "")) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return { error: "That password isn't right." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

const text = (formData, key, max = 200) =>
  String(formData.get(key) ?? "")
    .trim()
    .slice(0, max);

function readProperty(formData) {
  let images = [];
  try {
    images = JSON.parse(formData.get("images") || "[]");
  } catch {}
  images = images.filter((u) => typeof u === "string" && /^(https:\/\/|\/images\/)/.test(u)).slice(0, 20);

  const price = Number(String(formData.get("price") ?? "").replace(/[^\d.]/g, ""));
  const data = {
    title: text(formData, "title", 120),
    city: text(formData, "city", 60),
    type: text(formData, "type", 40),
    status: STATUSES.includes(formData.get("status")) ? formData.get("status") : STATUSES[0],
    price: Number.isFinite(price) ? Math.round(price) : NaN,
    beds: text(formData, "beds", 20),
    baths: text(formData, "baths", 20),
    sqft: text(formData, "sqft", 20),
    summary: text(formData, "summary", 200),
    desc: text(formData, "desc", 5000),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    images,
  };

  const errors = {};
  if (!data.title) errors.title = "Add a title.";
  if (!data.city) errors.city = "Add a city.";
  if (!Number.isFinite(data.price) || data.price <= 0) errors.price = "Enter a price in dollars.";
  if (!images.length) errors.images = "Add at least one photo.";
  return { data, errors };
}

export async function saveProperty(_prev, formData) {
  if (!(await isAdmin())) return { error: "You've been signed out. Sign in again and retry." };

  const id = formData.get("id");
  const { data, errors } = readProperty(formData);
  if (Object.keys(errors).length) return { error: "Please fix the highlighted fields.", errors };

  let savedId;
  try {
    if (id) {
      await updateProperty(id, data);
      savedId = id;
    } else {
      savedId = await createProperty(data);
    }
  } catch (err) {
    console.error("saveProperty failed", err);
    return { error: "Couldn't save. Please try again in a moment." };
  }

  refreshSite();
  redirect(`/admin?saved=${savedId}`);
}

export async function togglePublished(formData) {
  if (!(await isAdmin())) redirect("/admin/login");
  await setPublished(formData.get("id"), formData.get("published") === "true");
  refreshSite();
}

export async function removeProperty(formData) {
  if (!(await isAdmin())) redirect("/admin/login");
  await deleteProperty(formData.get("id"));
  refreshSite();
  redirect("/admin?deleted=1");
}
