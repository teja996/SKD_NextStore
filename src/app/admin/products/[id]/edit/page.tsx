import prisma from '@/lib/prisma'
import { PageHeader } from "../../../_components/PageHeader"
import { ProductForm } from "../../_components/ProductForm"

export default async function EditProductPage(props: { params: { id: string } }) {
  const product = await prisma.product.findUnique({ where: { id: parseInt(await props.params.id) } })

  return (
    <>
      <PageHeader>Edit Product</PageHeader>
      <ProductForm product={product} />
    </>
  )
}
