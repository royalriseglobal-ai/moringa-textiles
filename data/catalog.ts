export type CategoryId = "All" | "CAORLE Cashmere" | "Senator Yards" | "PETERSBURG Lace" | "Getzner Brocade" | "Leather Palms" | "Zanna Caps";

export interface PurchaseOption {
  label: string;
  price: number;
  unitNote: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, "All">;
  image: string;
  fallbackColor: string;
  accentColor: string;
  specs: string;
  badge?: string;
  description: string;
  options: PurchaseOption[];
}

export const STORE_CONFIG = {
  brandName: "MORINGA TEXTILES",
  tagline: "Kantin Kwari Market · Kano",
  marketLocation: "Shop Block C, Kantin Kwari Market, Kano State, Nigeria",
  whatsappNumber: "2348162611075",
  whatsappDisplay: "0816 261 1075",
  callNumber: "+2348085041215",
  callDisplay: "0808 504 1215",
  hours: "Mon – Sat: 8:30 AM – 6:30 PM",
};
export const CATEGORIES: CategoryId[] = [
  "All",
  "CAORLE Cashmere",
  "Senator Yards",
  "PETERSBURG Lace",
  "Getzner Brocade",
  "Leather Palms",
  "Zanna Caps",
];

export const PRODUCTS: ProductItem[] = [
  {
    "id": "item-01",
    "name": "Item #01 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.57 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-02",
    "name": "Item #02 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.57.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-03",
    "name": "Item #03 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.58 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-04",
    "name": "Item #04 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.58 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-05",
    "name": "Item #05 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.58 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-06",
    "name": "Item #06 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.58 (4).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-07",
    "name": "Item #07 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.58.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-08",
    "name": "Item #08 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.59 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-09",
    "name": "Item #09 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.59 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-10",
    "name": "Item #10 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.59 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-11",
    "name": "Item #11 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.58.59.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-12",
    "name": "Item #12 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.00 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-13",
    "name": "Item #13 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.00 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-14",
    "name": "Item #14 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.00 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-15",
    "name": "Item #15 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.00 (4).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-16",
    "name": "Item #16 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.00.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-17",
    "name": "Item #17 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.01 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-18",
    "name": "Item #18 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.01 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-19",
    "name": "Item #19 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.01 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-20",
    "name": "Item #20 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.01.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-21",
    "name": "Item #21 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.02 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-22",
    "name": "Item #22 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.02 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-23",
    "name": "Item #23 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.02 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-24",
    "name": "Item #24 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.02 (4).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-25",
    "name": "Item #25 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.02.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-26",
    "name": "Item #26 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.03 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-27",
    "name": "Item #27 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.03 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-28",
    "name": "Item #28 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.03 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-29",
    "name": "Item #29 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.03 (4).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-30",
    "name": "Item #30 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.03.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-31",
    "name": "Item #31 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.04 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-32",
    "name": "Item #32 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.04 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-33",
    "name": "Item #33 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.04 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-34",
    "name": "Item #34 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.04.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-35",
    "name": "Item #35 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.05 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-36",
    "name": "Item #36 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.05 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-37",
    "name": "Item #37 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.05 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-38",
    "name": "Item #38 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.05.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-39",
    "name": "Item #39 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.06 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-40",
    "name": "Item #40 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.06 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-41",
    "name": "Item #41 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 20.59.06.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-42",
    "name": "Item #42 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.12 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-43",
    "name": "Item #43 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.12 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-44",
    "name": "Item #44 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.12 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-45",
    "name": "Item #45 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.12.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-46",
    "name": "Item #46 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.13 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-47",
    "name": "Item #47 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.13 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-48",
    "name": "Item #48 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.13 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-49",
    "name": "Item #49 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.13.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-50",
    "name": "Item #50 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.26 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-51",
    "name": "Item #51 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.26 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-52",
    "name": "Item #52 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.26 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-53",
    "name": "Item #53 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.26.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-54",
    "name": "Item #54 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.27 (1).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-55",
    "name": "Item #55 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.27 (2).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-56",
    "name": "Item #56 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.27 (3).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-57",
    "name": "Item #57 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.27 (4).jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-58",
    "name": "Item #58 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.27.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  },
  {
    "id": "item-59",
    "name": "Item #59 — Edit Name",
    "brand": "Kantin Kwari Market",
    "category": "CAORLE Cashmere",
    "image": "/products/WhatsApp Image 2026-11-29 at 21.16.28.jpeg",
    "fallbackColor": "#243B5E",
    "accentColor": "#C5A059",
    "specs": "150cm Width · Wholesale & Retail",
    "description": "Available at Kantin Kwari Market, Kano with nationwide delivery.",
    "options": [
      {
        "label": "4 Yards (Kaftan)",
        "price": 18000,
        "unitNote": "₦4,500/yd"
      },
      {
        "label": "5 Yards (Agbada)",
        "price": 22500,
        "unitNote": "₦4,500/yd"
      }
    ]
  }
];
