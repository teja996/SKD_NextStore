"use server"

import prisma from '@/lib/prisma'
import { z } from "zod"
import fs from "fs/promises"
import { notFound, redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import type { Size, Gender } from "@/generated/prisma/client"

const addSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  priceInPaise: z.coerce.number().int().min(1),
  stock: z.coerce.number().int().min(0),
  gender: z.enum(["Boy", "Girl"]),
  coverImage: z.any(),
  size: z.array(z.enum(["XS", "S", "M", "L", "XL"]))
})

export async function addProduct(prevState: unknown, formData: FormData) {
  const rawData: any = Object.fromEntries(formData.entries())
  rawData.size = formData.getAll("size")
  if (rawData.size.length === 0) {
    rawData.size = ["M"] // Default size if none selected
  }
  const coverImage = formData.get("coverImage")
  if (coverImage !== null) {
    rawData.coverImage = coverImage
  }
  const result = addSchema.safeParse(rawData)

  if (!result.success) {
    return result.error.formErrors.fieldErrors
  }

  const data = result.data

  await fs.mkdir("public/products", { recursive: true })
  const imagePath = `/products/${crypto.randomUUID()}-${data.coverImage.name}`
  await fs.writeFile(
    `public${imagePath}`,
    Buffer.from(await data.coverImage.arrayBuffer())
  )

  await prisma.product.create({
    data: {
      isAvailableForPurchase: true,
      name: data.name,
      description: data.description,
      priceInPaise: data.priceInPaise,
      stock: data.stock,
      gender: data.gender as Gender,
      coverImage: imagePath,
      size: data.size as Size[],
      tags: [],
      orderItems: {
        create: [], 
      },
      images: [],
    },
  })

  revalidatePath("/")
  revalidatePath("/products")

  redirect("/admin/products")
}

const editSchema = addSchema.extend({
  coverImage: z.any().optional(),
})

export async function updateProduct(id: number, prevState: unknown, formData: FormData) {
  const rawData: any = Object.fromEntries(formData.entries())
  rawData.size = formData.getAll("size")
  if (rawData.size.length === 0) {
    rawData.size = ["M"] // Default size if none selected
  }
  const coverImage = formData.get("coverImage")
  if (coverImage !== null) {
    rawData.coverImage = coverImage
  }
  const result = editSchema.safeParse(rawData)

  if (!result.success) {
    return result.error.formErrors.fieldErrors
  }

  const data = result.data
  const product = await prisma.product.findUnique({ where: { id } })
  if (product == null) return notFound()

  let imagePath = product.coverImage
  if (data.coverImage && data.coverImage.size > 0) {
    await fs.unlink(`public${product.coverImage}`)
    imagePath = `/products/${crypto.randomUUID()}-${data.coverImage.name}`
    await fs.writeFile(
      `public${imagePath}`,
      Buffer.from(await data.coverImage.arrayBuffer())
    )
  }

  await prisma.product.update({
    where: { id },
    data: {
      name: data.name,
      description: data.description,
      priceInPaise: data.priceInPaise,
      stock: data.stock,
      gender: data.gender,
      coverImage: imagePath,
      size: data.size as Size[],
    },
  })

  revalidatePath("/")
  revalidatePath("/products")

  redirect("/admin/products")
}

export async function toggleProductAvailability(id: number, isAvailableForPurchase: boolean) {
  await prisma.product.update({ where: { id }, data: { isAvailableForPurchase } })

  revalidatePath("/")
  revalidatePath("/products")
}

export async function deleteProduct(id: number) {
  const product = await prisma.product.delete({ where: { id } })
  if (product == null) return notFound()

  await fs.unlink(`public${product.coverImage}`)
  revalidatePath("/")
  revalidatePath("/products")
}
