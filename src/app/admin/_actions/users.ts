"use server"

import prisma from '@/lib/prisma'
import { notFound } from "next/navigation"

export async function deleteUser(id: string) {
  const userId = Number(id);
  if (isNaN(userId)) return notFound();

  const user = await prisma.user.delete({
    where: { id: userId },
  })

  if (user == null) return notFound()

  return user
}
