import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Products',
    description: 'Explore AKA Innovations software products including School ERP, Farm Mitra agri-ledger, and Health Connect architecture.',
    alternates: { canonical: '/products' },
};

export default function ProductsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
