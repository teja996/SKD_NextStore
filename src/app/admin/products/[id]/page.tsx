
import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma'
interface ProductPageProps {
    params: { id: string };
}

export default async function ProductPage({ params }: ProductPageProps) {
    const productId = parseInt(params.id);

    const product = await prisma.product.findUnique({
        where: { id: productId },
    });

    if (!product) {
        notFound();
    }

    return (
        <div>
            <h1>Product Details</h1>
            <p><strong>ID:</strong> {product.id}</p>
            <p><strong>Name:</strong> {product.name}</p>
            <p><strong>Description:</strong> {product.description}</p>
            <p><strong>Price:</strong> {product.priceInPaise}</p>
            {/* Add more fields as needed */}
        </div>
    );
}