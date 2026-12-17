// components/ui/BreadCrumb.tsx
import Link from 'next/link';

interface BreadcrumbItem {
    label: string;
    href?: string;
    active?: boolean;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-[#561A16]">
            <ol className="flex flex-wrap items-center gap-2">
                {items.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                        {item.href ? (
                            <Link href={item.href} className="transition-colors duration-150 hover:text-[#C6441C] hover:underline underline-offset-4">
                                {item.label}
                            </Link>
                        ) : (
                            <span aria-current={item.active ? 'page' : undefined} className={item.active ? 'font-medium' : ''}>
                                {item.label}
                            </span>
                        )}
                        {index < items.length - 1 && <span aria-hidden>/</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
