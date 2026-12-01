import Link from "next/link";
import { brand } from "@/lib/config";
import { JsonLd } from "@/components/json-ld";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: new URL(item.path, brand.url).href,
          })),
        }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <span key={item.path} className="breadcrumb-item">
              {index > 0 && <span aria-hidden="true">/</span>}
              {last ? <span aria-current="page">{item.name}</span> : <Link href={item.path}>{item.name}</Link>}
            </span>
          );
        })}
      </nav>
    </>
  );
}
