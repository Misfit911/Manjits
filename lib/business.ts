export const business = {
  name: "Manjits Limited",
  shortName: "Manjits",
  addressLines: ["304–310 Alcester Road", "Moseley, Birmingham", "B13 8LJ"],
  addressSingle: "304–310 Alcester Road, Moseley, Birmingham, B13 8LJ",
  phoneDisplay: "0121 449 5759",
  phoneTel: "+441214495759",
  email: "sales@manjitsltd.com",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=304-310%20Alcester%20Road%2C%20Moseley%2C%20Birmingham%2C%20B13%208LJ",
  openingHours: [
    { label: "Monday–Friday", value: "7:30 AM–4:45 PM" },
    { label: "Saturday", value: "8:00 AM–3:30 PM" },
    { label: "Sunday", value: "Closed" },
  ],
  hoursNote:
    "Public listings differ — call the trade counter to confirm today’s hours.",
  copyrightYear: 2026,
} as const;

export const demoNotice =
  "Demonstration data until verified by Manjits. Product names, prices, stock levels and delivery charges are samples, not live inventory.";

export const illustrativeDeliveryNote =
  "Manjits offers delivery. The £18.00 ex VAT figure is an illustrative example for this demonstration, not a published tariff, radius or minimum order.";
