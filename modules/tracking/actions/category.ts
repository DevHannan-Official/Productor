// app/actions/category.ts
"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createCategory(formData: {
  title: string;
  icon: string;
}) {
  const title = formData.title.trim();
  if (!title) throw new Error("Category title is required");

  const category = await prisma.activityCategory.create({
    data: {
      title,
      icon: formData.icon || "FlagIcon",
    },
  });

  revalidatePath("/categories");
  return category;
}
