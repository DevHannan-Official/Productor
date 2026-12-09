"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth-session";

export async function createProject(formData: { title: string; icon: string }) {
  const userId = (await getCurrentUser())?.id;
  const title = formData.title.trim();
  if (!title) throw new Error("Project title is required");

  const project = await prisma.project.create({
    data: {
      userId: userId as string,
      title,
      icon: formData.icon || "FlagIcon",
    },
  });

  revalidatePath("/categories");
  return project;
}

export async function fetchAllProjects() {
  const projects = await prisma.project.findMany({});
  return projects;
}
