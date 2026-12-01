import type { MetadataRoute } from "next";
import { allSubcategoryParams, getProducts, productPath } from "@/lib/catalog";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const lastModified = new Date();
  const pages = ["", "/trade", "/quote", "/search"].map((path) => ({
    url: `${site}${path || "/"}`,
    lastModified,
  }));
  const listings = allSubcategoryParams().map((params) => ({
    url: `${site}/shop/${params.category}/${params.subcategory}`,
    lastModified,
  }));
  const products = getProducts().map((product) => ({
    url: `${site}${productPath(product)}`,
    lastModified,
  }));
  return [...pages, ...listings, ...products];
}
