export type Availability = "in_stock" | "low_stock" | "available_to_order";

export type PurchaseMode = "priced" | "quote";

export type Subcategory = {
  slug: string;
  name: string;
  description: string;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
  quoteLed: boolean;
  subcategories: Subcategory[];
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  priceExVat: number | null;
  brand: string;
  type: string;
  availability: Availability;
  image: string;
  categorySlug: string;
  subcategorySlug: string;
  featured: boolean;
  purchaseMode: PurchaseMode;
  unit: string;
  dimensionsRelevant: boolean;
};

export type BasketLine = {
  productId: string;
  quantity: number;
};

export type CustomerDetails = {
  name: string;
  email: string;
  telephone: string;
};

export type Fulfilment =
  | { method: "collection" }
  | {
      method: "delivery";
      address: string;
      city: string;
      postcode: string;
      instructions: string;
    };

export type OrderLine = {
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  unitPriceExVat: number;
  lineTotalExVat: number;
};

export type Order = {
  reference: string;
  createdAt: string;
  customer: CustomerDetails;
  fulfilment: Fulfilment;
  lines: OrderLine[];
  subtotalExVat: number;
  deliveryExVat: number;
  vat: number;
  totalIncVat: number;
  demonstration: true;
};

export type QuoteEnquiry = {
  reference: string;
  createdAt: string;
  name: string;
  email: string;
  telephone: string;
  requirements: string;
  dimensions: string;
  quantity: string;
  postcode: string;
  instructions: string;
  productId?: string;
  productName?: string;
  intent?: string;
  demonstration: true;
};
