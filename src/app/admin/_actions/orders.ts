"use server"

import prisma from "@/lib/prisma";
import { notFound } from "next/navigation"

export async function deleteOrder(id: number) {
  const order = await prisma.order.delete({
    where: { id: id },
  })

  if (order == null) return notFound()

  return order
}
