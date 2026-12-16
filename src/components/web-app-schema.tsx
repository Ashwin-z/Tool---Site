import { getToolBySlug } from "@/lib/tool-categories";

type Props = {
  slug: string;
  name?: string;
  description?: string;
  /** Full path when the page is not under /tools (translated pages). */
  path?: string;
  inLanguage?: string;
};

export default function WebAppSchema({ slug, name, description, path, inLanguage }: Props) {
  const tool = getToolBySlug(slug);
  const resolvedName = name ?? tool?.name ?? slug;
  const resolvedDesc = description ?? tool?.desc ?? "";

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${resolvedName} – ToolMint`,
    url: `https://toolmint.tools${path ?? `/tools/${slug}`}`,
    ...(inLanguage ? { inLanguage } : {}),
    description: resolvedDesc,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "Organization",
      name: "ToolMint",
      url: "https://toolmint.tools",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}