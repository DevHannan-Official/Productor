"use server";
import { getCurrentUser } from "@/lib/auth-session";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const fetchActiveTracking = async () => {
  const userId = (await getCurrentUser())?.id;
  const activeActivity = await prisma.activity.findFirst({
    where: {
      userId,
      endTime: null,
    },
  });

  return activeActivity;
};

export const startTracking = async (title: string, projectId: string) => {
  const userId = (await getCurrentUser())?.id;

  const now = new Date();

  const activity = await prisma.$transaction(async (tx) => {
    const activeEntry = await tx.activity.findFirst({
      where: {
        userId,
        endTime: null,
      },
    });

    if (activeEntry) {
      const duration = Math.max(
        0,
        Math.floor((now.getTime() - activeEntry.startTime.getTime()) / 1000),
      );
      await tx.activity.update({
        where: {
          id: activeEntry.id,
        },
        data: {
          endTime: now,
          duration,
        },
      });
    }

    return await tx.activity.create({
      data: {
        title,
        projectId,
        userId: userId as string,
        startTime: now,
      },
    });
  });

  revalidatePath("/tracking");

  return activity;
};

export async function stopTracking(entryId: string) {
  const user = await getCurrentUser();

  const entry = await prisma.activity.findUnique({
    where: { id: entryId, userId: user?.id },
  });

  if (!entry || entry.endTime) return null;

  const now = new Date();
  const duration = Math.max(
    0,
    Math.floor((now.getTime() - entry.startTime.getTime()) / 1000),
  );

  const updated = await prisma.activity.update({
    where: { id: entry.id },
    data: { endTime: now, duration },
  });

  revalidatePath("/dashboard");
  return updated;
}
