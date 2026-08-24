export interface ProductVariant { id: string; title: string; price: number; available: boolean; }
export interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }
export interface Product { id: string; title: string; slug: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; brand: string; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; inStock: boolean; }
export const products: Product[] = [
  {
    "id": "lifx-a19-smart-light-4-pack-homekit",
    "title": "LIFX A19 Smart Light 4-Pack - HomeKit",
    "slug": "lifx-a19-smart-light-4-pack-homekit",
    "description": "Four LIFX smart bulbs, one app, every room running exactly how you want it. At 1100 lumens each, these are bright enough to be your primary light in any space, not just accents, and with billions of colors plus a full warm-to-cool white range they do everything a modern smart bulb should. No hub, no",
    "longDescription": "Four LIFX smart bulbs, one app, every room running exactly how you want it. At 1100 lumens each, these are bright enough to be your primary light in any space, not just accents, and with billions of colors plus a full warm-to-cool white range they do everything a modern smart bulb should. No hub, no bridge, just Wi-Fi, the LIFX app, and each bulb set up in under 2 minutes. Schedules, scenes, and automations run your lighting automatically across every room, with voice control working straight out of the box with Alexa, Google Home, and Apple Home.",
    "price": 139.96,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/A19-E26_Non-MatterVersion_Homekit-4pk.jpg?v=1783912759",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_A19_HERO_Gallery.jpg?v=1763980665",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/07_LIFX_Colour_Schedule-Meditation_500px_c954b7d6-dc77-43e6-a3ce-e42682e5a558.jpg?v=1743747280"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "best_sellers",
      "clearance",
      "fixed_price_discount_7996"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lifx-a19-smart-light-4-pack-homekit-v1",
        "title": "Default Title",
        "price": 139.96,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "mirror",
    "title": "LIFX Smart Mirror - 1200 Lumens",
    "slug": "mirror",
    "description": "Smart lighting shouldn’t live only on your phone. The LIFX SuperColor Mirror brings intuitive, physical control into one of the most used spaces in your home. Designed for bathrooms and vanities, it pairs powerful front and backlighting with everyday-use modes like Make-Up Check and Anti-Fog — all b",
    "longDescription": "Smart lighting shouldn’t live only on your phone. The LIFX SuperColor Mirror brings intuitive, physical control into one of the most used spaces in your home. Designed for bathrooms and vanities, it pairs powerful front and backlighting with everyday-use modes like Make-Up Check and Anti-Fog — all built directly into the mirror.",
    "price": 249.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Mirror_US_Gallery_03.png?v=1775784254",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Mirror_HERO_On-3.jpg?v=1775709507",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Mirror_US_Gallery_04_66d0c317-a682-4aed-9654-faa25365c82e.jpg?v=1783902639",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Mirror_US_Gallery_14-1.jpg?v=1783902640",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Mirror_US_Gallery_13.jpg?v=1783902637"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "fixed_price_discount_5000",
      "New_Product"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "mirror-v1",
        "title": "Default Title",
        "price": 249.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "lifx-everyday-20ft-tape",
    "title": "LIFX Everyday 20ft (240\") Lightstrip Kit - 1000 Lumens",
    "slug": "lifx-everyday-20ft-tape",
    "description": "20ft of flexible lightstrip with 24 individually controllable zones, extendable to 40ft or cut to fit. Line cabinets, frame desks, or add ambience anywhere. Control with the included LIFX Controller, the app, or connect via Matter for seamless integration with Apple, Google, Alexa, and SmartThings.",
    "longDescription": "20ft of flexible lightstrip with 24 individually controllable zones, extendable to 40ft or cut to fit. Line cabinets, frame desks, or add ambience anywhere. Control with the included LIFX Controller, the app, or connect via Matter for seamless integration with Apple, Google, Alexa, and SmartThings. No hub, quick Wi-Fi setup, and energy efficient.\nPlease note: The LIFX Everyday lightstrip is not compatible with the LIFX SuperColor Lightstrip.",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Lightstrip-20ft_Everyday_LIFX_Packs_2025.jpg?v=1767738054",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_ED_Lightstrip_Kit_20__on.jpg?v=1767593865",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Everyday_Lightstrip_US_Gallery_03.jpg?v=1767738054"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "bogo",
      "morphing"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lifx-everyday-20ft-tape-v1",
        "title": "Everyday 240\" Kit",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "outdoor-permanent-lights-black",
    "title": "LIFX Outdoor SuperColor Permanent Lights 50ft Kit - Black",
    "slug": "outdoor-permanent-lights-black",
    "description": "Install once, leave them up all year. LIFX Outdoor Permanent Lights blend into your home with sleek black cabling and pack 2700 lumens across 30 individually addressable RGBW eave lights — crisp whites for everyday use, full SuperColor for holidays and events. Works across rooflines, patios, garages",
    "longDescription": "Install once, leave them up all year. LIFX Outdoor Permanent Lights blend into your home with sleek black cabling and pack 2700 lumens across 30 individually addressable RGBW eave lights — crisp whites for everyday use, full SuperColor for holidays and events. Works across rooflines, patios, garages, and entryways. No hub, no complicated setup, just smart outdoor lighting that stays.",
    "price": 199.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/String-Perm_50ft_LIFX_Pack_Black.jpg?v=1781753907",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Permanent_Outdoor_Black_On_76f0d5b9-b56f-4939-85a0-b95072c0d3d4.png?v=1762921190",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Permanent_Outdoor_Black_Off.png?v=1761714217",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Permanent_2.png?v=1762921512"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "4thofjuly",
      "fixed_price_discount_3999",
      "kit_builder_link",
      "morphing",
      "permanent_kit"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "outdoor-permanent-lights-black-v1",
        "title": "50ft Kit - Black",
        "price": 199.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "lifx-24-12skt-rgbw-sl-ext",
    "title": "LIFX Outdoor SuperColor String Lights 24ft Extension Only",
    "slug": "lifx-24-12skt-rgbw-sl-ext",
    "description": "Goodbye old-school string lights — hello hypnotic, vibe-setting outdoor lighting. Create shifting sunsets, rolling rainbows, or gently flowing icy whites, or set-and-forget with easy routines. Each bulb blends three color zones, casting reflections that feel like magic. Extend up to 72 ft. by joinin",
    "longDescription": "Goodbye old-school string lights — hello hypnotic, vibe-setting outdoor lighting. Create shifting sunsets, rolling rainbows, or gently flowing icy whites, or set-and-forget with easy routines. Each bulb blends three color zones, casting reflections that feel like magic. Extend up to 72 ft. by joining three sets. No bridge, no hub — just Wi-Fi (2.4GHz). Schedule it, build routines, or hit a quick preset and take your outdoor space from ordinary to extraordinary.",
    "price": 69.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/String_Extension_Outdoor_Pack.png?v=1763026933",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Outdoor_String_On_e0a744b8-4986-4de2-ab61-372affeb12d3.png?v=1762921191",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Outdoor_String_Off.png?v=1761527581",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/String_Inspo_3_4eb883b9-3ce1-4ac9-bad5-088d6ffdc6d6.png?v=1762921187"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "4thofjuly",
      "Accessories",
      "fixed_price_discount_1399",
      "kit_builder_link",
      "morphing",
      "string_extension"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lifx-24-12skt-rgbw-sl-ext-v1",
        "title": "24ft Extension Only",
        "price": 69.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "supercolor-6in-downlight-retrofit",
    "title": "LIFX SuperColor 6\" Downlight Retrofit - 1200 Lumens",
    "slug": "supercolor-6in-downlight-retrofit",
    "description": "An energy-efficient fixture designed to upgrade existing cans with brilliant smart lighting. With billions of colors plus tunable warm-to-cool whites, it adapts to every moment from dawn to dusk. Producing 1200 lumens from just 14.6 watts, it offers Wi-Fi control, dynamic effects, and seamless smart",
    "longDescription": "An energy-efficient fixture designed to upgrade existing cans with brilliant smart lighting. With billions of colors plus tunable warm-to-cool whites, it adapts to every moment from dawn to dusk. Producing 1200 lumens from just 14.6 watts, it offers Wi-Fi control, dynamic effects, and seamless smart home integrations. A deep baffle and interchangeable trims provide a modern finish, while the included E26 base makes installation simple.",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Downlight_6_Retro_Pack.png?v=1763026929",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_6__Canless_White_On_6c7cf6cc-be57-4898-92cb-310c67c38331.png?v=1762921174",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_6__Canless_White_Off.png?v=1761083359",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Downlight_DB_6in_Canless_US_Gallery_11.jpg?v=1762922339"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "bulk_pricing",
      "bulk_pricing_12_20",
      "bulk_pricing_4_10",
      "wellness"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "supercolor-6in-downlight-retrofit-v1",
        "title": "6\" Retrofit",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "lifx-everyday-a19-60w-rgbw-2pk",
    "title": "LIFX Everyday Smart Light 2-Pack - 800 Lumens",
    "slug": "lifx-everyday-a19-60w-rgbw-2pk",
    "description": "800 lumens, 90+ CRI, and billions of colors for every moment from wind-down to focus to play. Matter-supported and Wi-Fi direct, works with Apple, Google, Alexa, and SmartThings, no hub required. Screw them in, connect, and control via the LIFX app, voice, or automations. Up to 25,000 hours lifespan",
    "longDescription": "800 lumens, 90+ CRI, and billions of colors for every moment from wind-down to focus to play. Matter-supported and Wi-Fi direct, works with Apple, Google, Alexa, and SmartThings, no hub required. Screw them in, connect, and control via the LIFX app, voice, or automations. Up to 25,000 hours lifespan and energy-efficient to boot.",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/A19-E26_Everyday-LIFX_2Packs_2025.jpg?v=1763344536",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_ED_2PK_Bulb_2pack_on_v2_681f3478-7912-4ba0-b520-9c62a7f37531.png?v=1762921186",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_ED_2PK__Bulb_Off.png?v=1762836490",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Everyday_800_2PK_US_Gallery_7.jpg?v=1762727012"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "bogo",
      "collection_lightbulbs",
      "wellness"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lifx-everyday-a19-60w-rgbw-2pk-v1",
        "title": "2-Pack",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "ceiling-26x13-white-trim",
    "title": "LIFX SuperColor 26\" Ceiling Light White Trim - 5200 Lumens",
    "slug": "ceiling-26x13-white-trim",
    "description": "A bold, extra-bright ceiling light delivering 5200 lumens of vivid color and brilliant whites. From dining rooms to home theaters, it creates immersive effects like rolling clouds or morphing auroras directly from the LIFX app. With built-in Wi-Fi, there’s no hub or clutter—just effortless control t",
    "longDescription": "A bold, extra-bright ceiling light delivering 5200 lumens of vivid color and brilliant whites. From dining rooms to home theaters, it creates immersive effects like rolling clouds or morphing auroras directly from the LIFX app. With built-in Wi-Fi, there’s no hub or clutter—just effortless control through voice, app, sensors (not included), or partner integrations.",
    "price": 149.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Ceiling_26_White_Pack.png?v=1772682519",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/02_LIFX_Capsule_White_On_ec41561d-f645-4a46-a6ea-1e75255d568b.png?v=1762921172",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Capsule_White_Off.png?v=1761527922",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/RETAIL_LIFX_Ceiling_SurfaceMount_White_Gallery09.jpg?v=1772682519"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "morphing",
      "wellness"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ceiling-26x13-white-trim-v1",
        "title": "White Trim - Light Only",
        "price": 149.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "ceiling-26x13-black-trim",
    "title": "LIFX SuperColor 26\" Ceiling Light Black Trim - 5000 Lumens",
    "slug": "ceiling-26x13-black-trim",
    "description": "A bold, extra-bright ceiling light delivering 5000 lumens of vivid color and brilliant whites. Transform bedrooms into sleep pods, kitchen tables into dining events, or living rooms into cinemas—all with one sleek capsule fixture. With built-in Wi-Fi, setup is simple and control is instant via voice",
    "longDescription": "A bold, extra-bright ceiling light delivering 5000 lumens of vivid color and brilliant whites. Transform bedrooms into sleep pods, kitchen tables into dining events, or living rooms into cinemas—all with one sleek capsule fixture. With built-in Wi-Fi, setup is simple and control is instant via voice, app, sensors (not included), or partner integrations.",
    "price": 149.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Ceiling_26_Black_Pack.png?v=1763422999",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/02_LIFX_Capsule_Black_On_ca91be25-f26b-43d9-8c92-a985b0a91fcc.png?v=1762921174",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Capsule_Black_Off.png?v=1761083522",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/vvzsf41msqhsu2zkzzji.jpg?v=1763422999"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "morphing",
      "wellness"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ceiling-26x13-black-trim-v1",
        "title": "Black Trim - Light Only",
        "price": 149.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "tube-smart-light",
    "title": "LIFX SuperColor Tube Light E26 Screw - 190 Lumens",
    "slug": "tube-smart-light",
    "description": "Bend light to your will with the captivating Opal Color Tube from LIFX. This bulb has a world-first tower of 104 LEDs inside it that creates 52 controllable zones for a seemingly infinite canvas of color and light. Set Flame mode in the LIFX app and it looks like a flame. Set Morph mode and it looks",
    "longDescription": "Bend light to your will with the captivating Opal Color Tube from LIFX. This bulb has a world-first tower of 104 LEDs inside it that creates 52 controllable zones for a seemingly infinite canvas of color and light. Set Flame mode in the LIFX app and it looks like a flame. Set Morph mode and it looks like multicolored lava. Paint your own colors onto the surface of the bulb with your finger in the app - must be seen to be believed. Oh, and it also lights things up really nicely in shades of white, if you're into that.",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Candle_T10_Pack.png?v=1763026931",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Tube_HERO_Gallery.jpg?v=1763980488",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Tube_HERO_Gallery.jpg?v=1763980503",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_T10_Gallery_08.jpg?v=1762924045"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "bulk_pricing",
      "bulk_pricing_12_20",
      "bulk_pricing_4_10",
      "canada",
      "collection_lightbulbs",
      "morphing"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tube-smart-light-v1",
        "title": "1-Pack",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "candle-smart-light-e26",
    "title": "LIFX SuperColor Candle E26 Screw - 190 Lumens",
    "slug": "candle-smart-light-e26",
    "description": "When LIFX say Candle we really mean it. This bulb has a world-first tower of 26 LEDs inside it that creates a seemingly infinite canvas of color and light. Set Flame mode in the LIFX app and it looks like a flame. Set Morph mode and it looks like multicolored lava. Paint your own colors onto the sur",
    "longDescription": "When LIFX say Candle we really mean it. This bulb has a world-first tower of 26 LEDs inside it that creates a seemingly infinite canvas of color and light. Set Flame mode in the LIFX app and it looks like a flame. Set Morph mode and it looks like multicolored lava. Paint your own colors onto the surface of the bulb with your finger in the app - must be seen to be believed. Oh, and it also lights things up really nicely in shades of white, if you're into that.",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Candle_B10_Pack.png?v=1763026930",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Candle_HERO_Gallery.jpg?v=1763980880",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Candle_HERO_Gallery.jpg?v=1763980848",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_CandleColorGallery-1.jpg?v=1762923388"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "bulk_pricing",
      "bulk_pricing_12_20",
      "bulk_pricing_4_10",
      "candle",
      "collection_lightbulbs",
      "morphing"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "candle-smart-light-e26-v1",
        "title": "E26 Screw",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "ceiling-light-15-white-trim",
    "title": "LIFX SuperColor 15\" Ceiling Light White Trim - 2850 Lumens",
    "slug": "ceiling-light-15-white-trim",
    "description": "A smart, simple ceiling light delivering 2850 lumens of vivid color and brilliant whites. Ideal for kitchens, dining spaces, or open living areas, it transforms the room with immersive effects like sunrises, auroras, or custom colors from the LIFX app. With built-in Wi-Fi, there’s no hub required—ju",
    "longDescription": "A smart, simple ceiling light delivering 2850 lumens of vivid color and brilliant whites. Ideal for kitchens, dining spaces, or open living areas, it transforms the room with immersive effects like sunrises, auroras, or custom colors from the LIFX app. With built-in Wi-Fi, there’s no hub required—just onboard and control instantly with voice, app, sensors (not included), or partner integrations.",
    "price": 94.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Ceiling_15_White_Pack.png?v=1763351007",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/03_LIFX_Ceiling_White_On_f2e6de7f-0808-45c3-962f-b0f55906564c.png?v=1763351007",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX-Ceiling_White_Gallery_03.jpg?v=1784011905",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Ceiling_White_Downlight_cec264fa-4b23-483c-8a3e-bfc4652da49e.png?v=1762921169",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX-Ceiling_White_Gallery_01.jpg?v=1784011905"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "canada",
      "morphing",
      "wellness"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ceiling-light-15-white-trim-v1",
        "title": "White Trim - Light Only",
        "price": 94.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "ceiling-light-15-black-trim",
    "title": "LIFX SuperColor 15\" Ceiling Light Black Trim - 2500 Lumens",
    "slug": "ceiling-light-15-black-trim",
    "description": "A smart, simple ceiling light delivering 2500 lumens of vivid color and brilliant whites. Perfect for bedrooms, studies, or smaller living spaces, it transforms your ceiling with immersive effects like rolling clouds or custom colors from the LIFX app. With built-in Wi-Fi, there’s no hub required—ju",
    "longDescription": "A smart, simple ceiling light delivering 2500 lumens of vivid color and brilliant whites. Perfect for bedrooms, studies, or smaller living spaces, it transforms your ceiling with immersive effects like rolling clouds or custom colors from the LIFX app. With built-in Wi-Fi, there’s no hub required—just onboard and control instantly with voice, app, sensors (not included), or partner integrations.",
    "price": 94.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Ceiling_15_Black_Pack.png?v=1763351022",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/03_LIFX_Ceiling_Black_On_b7196189-e208-4d60-bf6e-efab56425af0.png?v=1763351022",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX-Ceiling_Black_Gallery_01.jpg?v=1784012157",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Ceiling_Black_Downlight_c6435271-2aad-4fd3-b988-5b5b9a730a04.png?v=1762921169",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX-Ceiling_Black_Gallery_02.jpg?v=1784012155"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "canada",
      "morphing",
      "wellness"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ceiling-light-15-black-trim-v1",
        "title": "Black Trim - Light Only",
        "price": 94.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "supercolor-1600lm-par38",
    "title": "LIFX Outdoor SuperColor Flood Light - 1600 Lumens",
    "slug": "supercolor-1600lm-par38",
    "description": "The smart PAR light built for anywhere, indoors or out. Can it be a can light? Yes. A flood light? Absolutely. Can it shine super bright at 1600 lumens, shift through millions of colors, and stand up to rain, hail, or shine? Yes, siree it can. With our iconic SuperColor blends, the LIFX SuperColor F",
    "longDescription": "The smart PAR light built for anywhere, indoors or out. Can it be a can light? Yes. A flood light? Absolutely. Can it shine super bright at 1600 lumens, shift through millions of colors, and stand up to rain, hail, or shine? Yes, siree it can. With our iconic SuperColor blends, the LIFX SuperColor Flood Light is a modern, versatile bulb for every space.",
    "price": 34.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/PAR38_Pack.png?v=1763026931",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_PAR38_HERO_Gallery.jpg?v=1763981024",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_PAR38_HERO_Gallery.jpg?v=1763981015",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Flood_Inspo_1.png?v=1762926302"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "4thofjuly",
      "canada",
      "collection_lightbulbs",
      "fixed_price_discount_699",
      "kit_builder_link"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "supercolor-1600lm-par38-v1",
        "title": "1-Pack",
        "price": 34.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "supercolor-1600lm-a21",
    "title": "LIFX SuperColor Smart Light 1-Pack - 1600 Lumens",
    "slug": "supercolor-1600lm-a21",
    "description": "LIFX's brightest bulb. At 1600 lumens, the A21 is a true 100W equivalent with enough punch to be your main light, not just a mood accent. Full SuperColor engine, billions of colors, crisp warm-to-cool whites, and setup in under 2 minutes. No hub, no bridge. Schedules, scenes, and automations all in",
    "longDescription": "LIFX's brightest bulb. At 1600 lumens, the A21 is a true 100W equivalent with enough punch to be your main light, not just a mood accent. Full SuperColor engine, billions of colors, crisp warm-to-cool whites, and setup in under 2 minutes. No hub, no bridge. Schedules, scenes, and automations all in the LIFX app, with full support for Alexa, Google Home, Apple Home, and Matter.",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/A21_E26_Pack.png?v=1763026931",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_A21_SuperColor_1600_HERO_Gallery.jpg?v=1763980578",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_A21_SuperColor_1600_HERO_Gallery.jpg?v=1763980601",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX-1600_Gallery_04.jpg?v=1762926624"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "canada",
      "collection_lightbulbs",
      "wellness"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "supercolor-1600lm-a21-v1",
        "title": "1-Pack",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "spot-lights",
    "title": "LIFX Outdoor SuperColor Spot Light - 1000 Lumens",
    "slug": "spot-lights",
    "description": "1600 lumens, three addressable color zones, and dynamic motion effects that do things a regular landscape light can't. Aim at trees, walls, garden beds, or architectural details and transform your outdoor space from ordinary to intentional. Low voltage, Wi-Fi direct, no hub. Control via the LIFX app",
    "longDescription": "1600 lumens, three addressable color zones, and dynamic motion effects that do things a regular landscape light can't. Aim at trees, walls, garden beds, or architectural details and transform your outdoor space from ordinary to intentional. Low voltage, Wi-Fi direct, no hub. Control via the LIFX app or go hands-free with Alexa, Google Home, Apple Home, and SmartThings.",
    "price": 79.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Spot_Outdoor_Pack.png?v=1763026933",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Spotlight_01_886d1329-b81b-4bcc-b78f-761efa6de223.jpg?v=1762921186",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Spotlight_00.jpg?v=1759471448",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Spot_Garden_02.jpg?v=1762925958"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "4thofjuly",
      "best_sellers",
      "canada",
      "fixed_price_discount_1599",
      "kit_builder_link",
      "morphing"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "spot-lights-v1",
        "title": "Round",
        "price": 79.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "path-lights-square",
    "title": "LIFX Outdoor SuperColor Path Light Square - 500 Lumens",
    "slug": "path-lights-square",
    "description": "A square-profile LIFX SuperColor path light with six addressable color zones per fixture. Classic warm whites for everyday illumination, or vivid color and dynamic effects when the mood calls for it. Same smart lighting engine, different shape. 500 lumens, low voltage, Wi-Fi direct — no hub required",
    "longDescription": "A square-profile LIFX SuperColor path light with six addressable color zones per fixture. Classic warm whites for everyday illumination, or vivid color and dynamic effects when the mood calls for it. Same smart lighting engine, different shape. 500 lumens, low voltage, Wi-Fi direct — no hub required. Works with Alexa, Google Home, Apple Home, and SmartThings. Control via the LIFX app with schedules, scenes, and automations.",
    "price": 99.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Path_Square_Outdoor_Pack.png?v=1763026933",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Path_Square_On_00.jpg?v=1762921117",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Path_Square_00.jpg?v=1759471508",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Path_Sq_Feature_1.jpg?v=1762926029"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "4thofjuly",
      "canada",
      "fixed_price_discount_1999",
      "kit_builder_link",
      "morphing"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "path-lights-square-v1",
        "title": "Square",
        "price": 99.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "path-lights-round",
    "title": "LIFX Outdoor SuperColor Path Light Round - 800 Lumens",
    "slug": "path-lights-round",
    "description": "Not just a path light — a LIFX SuperColor path light. Each fixture has six addressable color zones, so it casts unique tones and color blends rather than a single flat wash. Illuminate your paths with warm ambience or shift into vibrant color and motion effects that transform your garden after dark.",
    "longDescription": "Not just a path light — a LIFX SuperColor path light. Each fixture has six addressable color zones, so it casts unique tones and color blends rather than a single flat wash. Illuminate your paths with warm ambience or shift into vibrant color and motion effects that transform your garden after dark. 800 lumens, low voltage, Wi-Fi direct — no hub required. Works with Alexa, Google Home, Apple Home, and SmartThings. Control via the LIFX app with schedules, scenes, and automations.",
    "price": 99.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Path_Round_Outdoor_Pack.png?v=1763026933",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Path_Round_Gallery_01_3e536938-4487-4acc-8dde-46552bc19af1.jpg?v=1762921180",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Path_Round_00.jpg?v=1761527623",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/07_LIFX_Path_Round_Gallery.jpg?v=1762926086"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "4thofjuly",
      "canada",
      "fixed_price_discount_1999",
      "kit_builder_link",
      "morphing"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "path-lights-round-v1",
        "title": "Round",
        "price": 99.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "neon-flex-16ft-outdoor",
    "title": "LIFX Outdoor SuperColor Neon Flex 16ft - 2150 Lumens",
    "slug": "neon-flex-16ft-outdoor",
    "description": "Not just another light—a LIFX SuperColor Neon Light. Unlike anything you’ve seen outdoors, Neon Flex packs premium RGBW LEDs into a wet-location-rated 16ft strip. Like classic neon brought into the smart era, it glows with vibrant colors and brilliant whites inside a flexible matte silicone sleeve y",
    "longDescription": "Not just another light—a LIFX SuperColor Neon Light. Unlike anything you’ve seen outdoors, Neon Flex packs premium RGBW LEDs into a wet-location-rated 16ft strip. Like classic neon brought into the smart era, it glows with vibrant colors and brilliant whites inside a flexible matte silicone sleeve you can bend and shape to suit your space.",
    "price": 169.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Neon_16ftKit_Outdoor_Pack.png?v=1763336567",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Outdoor_Neon_Flex_16ft_on.png?v=1762924956",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Outdoor_Neon_Flex_16ft_off.png?v=1761713899",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX-Flex_16_Gallery_Outdoor_03.jpg?v=1763336567"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "4thofjuly",
      "canada",
      "fixed_price_discount_3399",
      "kit_builder_link",
      "morphing"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "neon-flex-16ft-outdoor-v1",
        "title": "16ft - Outdoor",
        "price": 169.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "neon-flex-16ft-indoor",
    "title": "LIFX Indoor SuperColor Neon Flex 16ft - 1800 Lumens",
    "slug": "neon-flex-16ft-indoor",
    "description": "Get ready for futuristic, flexible light. The 16ft LIFX SuperColor Neon Flex is an ultra-bright, bendable rope light that lets you create bold, glowing lines anywhere. With Polychrome Technology, you can blend colors, animate effects, or even paint custom art straight from the LIFX app. Perfect for",
    "longDescription": "Get ready for futuristic, flexible light. The 16ft LIFX SuperColor Neon Flex is an ultra-bright, bendable rope light that lets you create bold, glowing lines anywhere. With Polychrome Technology, you can blend colors, animate effects, or even paint custom art straight from the LIFX app. Perfect for framing furniture, shelving, or adding a radiant edge to desks and surfaces, Neon Flex turns any space into a canvas of light.",
    "price": 169.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Neon_16ftKit_Indoor_Pack.png?v=1763336576",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Neon_Flex_16ft_on.png?v=1762921128",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Neon_Flex_16ft_off.png?v=1761713936",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Image-21_e487d1e6-93e9-4e7a-9558-b3789cb4d169.png?v=1763336576"
    ],
    "category": "Lighting",
    "categorySlug": "lighting",
    "tags": [
      "canada",
      "morphing"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "neon-flex-16ft-indoor-v1",
        "title": "16ft - Indoor",
        "price": 169.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "dimmer",
    "title": "LIFX Smart Dimmer 4 Button - White",
    "slug": "dimmer",
    "description": "Smart lighting shouldn’t rely on voice commands or apps alone. The LIFX Smart Dimmer brings intuitive, tactile control back to your walls, without sacrificing flexibility. Designed to work with both LIFX smart lights and traditional bulbs, it combines familiar dimming with powerful scene control, cu",
    "longDescription": "Smart lighting shouldn’t rely on voice commands or apps alone. The LIFX Smart Dimmer brings intuitive, tactile control back to your walls, without sacrificing flexibility. Designed to work with both LIFX smart lights and traditional bulbs, it combines familiar dimming with powerful scene control, customizable buttons, and an 8-zone gradient light bar for instant visual feedback. From adjusting brightness to triggering routines across your home, the Smart Dimmer makes control effortless, responsive, and right where you need it.",
    "price": 49.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Dimmer_US_Gallery_1.png?v=1781765187",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Dimmer_On.jpg?v=1771395579",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Dimmer_Gallery_03.jpg?v=1784010213",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Gallery_2_Dimmer.png?v=1771395579",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Dimmer_Gallery_13.jpg?v=1784010213"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "New_Product"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "dimmer-v1",
        "title": "Default Title",
        "price": 49.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "switch-starter-kit",
    "title": "LIFX Switch Starter Kit",
    "slug": "switch-starter-kit",
    "description": "The Switch Starter Kit is the easiest way to upgrade your home’s lighting system in one smart package. Inside you’ll find 1 x LIFX Smart Switch plus 2 x LIFX Color Smart Bulbs (800 lm each), giving you powerful app, voice, and automation control right out of the box. Compatible with HomeKit, Google",
    "longDescription": "The Switch Starter Kit is the easiest way to upgrade your home’s lighting system in one smart package. Inside you’ll find 1 x LIFX Smart Switch plus 2 x LIFX Color Smart Bulbs (800 lm each), giving you powerful app, voice, and automation control right out of the box. Compatible with HomeKit, Google Home, Alexa, and SmartThings, it’s the latest in home automation made simple.",
    "price": 89.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/SwitchStarterKit_LIFX_Packs_2025.png?v=1763027937",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Switch_Starter_Kit_Bundle_On.png?v=1762922439",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/Switch_Starter_Kit_Bundle_Off.png?v=1762836271",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/06_LIFX_SwitchStarterKitGallery.png?v=1762924168"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "switch-starter-kit-v1",
        "title": "Switch Starter Kit",
        "price": 89.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "lifx-smart-switch-black-4-button",
    "title": "LIFX Smart Switch 4 Button Black - Glass",
    "slug": "lifx-smart-switch-black-4-button",
    "description": "Four programmable buttons, sleek black glass finish. Trigger scenes, adjust brightness, or switch rooms without touching your phone. Works with LIFX smart bulbs and regular bulbs, controls lights at the source even when switched off. No hub, Wi-Fi direct, with full app, voice, and automation access",
    "longDescription": "Four programmable buttons, sleek black glass finish. Trigger scenes, adjust brightness, or switch rooms without touching your phone. Works with LIFX smart bulbs and regular bulbs, controls lights at the source even when switched off. No hub, Wi-Fi direct, with full app, voice, and automation access via Alexa, Google Home, Apple Home, and SmartThings.",
    "price": 79.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/SwitchGlass_Black_Pack.png?v=1763026932",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Smart_Switch_Black_2G_On.png?v=1762924383",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Smart_Switch_Black_4G_Off.png?v=1761782118",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/3-Switch_540x_f287c4b2-6437-4920-87ee-68481e3c2de5.jpg?v=1743746513"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "clearance",
      "fixed_price_discount_3999"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lifx-smart-switch-black-4-button-v1",
        "title": "4 Button Switch (Black)",
        "price": 79.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "lifx-smart-switch-white-2-button",
    "title": "LIFX Smart Switch 2 Button White - Plastic",
    "slug": "lifx-smart-switch-white-2-button",
    "description": "Where the simplicity of a wall switch meets the brilliance of smart control. Installed in-wall with a sleek backlit design and haptic touch, the LIFX Smart Switch features two buttons for effortless control. Use it to manage both LIFX smart lights and regular bulbs at the source—no need to commit to",
    "longDescription": "Where the simplicity of a wall switch meets the brilliance of smart control. Installed in-wall with a sleek backlit design and haptic touch, the LIFX Smart Switch features two buttons for effortless control. Use it to manage both LIFX smart lights and regular bulbs at the source—no need to commit to a whole-home setup. Upgrade your home to smarter lighting at your own pace, in your own way.",
    "price": 49.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/SwitchPlastic_White_Pack.png?v=1772682519",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Smart_Switch_Plastic_On.png?v=1770614357",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Smart_Switch_Plastic_Off.png?v=1761782137",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/LIFX_Switch_Plastic_2G_US_Gallery_06.jpg?v=1772682519"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "canada",
      "clearance",
      "fixed_price_discount_2499"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lifx-smart-switch-white-2-button-v1",
        "title": "2 Button Switch (White)",
        "price": 49.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "lifx-smart-switch-white-4-button",
    "title": "LIFX Smart Switch 4 Button White - Glass",
    "slug": "lifx-smart-switch-white-4-button",
    "description": "Four programmable buttons, sleek white glass finish. Trigger scenes, adjust brightness, or switch rooms without touching your phone. Works with LIFX smart bulbs and regular bulbs, controls lights at the source even when switched off. No hub, Wi-Fi direct, with full app, voice, and automation access",
    "longDescription": "Four programmable buttons, sleek white glass finish. Trigger scenes, adjust brightness, or switch rooms without touching your phone. Works with LIFX smart bulbs and regular bulbs, controls lights at the source even when switched off. No hub, Wi-Fi direct, with full app, voice, and automation access via Alexa, Google Home, Apple Home, and SmartThings.",
    "price": 79.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/SwitchGlass_White_Pack.png?v=1763026930",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/01_LIFX_Smart_Switch_white_4G_On.png?v=1762924296",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/00_LIFX_Smart_Switch_white_4G_Off.png?v=1761782177",
      "https://cdn.shopify.com/s/files/1/0697/4167/4548/files/4-Switch_540x_a6873ca2-cb36-4857-8020-2bde3717e47b.jpg?v=1743746514"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "clearance",
      "fixed_price_discount_3999"
    ],
    "brand": "LIFX",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lifx-smart-switch-white-4-button-v1",
        "title": "4 Button Switch (White)",
        "price": 79.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "raex-automated-curtain-system",
    "title": "Raex Automated Curtain System",
    "slug": "raex-automated-curtain-system",
    "description": "The Raex Automated Curtain System by Raex is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Raex Automated Curtain System by Raex is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 212,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/RAEX-solution_main-image.png?v=1775110903",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/RAEX-PbS-Motor_Size.jpg?v=1775111042",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/reax-mot-1.jpg?v=1775111042",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/image-20260330-105557.png?v=1775111042",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/raex.jpg?v=1776939680"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "discountable"
    ],
    "brand": "Raex",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "raex-automated-curtain-system-v1",
        "title": "Default Title",
        "price": 212,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-pro-modbus-add-on-rs485",
    "title": "Shelly Pro Modbus Add-on RS485",
    "slug": "shelly-pro-modbus-add-on-rs485",
    "description": "The Shelly Pro Modbus Add-on RS485 by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: not-discountable, Plus, Pro. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Pro Modbus Add-on RS485 by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: not-discountable, Plus, Pro. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 32,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Pro-Modbus-Add-on-_ain-image_1.png?v=1781678319",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Pro-Modbus-Add-on-front-side_view_1.jpg?v=1781678318",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Pro-Modbus-Add-on-front_view.jpg?v=1781678318",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Pro-Modbus-Add-on-Installation_02.jpg?v=1781678319",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Pro-Modbus-Add-on-Installation_01.jpg?v=1781678319"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "not-discountable",
      "Plus",
      "Pro"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-pro-modbus-add-on-rs485-v1",
        "title": "Default Title",
        "price": 32,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-2pm",
    "title": "Shelly Wave 2PM EU LR",
    "slug": "shelly-wave-2pm",
    "description": "The Shelly Wave 2PM EU LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable, NewLR, Wave, Z-Wave. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave 2PM EU LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable, NewLR, Wave, Z-Wave. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 22.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubino-Wave-2PM-main-image-reprogramming.png?v=1777380852",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubino-Wave-2PM-dimensions-hand-reprogramming.jpg?v=1777380853",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubino-Wave-2PM-dimensions-socket-reprogramming.jpg?v=1777380855",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubino-Wave-2PM-instalation-reprogramming.jpg?v=1777380856",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubino-Wave-2PM-package-reprogramming.jpg?v=1777380858"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "discountable",
      "NewLR",
      "Wave",
      "Z-Wave"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-2pm-v1",
        "title": "Default Title",
        "price": 22.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-1pm-eu-lr",
    "title": "Shelly Wave 1PM EU LR",
    "slug": "shelly-wave-1pm-eu-lr",
    "description": "The Shelly Wave 1PM EU LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable, NewLR, Wave, Z-Wave. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave 1PM EU LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable, NewLR, Wave, Z-Wave. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 21,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubinoi-wave-1PM-main-image-reprogramming.png?v=1777366306",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubinoi-wave-1PM-dimensions-hand-reprogramming.jpg?v=1777366308",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubinoi-wave-1PM-dimensions-socket1-reprogramming.jpg?v=1777366309",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Qubinoi-wave-1PM-package-reprogramming.jpg?v=1777366311"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "discountable",
      "NewLR",
      "Wave",
      "Z-Wave"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-1pm-eu-lr-v1",
        "title": "Default Title",
        "price": 21,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-1",
    "title": "Shelly Wave 1 EU LR",
    "slug": "shelly-wave-1",
    "description": "The Shelly Wave 1 EU LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable, NewLR, Wave, Z-Wave. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave 1 EU LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable, NewLR, Wave, Z-Wave. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 20.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Qubino-Wave_1_main-image-reprogramming.png?v=1776166186",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Qubino-Wave_1_package-reprogramming.jpg?v=1776166188",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Qubino-Wave_1_instalattion-out-reprogramming.jpg?v=1776166190",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Qubino-Wave_1_dimension-hand-reprogramming.jpg?v=1776166192",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Qubino-Wave_1_instalattion-inside-reprogramming.jpg?v=1776166194"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "discountable",
      "NewLR",
      "Wave",
      "Z-Wave"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-1-v1",
        "title": "Default Title",
        "price": 20.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "yihao-yh002-a-blinds-controller",
    "title": "YIHAO YH002-A - Blinds Controller",
    "slug": "yihao-yh002-a-blinds-controller",
    "description": "The YIHAO YH002-A - Blinds Controller by YIHAO is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: Bluetooth, Powered by Shelly, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The YIHAO YH002-A - Blinds Controller by YIHAO is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: Bluetooth, Powered by Shelly, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 67,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Yihao-YH-002-A_main-image_1.png?v=1778834364",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Yihao-YH-002-A_top_view.jpg?v=1778834365",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Yihao-YH-002-A_green_light.jpg?v=1778834367",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Yihao-YH-002-A_full_set.jpg?v=1778834369",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Yihao-YH-002-A_bottom_view.jpg?v=1778834370"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "Bluetooth",
      "Powered by Shelly",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Wi-Fi"
    ],
    "brand": "YIHAO",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "yihao-yh002-a-blinds-controller-v1",
        "title": "Default Title",
        "price": 67,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-dimmer-0-1-10v-pm-gen4",
    "title": "Shelly Dimmer 0/1-10V PM Gen4",
    "slug": "shelly-dimmer-0-1-10v-pm-gen4",
    "description": "The Shelly Dimmer 0/1-10V PM Gen4 by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Dimmer 0/1-10V PM Gen4 by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 27.55,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Dimmer-0-1-10V-PM-Gen4_main-image_2.png?v=1776776703",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Dimmer-0-1-10V-PM-Gen4_front.jpg?v=1776776703",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Dimmer-0-1-10V-PM-Gen4_back.jpg?v=1776776703",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Dimmer-0-1-10V-PM-Gen4_top.jpg?v=1776776703",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Dimmer-0-1-10V-PM-Gen4_packaging_1.jpg?v=1776776703"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-dimmer-0-1-10v-pm-gen4-v1",
        "title": "Default Title",
        "price": 27.55,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-dimmer-anz-1",
    "title": "Shelly Wave Dimmer ANZ",
    "slug": "shelly-wave-dimmer-anz-1",
    "description": "The Shelly Wave Dimmer ANZ by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: Dimmer, New, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave Dimmer ANZ by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: Dimmer, New, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 36.3,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Dimmer-ANZ-main-image.png?v=1757488896",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Dimmer-ANZ-dimensions-1.jpg?v=1757488915",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Dimmer-ANZ-dimensions-2.jpg?v=1757488915",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Dimmer-ANZ-package.jpg?v=1757488915"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "Dimmer",
      "New",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Relay",
      "Switch",
      "Z-Wave"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-dimmer-anz-1-v1",
        "title": "Default Title",
        "price": 36.3,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-dimmer-gen4",
    "title": "Shelly Dimmer Gen4",
    "slug": "shelly-dimmer-gen4",
    "description": "The Shelly Dimmer Gen4 by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: All Products Collection, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Dimmer Gen4 by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: All Products Collection, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 40,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Dimmer-Gen4_main_image.png?v=1762268381",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Dimmer-Gen4_In_Wall_front_view_01.jpg?v=1762268381",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Dimmer-Gen4_In_Wall_back_view_01.jpg?v=1762268381",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Dimmer-Gen4_In_Wall_side_view_02.jpg?v=1762268381",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Dimmer-Gen4_In_Wall_side_view_04.jpg?v=1762268381"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "All Products Collection",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-dimmer-gen4-v1",
        "title": "Default Title",
        "price": 40,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-pro-shutter-lr",
    "title": "Shelly Wave Pro Shutter LR",
    "slug": "shelly-wave-pro-shutter-lr",
    "description": "The Shelly Wave Pro Shutter LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: All Products Collection, Bluetooth, Corporate Benefits, DIN, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave Pro Shutter LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: All Products Collection, Bluetooth, Corporate Benefits, DIN, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 62,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Shutter-EU-LR-main-image.png?v=1756105123",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Shutter-EU-LR-dimensions.jpg?v=1756105123",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Shutter-EU-LR-package.jpg?v=1756105123"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "All Products Collection",
      "Bluetooth",
      "Corporate Benefits",
      "DIN",
      "discountable",
      "EM",
      "LAN",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Relay",
      "Z-Wave"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-pro-shutter-lr-v1",
        "title": "Default Title",
        "price": 62,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-pro-2pm-eu-lr",
    "title": "Shelly Wave Pro 2PM LR",
    "slug": "shelly-wave-pro-2pm-eu-lr",
    "description": "The Shelly Wave Pro 2PM LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave Pro 2PM LR by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 61.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Pro2PM-EU-LR-main-image.png?v=1756897150",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Pro2PM-EU-LR-dimensions.jpg?v=1756897150",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Pro2PM-EU-LR-package.jpg?v=1756897150"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-pro-2pm-eu-lr-v1",
        "title": "Default Title",
        "price": 61.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-1-mini-lr",
    "title": "Shelly Wave 1 Mini LR",
    "slug": "shelly-wave-1-mini-lr",
    "description": "Z-Wave® smart switch, 1 channel 8 A with dry contacts​\nThe smallest Z-Wave smart switch in the world for smart control. Automate and remotely control a wide range of small electrical appliances, such as locks, garage doors, irrigation systems, and lights. Due to its compact design, Wave 1 Mini is a",
    "longDescription": "Z-Wave® smart switch, 1 channel 8 A with dry contacts​\nThe smallest Z-Wave smart switch in the world for smart control. Automate and remotely control a wide range of small electrical appliances, such as locks, garage doors, irrigation systems, and lights. Due to its compact design, Wave 1 Mini is a perfect fit for even the smallest switch boxes and/or appliances.​\n*A gateway (smart hub) is not included but is required for the configuration of the device.​",
    "price": 18.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1-Mini-EU-LR-main-image.png?v=1755074598",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1-Mini-EU-LR-dimensions-3.jpg?v=1755586414",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1-Mini-EU-LR-compare_1.jpg?v=1755586414",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1-Mini-EU-LR-package_1.jpg?v=1755586403"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "All Products Collection",
      "Corporate Benefits",
      "discountable",
      "EM",
      "Mini",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Z-Wave"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-1-mini-lr-v1",
        "title": "Default Title",
        "price": 18.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-2pm-gen4-4-pack",
    "title": "Shelly 2PM Gen4 4-pack",
    "slug": "shelly-2pm-gen4-4-pack",
    "description": "The Shelly 2PM Gen4 4-pack by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly 2PM Gen4 4-pack by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 104.4,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_2PM_Gen4-x4.png?v=1755172933"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-2pm-gen4-4-pack-v1",
        "title": "4 pack",
        "price": 104.4,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-2pm-gen4-2-pack",
    "title": "Shelly 2PM Gen4 2-pack",
    "slug": "shelly-2pm-gen4-2-pack",
    "description": "The Shelly 2PM Gen4 2-pack by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable, FG3800238070755. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly 2PM Gen4 2-pack by Shelly is a plugs product designed for your smart home. Automate power to connected devices with scheduling and energy monitoring. Features: discountable, FG3800238070755. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 53.1,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_2PM_Gen4-x2.png?v=1755172970"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "discountable",
      "FG3800238070755"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-2pm-gen4-2-pack-v1",
        "title": "2 pack",
        "price": 53.1,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-1pm-mini-lr",
    "title": "Shelly Wave 1PM Mini LR",
    "slug": "shelly-wave-1pm-mini-lr",
    "description": "Z-Wave® smart switch, 1 channel 8 A with power metering​ \nThe smallest Z-Wave smart switch in the world for smart control. Automate and remotely control your lights or a wide range of small electrical appliances and measure their power consumption. Due to its compact design, Wave 1PM Mini is a perfe",
    "longDescription": "Z-Wave® smart switch, 1 channel 8 A with power metering​ \nThe smallest Z-Wave smart switch in the world for smart control. Automate and remotely control your lights or a wide range of small electrical appliances and measure their power consumption. Due to its compact design, Wave 1PM Mini is a perfect fit for even the smallest switch boxes and/or appliances.​\n\n\n\n\n*A gateway (smart hub) is not included but is required for the configuration of the device.",
    "price": 20,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1PM-EU-LR-main-image.png?v=1753864033",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1PM-EU-LR-dimensions.jpg?v=1753864137",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1PM-EU-LR-dimensions3.jpg?v=1753864137",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1PM-EU-LR-package.jpg?v=1753864137",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-1PM-EU-LR-dimensions-2.jpg?v=1753864137"
    ],
    "category": "Plugs",
    "categorySlug": "plugs",
    "tags": [
      "All Products Collection",
      "Corporate Benefits",
      "discountable",
      "EM",
      "Mini",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Z-Wave"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-1pm-mini-lr-v1",
        "title": "Default Title",
        "price": 20,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-motion-zb",
    "title": "Shelly BLU Motion ZB",
    "slug": "shelly-blu-motion-zb",
    "description": "The Shelly BLU Motion ZB by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: BLU, Bluetooth, not-discountable, Product Feed AU, Product Feed DE. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Motion ZB by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: BLU, Bluetooth, not-discountable, Product Feed AU, Product Feed DE. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 21,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Motion-ZB_main-image.png?v=1780583697",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Motion-ZB-back_view.jpg?v=1780583695",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Motion-ZB-top_view.jpg?v=1780583686",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Motion-ZB-side_view.jpg?v=1780583692",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Motion-ZB-wall_installation_02.jpg?v=1780583689"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "BLU",
      "Bluetooth",
      "not-discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Zigbee"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-motion-zb-v1",
        "title": "Default Title",
        "price": 21,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-flood-s-gen4",
    "title": "Shelly Flood S Gen4",
    "slug": "shelly-flood-s-gen4",
    "description": "The Shelly Flood S Gen4 by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: Bluetooth, Gen4, Matter, Wi-Fi, Zigbee. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Flood S Gen4 by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: Bluetooth, Gen4, Matter, Wi-Fi, Zigbee. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 19,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-S_main-image.png?v=1776239045",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Flood-S_back_1.jpg?v=1780403306",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Flood-S_top-front.jpg?v=1776239049",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Flood-S_lifestyle_01.jpg?v=1776239053",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Flood-S_lifestyle_02.jpg?v=1776239056"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "Bluetooth",
      "Gen4",
      "Matter",
      "Wi-Fi",
      "Zigbee"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-flood-s-gen4-v1",
        "title": "Default Title",
        "price": 19,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-pro-sensor-add-on",
    "title": "Shelly Pro Sensor Add-on",
    "slug": "shelly-pro-sensor-add-on",
    "description": "The Shelly Pro Sensor Add-on by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: Pro. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Pro Sensor Add-on by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: Pro. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 34,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-PRO-Sensor-Add-on_main-image.png?v=1779094114",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Sensor-Add-on-Set-UP_front.jpg?v=1779094128",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_Pro_sensor_Add-on_angle.jpg?v=1776240594",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Sensor-Add-on-Set-UP_wall-mounted_03.jpg?v=1776240598",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_Pro_sensor_Add-on_Whit_Pro1.jpg?v=1776240600"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "Pro"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-pro-sensor-add-on-v1",
        "title": "Default Title",
        "price": 34,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-door-window-zb-white",
    "title": "Shelly BLU Door/Window ZB White",
    "slug": "shelly-blu-door-window-zb-white",
    "description": "The Shelly BLU Door/Window ZB White by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed DE, Product Feed FR, Product Feed ROW, Product Feed UK. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Door/Window ZB White by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed DE, Product Feed FR, Product Feed ROW, Product Feed UK. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 16.2,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-BLU_Door_Window_ZB_white_main_image.png?v=1776694748",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-BLU_Door_Window_ZB_white_back_1.jpg?v=1777290838",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-BLU_Door_Window_ZB_white_usage.jpg?v=1776694748",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-BLU_Door_Window_ZB_white_top.jpg?v=1776694748"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-door-window-zb-white-v1",
        "title": "Default Title",
        "price": 16.2,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-presence-gen4",
    "title": "Shelly Presence Gen4 List",
    "slug": "shelly-presence-gen4",
    "description": "The Shelly Presence Gen4 List by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Gen4, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Presence Gen4 List by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Gen4, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 66.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Presence-Gen4_Plug_Play_White_main_image_01.png?v=1775217127",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Presence-Gen4_Plug_Play_Black_main_image_01.png?v=1775217127"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable",
      "Gen4",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-presence-gen4-v1",
        "title": "White",
        "price": 66.5,
        "available": true
      },
      {
        "id": "shelly-presence-gen4-v2",
        "title": "Black",
        "price": 66.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-plus-smoke-alarm-1",
    "title": "Shelly Plus Smoke Alarm List",
    "slug": "shelly-plus-smoke-alarm-1",
    "description": "Smart Wi-Fi Smoke Alarm\nShelly Plus Smoke Alarm is a smart photoelectric smoke alarm, which is effective at detecting slow fires that smoulder for hours before bursting into flame. Receive instant notifications on your phone and create safety scenes to keep your family and home safe.",
    "longDescription": "Smart Wi-Fi Smoke Alarm\nShelly Plus Smoke Alarm is a smart photoelectric smoke alarm, which is effective at detecting slow fires that smoulder for hours before bursting into flame. Receive instant notifications on your phone and create safety scenes to keep your family and home safe.",
    "price": 200,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Plus-Smoke-main-image.png?v=1727260148",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Plus-Smoke-5pack.png?v=1727358910"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "All Products Collection",
      "Corporate Benefits",
      "discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-plus-smoke-alarm-1-v1",
        "title": "5 Pack",
        "price": 200,
        "available": false
      },
      {
        "id": "shelly-plus-smoke-alarm-1-v2",
        "title": "Single",
        "price": 30.1,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-h-t-display-zb-black",
    "title": "Shelly BLU H&T Display ZB Black",
    "slug": "shelly-blu-h-t-display-zb-black",
    "description": "The Shelly BLU H&T Display ZB Black by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU H&T Display ZB Black by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 22.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_Black_main_1.png?v=1776771819",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_Black_EU_front_view_1.jpg?v=1767614102",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_Black_side_view_02_1.jpg?v=1767614102",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_Black_EU_lifestyle_03_1.jpg?v=1767614102",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_Black_EU_lifestyle_02_1.jpg?v=1767614102"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-h-t-display-zb-black-v1",
        "title": "Black",
        "price": 22.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-h-t-display-zb",
    "title": "Shelly BLU H&T Display ZB White",
    "slug": "shelly-blu-h-t-display-zb",
    "description": "The Shelly BLU H&T Display ZB White by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: All Products Collection, discountable, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU H&T Display ZB White by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: All Products Collection, discountable, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 22.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_White_EU_main.png?v=1776771819",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_White_EU-3.jpg?v=1767605658",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_White_EU_lifestyle_03.jpg?v=1767605842",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_White_EU_lifestyle_02.jpg?v=1767605780",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_BLU_H_T_ZB_White_EU_lifestyle_01.jpg?v=1767605707"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "All Products Collection",
      "discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-h-t-display-zb-v1",
        "title": "White",
        "price": 22.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "temperature-sensor-ds18b20-3-5-mm-jack-1-m-cable",
    "title": "Shelly Temp. Sensor DS18B20 3.5mm jack",
    "slug": "temperature-sensor-ds18b20-3-5-mm-jack-1-m-cable",
    "description": "The Shelly Temp. Sensor DS18B20 3.5mm jack by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Temp. Sensor DS18B20 3.5mm jack by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 4.46,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/The_Pill_by_Shelly_Temp-Sensor_main-image.png?v=1765200683",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/The_Pill_by_Shelly_Temp-Sensor_01.jpg?v=1765200683",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/The_Pill_by_Shelly_Temp-Sensor_02.jpg?v=1765200683",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/The_Pill_by_Shelly_Temp-Sensor_03.jpg?v=1765200683",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/The_Pill_by_Shelly_Temp-Sensor_04.jpg?v=1765200683"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "temperature-sensor-ds18b20-3-5-mm-jack-1-m-cable-v1",
        "title": "Default Title",
        "price": 4.46,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "the-pill-by-shelly",
    "title": "The Pill by Shelly",
    "slug": "the-pill-by-shelly",
    "description": "The The Pill by Shelly by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The The Pill by Shelly by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 8.96,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Pill_main_image.png?v=1765180487",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Pill_top_angle.jpg?v=1765180499",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Pill_back_angle.jpg?v=1765180499",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Pill_top_cable.jpg?v=1765180499",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Pill_humidity_measure.jpg?v=1765180499"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "the-pill-by-shelly-v1",
        "title": "Default Title",
        "price": 8.96,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-h-t-zb",
    "title": "Shelly BLU H&T ZB List",
    "slug": "shelly-blu-h-t-zb",
    "description": "The Shelly BLU H&T ZB List by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: All Products Collection, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU H&T ZB List by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: All Products Collection, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 17.1,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-H-and-T-Black-main-image.png?v=1739798205",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-H-and-T-Ivory-main-image.png?v=1739798205",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-H-and-T-Mocha-main-image.png?v=1739798205"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "All Products Collection",
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-h-t-zb-v1",
        "title": "Black",
        "price": 17.1,
        "available": true
      },
      {
        "id": "shelly-blu-h-t-zb-v2",
        "title": "Ivory",
        "price": 17.1,
        "available": true
      },
      {
        "id": "shelly-blu-h-t-zb-v3",
        "title": "Mocha",
        "price": 17.1,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-plus-addon-3x-sensor-ds",
    "title": "Shelly Plus AddOn +3DS",
    "slug": "shelly-plus-addon-3x-sensor-ds",
    "description": "The Shelly Plus AddOn +3DS by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: Corporate Benefits, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Plus AddOn +3DS by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: Corporate Benefits, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 27,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Plus-AddOn_3xDC-main-image.png?v=1729583995",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_Addon_Plus__2_-625x625.jpg?v=1726517976",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_Addon_Plus__19_-625x625.jpg?v=1726517871",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_Addon_Plus__15_-625x625.jpg?v=1726517871",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_Addon_Plus__16_-625x625.jpg?v=1726517871"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "Corporate Benefits",
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-plus-addon-3x-sensor-ds-v1",
        "title": "Default Title",
        "price": 27,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-trv-starter-kit",
    "title": "Shelly BLU TRV Starter Kit",
    "slug": "shelly-blu-trv-starter-kit",
    "description": "The Shelly BLU TRV Starter Kit by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU TRV Starter Kit by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 43.2,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-blu-TRV_Starter_Kit_main_image.png?v=1761554516",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-blu-TRV_Starter_Kit_02.jpg?v=1761565305",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-blu-TRV_Starter_Kit_package.jpg?v=1761565305",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/TRV3.webp?v=1761565305",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/trv5.webp?v=1761565305"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-trv-starter-kit-v1",
        "title": "Default Title",
        "price": 43.2,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "leak-sensor-cable",
    "title": "Shelly Leak Sensor Cable",
    "slug": "leak-sensor-cable",
    "description": "The Shelly Leak Sensor Cable by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Leak Sensor Cable by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 7.55,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-main.png?v=1756131883",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-accessories-01.jpg?v=1756131907",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-accessories-04.jpg?v=1756131907",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-package.jpg?v=1756132231",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-usage-indoor.jpg?v=1756132231"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "leak-sensor-cable-v1",
        "title": "Default Title",
        "price": 7.55,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-flood-gen4",
    "title": "Shelly Flood Gen4",
    "slug": "shelly-flood-gen4",
    "description": "The Shelly Flood Gen4 by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Flood Gen4 by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 26.25,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-main-image-02_1.png?v=1756710152",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-main-image-01.jpg?v=1756276724",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-main-image-03.jpg?v=1756276920",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-main-image-plus-accessories.jpg?v=1756276781",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Flood-Gen4-package-03.jpg?v=1755870027"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-flood-gen4-v1",
        "title": "Default Title",
        "price": 26.25,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-h-t-anz",
    "title": "Shelly Wave H&T ANZ White",
    "slug": "shelly-wave-h-t-anz",
    "description": "The Shelly Wave H&T ANZ White by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave H&T ANZ White by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 23.8,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-H_T-EU-LR-main-image.png?v=1749020016",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-ht-2-625x625_7c8165ca-9a47-477c-90a4-aab1a93912da.webp?v=1749193975",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-ht-3-625x625_8bec0455-366d-47ff-aed0-4d30211a4e22.webp?v=1749194233",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_H_T_White_6-625x625_1da67377-851c-42f1-bafe-29d2957fb750.webp?v=1749194233",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_H_T_White_8-625x625_6aba52f4-59af-439b-b5e2-3352f7d75b63.jpg?v=1749194233"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Wave-Sensors"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-h-t-anz-v1",
        "title": "Default Title",
        "price": 23.8,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-motion",
    "title": "Shelly Wave Motion EU LR",
    "slug": "shelly-wave-motion",
    "description": "The Shelly Wave Motion EU LR by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed DE, Product Feed FR, Product Feed ROW, Product Feed UK. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave Motion EU LR by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: discountable, Product Feed DE, Product Feed FR, Product Feed ROW, Product Feed UK. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 21.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Motion-EULR-main-image.png?v=1748864753",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Motion-EULR-pack.jpg?v=1748864753",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-Motion-EULR-dimensions.jpg?v=1748864749"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "discountable",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Wave-Sensors"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-motion-v1",
        "title": "Default Title",
        "price": 21.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "linkedgo-smart-floor-heating-thermostat",
    "title": "LinkedGo Smart floor heating thermostat",
    "slug": "linkedgo-smart-floor-heating-thermostat",
    "description": "Smart thermostat powered by Shelly, designed for precise control of underfloor heating. Manages heating valves and can signal the heat source to turn on or off. Equipped with humidity sensing, anti-freeze protection, and full Shelly capabilities.",
    "longDescription": "Smart thermostat powered by Shelly, designed for precise control of underfloor heating. Manages heating valves and can signal the heat source to turn on or off. Equipped with humidity sensing, anti-freeze protection, and full Shelly capabilities.",
    "price": 62.1,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LinkedGoThermostatST1820_-_1_-_main_1.png?v=1739884619",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LinkedGoThermostatST1820---2.jpg?v=1739884619",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LinkedGoThermostatST1820--3.jpg?v=1739884619",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LinkedGoThermostatST1820--4.jpg?v=1739884619",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/ST-1820---live-5.jpg?v=1739884619"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "All Products Collection",
      "discountable",
      "Powered by Shelly",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "LinkedGo",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "linkedgo-smart-floor-heating-thermostat-v1",
        "title": "Default Title",
        "price": 62.1,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "linkedgo-smart-thermostat-st802-b",
    "title": "LinkedGo Smart HVAC thermostat",
    "slug": "linkedgo-smart-thermostat-st802-b",
    "description": "Versatile thermostat for complete HVAC control - fan coil, underfloor heating, ventilation, and cooling. Powered by Shelly for smart automation, remote access, and seamless integration with major platforms.",
    "longDescription": "Versatile thermostat for complete HVAC control - fan coil, underfloor heating, ventilation, and cooling. Powered by Shelly for smart automation, remote access, and seamless integration with major platforms.",
    "price": 98.1,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LinkedGoThermostatST802-B_-_1_-_main_c3d68b26-5473-4213-8fbb-5df0de014064.png?v=1739522474",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LinkedGoThermostatST802-B---2.jpg?v=1739522733",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LinkedGoThermostatST802-B-3.jpg?v=1739522733",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LinkedGoThermostatST802-B-4.jpg?v=1739522733",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Linked-Go-Thermostat-ST802B-usage.png?v=1739976418"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "All Products Collection",
      "discountable",
      "Powered by Shelly",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "LinkedGo",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "linkedgo-smart-thermostat-st802-b-v1",
        "title": "Default Title",
        "price": 98.1,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wall-switch-adapter-legrand",
    "title": "Shelly BLU WS4 + Legrand/Shelly Adapter",
    "slug": "shelly-wall-switch-adapter-legrand",
    "description": "The Shelly BLU WS4 + Legrand/Shelly Adapter by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: All Products Collection, Bluetooth, Corporate Benefits, discountable, Motion. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU WS4 + Legrand/Shelly Adapter by Shelly is a sensors product designed for your smart home. Monitor your home environment with real-time alerts and automation triggers. Features: All Products Collection, Bluetooth, Corporate Benefits, discountable, Motion. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 16.2,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-wall-switch-4-legrand-shelly-main-image.png?v=1728472556",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_Wall_Switch_4_Lifestyle_Legrand_1.jpg?v=1773231844",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly_Wall_Switch_4_Lifestyle_Legrand_2.jpg?v=1773231844"
    ],
    "category": "Sensors",
    "categorySlug": "sensors",
    "tags": [
      "All Products Collection",
      "Bluetooth",
      "Corporate Benefits",
      "discountable",
      "Motion",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "Sensor",
      "SmartController"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wall-switch-adapter-legrand-v1",
        "title": "Default Title",
        "price": 16.2,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "loqed-touch-smart-lock-2s-silver",
    "title": "LOQED Touch Smart Lock 2S Silver",
    "slug": "loqed-touch-smart-lock-2s-silver",
    "description": "The LOQED Touch Smart Lock 2S Silver by LOQED is a security product designed for your smart home. Keep your home safe with smart monitoring, alerts, and remote access. Features: All Products Collection, Corporate Benefits, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The LOQED Touch Smart Lock 2S Silver by LOQED is a security product designed for your smart home. Keep your home safe with smart monitoring, alerts, and remote access. Features: All Products Collection, Corporate Benefits, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 249,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LOQED-Touch-Smart-Lock_SILVER_Main-image.png?v=1770619836",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LOQED-Touch-Smart-Lock_SILVER_Package_f0847835-cf7d-4ae0-93a5-2a426593bb20.jpg?v=1771831872",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LOQED-Touch-Smart-Lock_SILVER_packageclosed.png?v=1771831872"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "All Products Collection",
      "Corporate Benefits",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "LOQED",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "loqed-touch-smart-lock-2s-silver-v1",
        "title": "Silver",
        "price": 249,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "loqed-touch-smart-lock-2s-black",
    "title": "LOQED Touch Smart Lock 2S Black",
    "slug": "loqed-touch-smart-lock-2s-black",
    "description": "The LOQED Touch Smart Lock 2S Black by LOQED is a security product designed for your smart home. Keep your home safe with smart monitoring, alerts, and remote access. Features: All Products Collection, Corporate Benefits, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The LOQED Touch Smart Lock 2S Black by LOQED is a security product designed for your smart home. Keep your home safe with smart monitoring, alerts, and remote access. Features: All Products Collection, Corporate Benefits, Product Feed AU, Product Feed DE, Product Feed FR. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 249,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LOQED-Touch-Smart-Lock_Black_main-image.png?v=1771575145",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LOQED-Touch-Smart-Lock_Black_package.jpg?v=1771575145",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/LOQED-Touch-Smart-Lock_Black_pack-closed.png?v=1771575145"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "All Products Collection",
      "Corporate Benefits",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "LOQED",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "loqed-touch-smart-lock-2s-black-v1",
        "title": "Black",
        "price": 249,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "loqed-touch-smart-lock",
    "title": "LOQED Touch Smart Lock list",
    "slug": "loqed-touch-smart-lock",
    "description": "The LOQED Touch Smart Lock list by LOQED is a security product designed for your smart home. Keep your home safe with smart monitoring, alerts, and remote access. Features: discountable, New. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The LOQED Touch Smart Lock list by LOQED is a security product designed for your smart home. Keep your home safe with smart monitoring, alerts, and remote access. Features: discountable, New. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 149.4,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Loqed-silver-Main-image.png?v=1751024113",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/loqed-black-shelly-main-image.png?v=1751024113"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "discountable",
      "New"
    ],
    "brand": "LOQED",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "loqed-touch-smart-lock-v1",
        "title": "Black",
        "price": 149.4,
        "available": true
      },
      {
        "id": "loqed-touch-smart-lock-v2",
        "title": "Silver",
        "price": 149.4,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "smart-baby-monitor",
    "title": "Smart Baby Monitor System",
    "slug": "smart-baby-monitor",
    "description": "Ensure your baby’s safety with crystal-clear video, real-time notifications, and personalized sleep insights. This award-winning smart baby monitor with a dedicated touchscreen keeps you connected anywhere.",
    "longDescription": "Ensure your baby’s safety with crystal-clear video, real-time notifications, and personalized sleep insights. This award-winning smart baby monitor with a dedicated touchscreen keeps you connected anywhere.",
    "price": 289.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/1354/7173/files/floor_stand_bw.webp?v=1782399004",
      "https://cdn.shopify.com/s/files/1/1354/7173/files/pdp_system_wall_mount.webp?v=1782398945",
      "https://cdn.shopify.com/s/files/1/1354/7173/files/pdp_system_floor_stand.webp?v=1782398952",
      "https://cdn.shopify.com/s/files/1/1354/7173/files/wall_mount_bw.webp?v=1782399004",
      "https://cdn.shopify.com/s/files/1/1354/7173/files/T1-System.jpg?v=1781622132"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "BXGY Orders",
      "Code Support",
      "Core Product",
      "price-from",
      "product-with-pro-camera-campaign",
      "quantity_threshold::3",
      "Referral",
      "YGroup_nanit-pro"
    ],
    "brand": "Nanit",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "smart-baby-monitor-v1",
        "title": "Floor Stand / Camera only",
        "price": 289.99,
        "available": true
      },
      {
        "id": "smart-baby-monitor-v2",
        "title": "Floor Stand / Camera + 8\" Display",
        "price": 399,
        "available": true
      },
      {
        "id": "smart-baby-monitor-v3",
        "title": "Wall Mount / Camera only",
        "price": 289.99,
        "available": true
      },
      {
        "id": "smart-baby-monitor-v4",
        "title": "Wall Mount / Camera + 8\" Display",
        "price": 399,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "duo-cam-doorbell-black-extra-battery",
    "title": "Duo Cam Doorbell + Extra Battery",
    "slug": "duo-cam-doorbell-black-extra-battery",
    "description": "Wyze Duo Cam Doorbell is our most advanced battery-powered video doorbell yet. Dual camera views for people and packages, 2K video and local storage, two-way audio, real-time AI detections and alerts, and motion-activated voice deterrence. Includes Wyze Wi-Fi Chime and Wyze Removable Battery Pack an",
    "longDescription": "Wyze Duo Cam Doorbell is our most advanced battery-powered video doorbell yet. Dual camera views for people and packages, 2K video and local storage, two-way audio, real-time AI detections and alerts, and motion-activated voice deterrence. Includes Wyze Wi-Fi Chime and Wyze Removable Battery Pack and additional Battery so you always have a backup. You can enable 24/7 local recording when you add a MicroSD card (sold separately) and set up the doorbell with hardwired power.",
    "price": 121.98,
    "images": [
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/duo-cam-doorbell-extra-battery-wyze-labs-inc-3873863.png?v=1770920552",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/duo-cam-doorbell-extra-battery-wyze-labs-inc-4511128.jpg?v=1760983277",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/duo-cam-doorbell-extra-battery-wyze-labs-inc-4503792.jpg?v=1760983277",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/duo-cam-doorbell-extra-battery-wyze-labs-inc-4066996.jpg?v=1760983277",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/duo-cam-doorbell-extra-battery-wyze-labs-inc-1069046.jpg?v=1760983277"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "google-feed",
      "Wyze Week Daily"
    ],
    "brand": "Wyze",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "duo-cam-doorbell-black-extra-battery-v1",
        "title": "Default Title",
        "price": 121.98,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "the-secure-entry-bundle",
    "title": "Battery Video Doorbell + Palm Lock",
    "slug": "the-secure-entry-bundle",
    "description": "Wyze Video Doorbell:\n\nHead-to-Toe Viewing\n1536 x 1536 HD+ Resolution\nWire-Free or Wired\nUp to 6-Month Battery Life\nAI-Powered Person & Package Detection\nEasy Install in Minutes\n\nWyze Palm Lock:\n\n\n Contactless entry with palm vein recognition.\n\nNumbered keypad with access codes.\nControl from anywhere",
    "longDescription": "Wyze Video Doorbell:\n\nHead-to-Toe Viewing\n1536 x 1536 HD+ Resolution\nWire-Free or Wired\nUp to 6-Month Battery Life\nAI-Powered Person & Package Detection\nEasy Install in Minutes\n\nWyze Palm Lock:\n\n\n Contactless entry with palm vein recognition.\n\nNumbered keypad with access codes.\nControl from anywhere with Wi-Fi.\nUp to 6 months of battery life.\nManual lock and key option.\nPeace of mind with auto lock.",
    "price": 158.98,
    "images": [
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/battery-video-doorbell-palm-lock-wyze-labs-inc-2693727.jpg?v=1770318973",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/secure-entry-advanced-bundle-wyze-labs-inc-3320877.jpg?v=1760994850",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/secure-entry-advanced-bundle-wyze-labs-inc-3734314.jpg?v=1760994850",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-palm-lock-wyze-labs-inc-6429560.jpg?v=1758120059",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-palm-lock-wyze-labs-inc-8626232.jpg?v=1758120058"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "all-feed",
      "Nav: Access Management"
    ],
    "brand": "Wyze",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "the-secure-entry-bundle-v1",
        "title": "Default Title",
        "price": 158.98,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "wyze-battery-video-doorbell",
    "title": "Wyze Battery Video Doorbell",
    "slug": "wyze-battery-video-doorbell",
    "description": "Head-to-Toe Viewing\n\n 1536 x 1536 HD+ Resolution\n\n Wire-Free or Wired\nUp to 6-Month Battery Life\n\n AI-Powered Person & Package Detection\nEasy Install in Minutes",
    "longDescription": "Head-to-Toe Viewing\n\n 1536 x 1536 HD+ Resolution\n\n Wire-Free or Wired\nUp to 6-Month Battery Life\n\n AI-Powered Person & Package Detection\nEasy Install in Minutes",
    "price": 65.98,
    "images": [
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-battery-video-doorbell-wyze-labs-inc-6120700.webp?v=1775080127",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-battery-video-doorbell-wyze-labs-inc-9627246.webp?v=1779420907",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-battery-video-doorbell-wyze-labs-inc-6207352.webp?v=1775152276",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-battery-video-doorbell-wyze-labs-inc-8353819.webp?v=1775152276",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-battery-video-doorbell-wyze-labs-inc-5217819.webp?v=1775152276"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "A-grade",
      "all-feed",
      "cb-bestsellers",
      "cb-wireless",
      "Dangerous Goods",
      "llm-txt",
      "Nav: Video Doorbells",
      "Nav: Wireless Cameras",
      "Smart Cameras"
    ],
    "brand": "Wyze",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "wyze-battery-video-doorbell-v1",
        "title": "Black / No Chime",
        "price": 65.98,
        "available": true
      },
      {
        "id": "wyze-battery-video-doorbell-v2",
        "title": "Black / Add Chime",
        "price": 79.98,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "wyze-cam-v3",
    "title": "Wyze Cam v3",
    "slug": "wyze-cam-v3",
    "description": "Our award-winning wired smart camera is back with illuminating Color Night Vision and new outdoor-friendly IP65 weatherproofing. Keep an eye on what matters most - indoor or out, rain or shine, light or dark.",
    "longDescription": "Our award-winning wired smart camera is back with illuminating Color Night Vision and new outdoor-friendly IP65 weatherproofing. Keep an eye on what matters most - indoor or out, rain or shine, light or dark.",
    "price": 25.98,
    "images": [
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-cam-v3-wyze-labs-inc-511906.png?v=1762447526",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-cam-v3-wyze-labs-inc-146904.jpg?v=1750110895",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-cam-v3-wyze-labs-inc-519310.jpg?v=1750110896",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-cam-v3-wyze-labs-inc-961523.jpg?v=1750110896",
      "https://cdn.shopify.com/s/files/1/0580/0450/4738/files/wyze-cam-v3-wyze-labs-inc-511482.jpg?v=1750110896"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "A-grade",
      "Buy with Prime",
      "EOL",
      "hms cameras",
      "pets",
      "Pricing",
      "Prime Day 24",
      "Prime Day Sale",
      "RV",
      "Trade-in"
    ],
    "brand": "Wyze",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "wyze-cam-v3-v1",
        "title": "White / 1 Pack",
        "price": 25.98,
        "available": true
      },
      {
        "id": "wyze-cam-v3-v2",
        "title": "White / 2 Pack",
        "price": 50.98,
        "available": true
      },
      {
        "id": "wyze-cam-v3-v3",
        "title": "White / 3 Pack",
        "price": 76.98,
        "available": true
      },
      {
        "id": "wyze-cam-v3-v4",
        "title": "Black / 1 Pack",
        "price": 25.98,
        "available": false
      },
      {
        "id": "wyze-cam-v3-v5",
        "title": "Black / 2 Pack",
        "price": 50.98,
        "available": false
      },
      {
        "id": "wyze-cam-v3-v6",
        "title": "Black / 3 Pack",
        "price": 76.98,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t81721w1-4-t9000121-1",
    "title": "eufyCam S4 (4-Cam Kit) + eufy HomeBase Professional S1",
    "slug": "bundle-t81721w1-4-t9000121-1",
    "description": "The bundle includes 4 eufyCam S4+ 1 HomeBase™ Professional S1\n\n\n\n\nRevolutionary Triple-Lens Bullet-PTZ Camera: A single groundbreaking device that replaces and outperforms separate bullet and PTZ cameras. The upper 4K bullet lens delivers a 130° fixed wide view, while the lower 2K dual-lens PTZ offe",
    "longDescription": "The bundle includes 4 eufyCam S4+ 1 HomeBase™ Professional S1\n\n\n\n\nRevolutionary Triple-Lens Bullet-PTZ Camera: A single groundbreaking device that replaces and outperforms separate bullet and PTZ cameras. The upper 4K bullet lens delivers a 130° fixed wide view, while the lower 2K dual-lens PTZ offers 360° smart tracking and zoom.\n\n\n \n\n\n\n\n\n\nBullet-to-PTZ Tracking and Auto-Framing: Once the bullet cam detects a subject, the PTZ camera instantly locks on, tracks, and zooms in to capture details up to 164 ft away. When more subjects enter the frame, it automatically zooms out to ensure they all stay visible.\n\n\n\n\n\n\n\nPowerful Solar-Charging with SolarPlus™: Stay charged year-round with a 5.5W ultra-large solar panel and SolarPlus™ 2.0. Just 1 hour of direct sunlight a day keeps the camera running, and the detachable design makes setup easy and flexible. \n\n\n\n\n\n\n\nGreat on Its Own: eufyCam S4 can work independently—no HomeBase™ needed. It features on-device AI for smart human, vehicle, and pet detection. It comes with 32 GB built-in storage, expandable up to 256 GB via microSD (not included).\n\n\n\n\n\n\n\nBetter with HomeBase™ : Unlock BionicMind™ AI to differentiate family from strangers. With 16 GB built-in storage, expandable up to 16 TB, rest easy knowing your videos are stored securely. If you already own a HomeBase™ S380, please make sure it’s updated to version V3.7.2.8 or later, and your eufy app is updated to the latest version to enable 24/7 recording and Snapshot features.*HomeB",
    "price": 1899.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/T81701W1_4_T9000121_1_9.png?v=1783946404",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/T81721W1_4T9000121_1.png?v=1782732359"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "CLtag: New",
      "CLtag:Hot",
      "ListingTag2:orange: Bullet-PTZ Camera",
      "ListingTag3:orange:Auto-Framing",
      "S",
      "security",
      "Yards"
    ],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t81721w1-4-t9000121-1-v1",
        "title": "Default Title",
        "price": 1899.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "e814x121-eufycam-c37-2-cam-kit",
    "title": "eufyCam C37 2-Cam Kit",
    "slug": "e814x121-eufycam-c37-2-cam-kit",
    "description": "𝟑𝟔𝟎° 𝐀𝐈 𝐓𝐫𝐚𝐜𝐤𝐢𝐧𝐠 𝐰𝐢𝐭𝐡 𝐏𝐚𝐧 𝐚𝐧𝐝 𝐓𝐢𝐥𝐭: Deliver 360° property coverage and eliminate blind spots with a single camera. Auto-tracking keeps subjects perfectly centered, providing ultimate home protection. NOTE: For smooth operation of your eufyCam C37, please update your eufy A",
    "longDescription": "𝟑𝟔𝟎° 𝐀𝐈 𝐓𝐫𝐚𝐜𝐤𝐢𝐧𝐠 𝐰𝐢𝐭𝐡 𝐏𝐚𝐧 𝐚𝐧𝐝 𝐓𝐢𝐥𝐭: Deliver 360° property coverage and eliminate blind spots with a single camera. Auto-tracking keeps subjects perfectly centered, providing ultimate home protection. NOTE: For smooth operation of your eufyCam C37, please update your eufy App to version 6.0.10 or newer.\n𝐃𝐞𝐭𝐚𝐜𝐡𝐚𝐛𝐥𝐞 𝐒𝐨𝐥𝐚𝐫 𝐏𝐚𝐧𝐞𝐥𝐬 𝐟𝐨𝐫 𝐕𝐞𝐫𝐬𝐚𝐭𝐢𝐥𝐞 𝐈𝐧𝐬𝐭𝐚𝐥𝐥𝐚𝐭𝐢𝐨𝐧: Position each 3W solar panel for optimal sunlight while pointing the cameras exactly where you need them. Never compromise between viewing angle and power. Enjoy continuous charging with zero maintenance, rain or shine.\n𝟐𝐊 𝐂𝐨𝐥𝐨𝐫 𝐍𝐢𝐠𝐡𝐭 𝐕𝐢𝐬𝐢𝐨𝐧: Capture crystal-clear details with 2K resolution, delivering 77% more pixels than standard 1080p. The built-in spotlight illuminates faces, license plates, and clothing details in vivid color, even in total darkness.\n𝐒𝐦𝐚𝐫𝐭 𝐀𝐈 𝐃𝐞𝐭𝐞𝐜𝐭𝐢𝐨𝐧: Instantly identify people, vehicles, and pets. The camera automatically tracks their movement to deliver highly relevant alerts and crystal-clear monitoring.\n𝐙𝐞𝐫𝐨 𝐌𝐨𝐧𝐭𝐡𝐥𝐲 𝐅𝐞𝐞𝐬: Protect your home without cloud subscriptions or hidden costs. Save up to $300 over three years and experience complete security without falling into the subscription trap\n𝐒𝐞𝐜𝐮𝐫𝐞 𝐋𝐨𝐜𝐚𝐥 𝐒𝐭𝐨𝐫𝐚𝐠𝐞: To record video, insert a microSD card (up to 256GB, sold separately) or connect the camera to HomeBase. Bank-grade encryption keeps your footage private",
    "price": 299.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/C37____1_1_1_6b73fbb4-87fb-4611-a68a-a5a4dcc8c3c1_2.png?v=1782439427",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/d4f70b20ae08baa91175811c4f952f6f_c6707c99-8c58-451f-b831-c4715a11f286.png?v=1776305465",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/63181aa01e5d7c4c557eea6f88efc914_ac1a3555-1945-446d-a851-3539134bb875.png?v=1776305465",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/6effdfa437ab84d3ca0c5c5fc7768279_285c622b-1319-483e-8bc7-ba3daa9ed576.png?v=1776305465",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/dccdd7498868d2e12c8aa8bff5f2c727_e4b599c3-52a6-46c3-935b-5c6c315ea4c0.png?v=1776305465"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "CLtag:New",
      "Color Night Vision",
      "ListingTag1:orange:NEW",
      "ListingTag3:orange: Color Night Vision",
      "Wired"
    ],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "e814x121-eufycam-c37-2-cam-kit-v1",
        "title": "White",
        "price": 299.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t8134121-3",
    "title": "SoloCam S220 (3-Cam Pack)",
    "slug": "bundle-t8134121-3",
    "description": "Solar Charging: Keeps the battery full, so you don't have to. 3 hours of sunlight daily keeps it running.\n\n\nDay and Night Clarity: Infrared LEDs and an f/1.6 aperture allow more to be seen for excellent night vision.\n\n\nEasy Installation: Put it anywhere thanks to its tiny size and wire-free design.",
    "longDescription": "Solar Charging: Keeps the battery full, so you don't have to. 3 hours of sunlight daily keeps it running.\n\n\nDay and Night Clarity: Infrared LEDs and an f/1.6 aperture allow more to be seen for excellent night vision.\n\n\nEasy Installation: Put it anywhere thanks to its tiny size and wire-free design. Drill one hole, once.\n\n\n \n\n\nHuman Detection: AI alerts* you to anyone in your yard, whether family, a courier, or a stranger. Powerful on its own, enhanced by HomeBase™ 3 adding individual facial recognition.\n\n\n\n\nNo Monthly Fee: One-time purchase. No monthly fees or hidden costs. On-device storage** and AI for complete security and transparency.\n\n\nWeather Resistant: Ready to protect come rain, hail, or shine with its IP67 rating.",
    "price": 299.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/193e842b747530f01246344c06e34e1d_b1ff535e-b438-456e-9bc3-ac22a2c05b6d.png?v=1746688080"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "2K",
      "Battery",
      "E",
      "Front Door",
      "ListingTag1:orange: NEW",
      "Over $300.00",
      "S220",
      "security",
      "SoloCam",
      "Support WiFi Connection Yes",
      "WiFi",
      "xmas25coupon",
      "Yards"
    ],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t8134121-3-v1",
        "title": "White",
        "price": 299.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-e81721w1-1-t87a01w1-1",
    "title": "eufyCam S4 2-Cam Kit + eufy Smart Display E10",
    "slug": "bundle-e81721w1-1-t87a01w1-1",
    "description": "Revolutionary Triple-Lens Bullet-PTZ Camera: A single groundbreaking device that replaces and outperforms separate bullet and PTZ cameras. The upper 4K bullet lens delivers a 130° fixed wide view, while the lower 2K dual-lens PTZ offers 360° smart tracking and zoom.\n\n\n\nBullet-to-PTZ Tracking and Aut",
    "longDescription": "Revolutionary Triple-Lens Bullet-PTZ Camera: A single groundbreaking device that replaces and outperforms separate bullet and PTZ cameras. The upper 4K bullet lens delivers a 130° fixed wide view, while the lower 2K dual-lens PTZ offers 360° smart tracking and zoom.\n\n\n\nBullet-to-PTZ Tracking and Auto-Framing: Once the bullet cam detects a subject, the PTZ camera instantly locks on, tracks, and zooms in to capture details up to 164 ft away. When more subjects enter the frame, it automatically zooms out to ensure they all stay visible.\n\n\nPowerful Solar-Charging with SolarPlus™: Stay charged year-round with a 5.5W ultra-large solar panel and SolarPlus™ 2.0. Just 1 hour of direct sunlight a day keeps the camera running, and the detachable design makes setup easy and flexible. \n\n\nBetter with HomeBase™ S380: Unlock BionicMind™ AI to differentiate family from strangers. With 16 GB built-in storage, expandable up to 16 TB, rest easy knowing your videos are stored securely. Before setup, update your HomeBase™ S380 to version V3.7.2.8 or later and use the latest eufy app version; otherwise, eufyCam S4 won’t support 24/7 recording or Snapshot.*HomeBase™ 2(Homebase™ S280) , Homebase™ mini, Homebase™ Professional and eufy NVR are not currently supported.\n\n\nPrecise Detection, Powerful Deterrence: Radar and PIR sensors deliver precise motion alerts with fewer false alarms. When a threat is detected within your set zone or schedule, red and blue warning lights and a 105 dB siren activate to",
    "price": 1049.98,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/S42_1_61d9b25d-6ea1-43d8-931c-dd8740be5a79.png?v=1774232622",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/2_d938aaa5-7539-4dd9-87d6-35e3a883e8c9.png?v=1778228315",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/5_0a08eb33-e619-46f9-b6ec-419637ac468a.png?v=1778228355",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/4_b66635f9-62b7-44b4-9377-0d34bd961d8a.png?v=1778228340",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/3_7cff7a27-4001-422d-93e9-e4dca0511a0b.png?v=1778228354"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "CLtag:New",
      "Col:1-Security",
      "Col:2-Security Camera",
      "ListingTag1:orange:NEW",
      "ListingTag2:orange: Bullet-PTZ Camera",
      "ListingTag3:orange:Auto-Framing",
      "S Series",
      "security",
      "security camera",
      "xmas25coupon"
    ],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-e81721w1-1-t87a01w1-1-v1",
        "title": "2-Cam Kit",
        "price": 1049.98,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t81721w1-1-t87a01w1-1-e85v0jy1-1",
    "title": "eufyCam S4 +Smart Display E10 + eufy FamiLock S3 Max",
    "slug": "bundle-t81721w1-1-t87a01w1-1-e85v0jy1-1",
    "description": "eufyCam S4:\n\n\nRevolutionary Triple-Lens Bullet-PTZ Camera: A single groundbreaking device that replaces and outperforms separate bullet and PTZ cameras. The upper 4K bullet lens delivers a 130° fixed wide view, while the lower 2K dual-lens PTZ offers 360° smart tracking and zoom.\n\n\n\nBullet-to-PTZ Tr",
    "longDescription": "eufyCam S4:\n\n\nRevolutionary Triple-Lens Bullet-PTZ Camera: A single groundbreaking device that replaces and outperforms separate bullet and PTZ cameras. The upper 4K bullet lens delivers a 130° fixed wide view, while the lower 2K dual-lens PTZ offers 360° smart tracking and zoom.\n\n\n\nBullet-to-PTZ Tracking and Auto-Framing: Once the bullet cam detects a subject, the PTZ camera instantly locks on, tracks, and zooms in to capture details up to 164 ft away. When more subjects enter the frame, it automatically zooms out to ensure they all stay visible.\n\n\nPowerful Solar-Charging with SolarPlus™: Stay charged year-round with a 5.5W ultra-large solar panel and SolarPlus™ 2.0. Just 1 hour of direct sunlight a day keeps the camera running, and the detachable design makes setup easy and flexible. \n\n\nGreat on Its Own: eufyCam S4 can work independently—no HomeBase™ needed. It features on-device AI for smart human, vehicle, and pet detection. It comes with 32 GB built-in storage, expandable up to 256 GB via microSD (not included).\n\n\nBetter with HomeBase™ S380: Unlock BionicMind™ AI to differentiate family from strangers. With 16 GB built-in storage, expandable up to 16 TB, rest easy knowing your videos are stored securely. If you already own a HomeBase™ S380, please make sure it’s updated to version V3.7.2.8 or later, and your eufy app is updated to the latest version to enable 24/7 recording and Snapshot features.*HomeBase™ 2(Homebase™ S280) , Homebase™ mini, Homebase™ Professional and eu",
    "price": 999.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/S4_S3_Max.png?v=1770107097",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/4_97d87cf7-168f-4536-b3a9-8d6b077c27d9.jpg?v=1774452918",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/2_6addbba7-81d1-484f-bf0f-e075ccb55007.jpg?v=1774452918",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/3_592b6b61-d27a-4320-bcb7-d0b78f66b78d.jpg?v=1774452918",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/5_95faa3a8-bffa-4b3c-9e53-e74ede1b3390.jpg?v=1774452918"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "4K",
      "buy_enough_send_gift_exclude",
      "CLtag:Hot",
      "CLtag:New",
      "Col:1-Security",
      "Col:2-Security Camera",
      "Indoors",
      "ListingTag1:orange:NEW",
      "ListingTag2:orange: Bullet-PTZ Camera",
      "ListingTag3:orange:Auto-Framing",
      "S",
      "S Series",
      "security",
      "Yards"
    ],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t81721w1-1-t87a01w1-1-e85v0jy1-1-v1",
        "title": "bundle",
        "price": 999.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t81721w1-1-t87a01w1-1-t8214111-1",
    "title": "eufyCam S4 +Smart Display E10 + Video Doorbell E340",
    "slug": "bundle-t81721w1-1-t87a01w1-1-t8214111-1",
    "description": "eufyCam S4:\n\n\nRevolutionary Triple-Lens Bullet-PTZ Camera: A single groundbreaking device that replaces and outperforms separate bullet and PTZ cameras. The upper 4K bullet lens delivers a 130° fixed wide view, while the lower 2K dual-lens PTZ offers 360° smart tracking and zoom.\n\n\n\nBullet-to-PTZ Tr",
    "longDescription": "eufyCam S4:\n\n\nRevolutionary Triple-Lens Bullet-PTZ Camera: A single groundbreaking device that replaces and outperforms separate bullet and PTZ cameras. The upper 4K bullet lens delivers a 130° fixed wide view, while the lower 2K dual-lens PTZ offers 360° smart tracking and zoom.\n\n\n\nBullet-to-PTZ Tracking and Auto-Framing: Once the bullet cam detects a subject, the PTZ camera instantly locks on, tracks, and zooms in to capture details up to 164 ft away. When more subjects enter the frame, it automatically zooms out to ensure they all stay visible.\n\n\nPowerful Solar-Charging with SolarPlus™: Stay charged year-round with a 5.5W ultra-large solar panel and SolarPlus™ 2.0. Just 1 hour of direct sunlight a day keeps the camera running, and the detachable design makes setup easy and flexible. \n\n\nGreat on Its Own: eufyCam S4 can work independently—no HomeBase™ needed. It features on-device AI for smart human, vehicle, and pet detection. It comes with 32 GB built-in storage, expandable up to 256 GB via microSD (not included).\n\n\nBetter with HomeBase™ S380: Unlock BionicMind™ AI to differentiate family from strangers. With 16 GB built-in storage, expandable up to 16 TB, rest easy knowing your videos are stored securely. If you already own a HomeBase™ S380, please make sure it’s updated to version V3.7.2.8 or later, and your eufy app is updated to the latest version to enable 24/7 recording and Snapshot features.*HomeBase™ 2(Homebase™ S280) , Homebase™ mini, Homebase™ Professional and eu",
    "price": 749.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/S4_E340.png?v=1770103276"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "CLtag:Hot",
      "CLtag:New",
      "Col:1-Security",
      "Col:2-Security Camera",
      "security",
      "show_security:New",
      "xmas25coupon"
    ],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t81721w1-1-t87a01w1-1-t8214111-1-v1",
        "title": "bundle",
        "price": 749.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t8416121-4-t80301d1-1-t90e0121-2-t90m0121-1-t90s0121-2",
    "title": "Indoor Cam S350 with Alarm System + HomeBase S380",
    "slug": "bundle-t8416121-4-t80301d1-1-t90e0121-2-t90m0121-1-t90s0121-2",
    "description": "The bundle includes Indoor Cam S350*4 + HomeBase™ S380*1 + Entry Sensor*2 + Motion Sensor*1 +Smoke Alarm E10*2\nIndoor Cam S350:\n\n\nSuperior Clarity: With dual cameras and 4K UHD resolution, this indoor camera delivers clear and detailed views of your home. Whatever you use it to monitor, you'll see i",
    "longDescription": "The bundle includes Indoor Cam S350*4 + HomeBase™ S380*1 + Entry Sensor*2 + Motion Sensor*1 +Smoke Alarm E10*2\nIndoor Cam S350:\n\n\nSuperior Clarity: With dual cameras and 4K UHD resolution, this indoor camera delivers clear and detailed views of your home. Whatever you use it to monitor, you'll see it with incredible clarity.\n\nAdvanced Zoom Capabilities: The 4K wide-angle and 2K telephoto cameras work together to provide an impressive 8× hybrid zoom.\n\nComplete Coverage: With 360° coverage powered by flexible pan-and-tilt, you can enjoy a full view of your space with no blind spots, making it an ideal camera for homes with pets.\n\nExceptional Night Vision: With an f/1.6 aperture sensor and 2 adaptive infrared lights, faces can be seen clearly up to 32 ft away, even in low-light conditions.\n\n Intelligent Tracking: Powered by eufy Security's self-developed algorithm, the AI-powered tracking enable the camera to follow family members or pets around the room.\nCompatible with HomeBase™ S380 with firmware version V3.3.2.6 and above.\n\nAlarm System:\n\n\n\nExpansive Wireless Range with a \nUS version of HomeBase™: Provides a stable connection with HomeBase™ at open-air distances of up to 656 ft (200 m).\n\n Requires a \nUS version of HomeBase™ to Operate:  Compatible with HomeBase ™ Mini (v4.0.5.2 or above), HomeBase ™ 2 (v3.4.1.2 or above, released after 2021), HomeBase ™ 3 (v3.7.2.6 or above), and HomeBase ™ Pro (v4.1.4.3 or above). Ensure your HomeBase ™ is updated to the latest version for",
    "price": 959.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/T8416121_4T90E0121_2T90M0121_1T90S0121_2T9000121_1.png?v=1769599277"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t8416121-4-t80301d1-1-t90e0121-2-t90m0121-1-t90s0121-2-v1",
        "title": "Default Title",
        "price": 959.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t81621w1-4-t80301d1-1-t90e0121-2-t90m0121-2",
    "title": "eufyCam S3 Pro (4-Cam Kit) with Alarm System + HomeBase S380",
    "slug": "bundle-t81621w1-4-t80301d1-1-t90e0121-2-t90m0121-2",
    "description": "The bundle includes eufyCam S3 Pro 4-Cam Kit + HomeBase™ S380*1 + Entry Sensor*2 + Motion Sensor*2\neufyCam S3 Pro 4-Cam Kit:\n\n\n\nSee Nighttime, Bright as Day:  See more, even in the dark. eufyCam S3 Pro combines 4K clarity with MaxColor Vision™ to deliver sharp, full-color footage without a spotlight",
    "longDescription": "The bundle includes eufyCam S3 Pro 4-Cam Kit + HomeBase™ S380*1 + Entry Sensor*2 + Motion Sensor*2\neufyCam S3 Pro 4-Cam Kit:\n\n\n\nSee Nighttime, Bright as Day:  See more, even in the dark. eufyCam S3 Pro combines 4K clarity with MaxColor Vision™ to deliver sharp, full-color footage without a spotlight—even in low-light conditions.\n\n\n\n\n\n\nReliable Solar Power:  Enjoy year-round peace of mind with SolarPlus™ 2.0. Use the built-in panel or included external panel for extended power. Flexible mounting and solar backup keep your security uninterrupted.\n\n\n\n\n\n\nOnly Get Alerts for What Matters:  Dual motion detection with radar and PIR cuts false alerts by 99%, guaranteeing that alerts are only triggered by major security events in specified areas.\n\n\n\n\n\n\nLocal Security*, No Monthly Fee**: HomeBase™ S380 has 16 GB built-in and up to 16 TB expandable storage with no montly fees. Its self-learning AI smartly manages devices, simplifies group control, and keeps your privacy secure.\n\n\n\n\nSmart Home Compatible: Compatible with Apple Home, Alexa, and Google Assistant. Note: Video footage will be in 1080p when using Apple Home.\n\n\n\nAlarm System:\n\n\n\nExpansive Wireless Range with a \nUS version of HomeBase™: Provides a stable connection with HomeBase™ at open-air distances of up to 656 ft (200 m).\n\n Requires a \nUS version of HomeBase™ to Operate:  Compatible with HomeBase ™ Mini (v4.0.5.2 or above), HomeBase ™ 2 (v3.4.1.2 or above, released after 2021), HomeBase ™ 3 (v3.7.2.6 or above), and HomeBase",
    "price": 1219.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/T81621W1_4_T90E0121_2_T90M0121_1_T80301D1_1_T80301D1-85_1.png?v=1769592580"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t81621w1-4-t80301d1-1-t90e0121-2-t90m0121-2-v1",
        "title": "Default Title",
        "price": 1219.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t81701w1-4-t80301d1-1-t90e0121-4-t90s0121-1-t90f0121-1-t90m0121-1-t90r0121-1",
    "title": "eufy SoloCam S340 (4-Cam Kit) with Alarm System + HomeBase S380",
    "slug": "bundle-t81701w1-4-t80301d1-1-t90e0121-4-t90s0121-1-t90f0121-1-t90m0121-1-t90r0121-1",
    "description": "The bundle includes SoloCam S340*4+ HomeBase™ S380*1+ Entry Sensor*4+ Motion Sensor*1+  Smoke Alarm*1+ Indoor Siren E20*1+  Flood and Freeze Sensor*1\nSoloCam S340: \n\n\n\nEnhanced Dual-Camera Clarity  Up to 40 ft (12 m):  Capture every event around your home in ultra-clear 3K resolution. Enjoy sharp, d",
    "longDescription": "The bundle includes SoloCam S340*4+ HomeBase™ S380*1+ Entry Sensor*4+ Motion Sensor*1+  Smoke Alarm*1+ Indoor Siren E20*1+  Flood and Freeze Sensor*1\nSoloCam S340: \n\n\n\nEnhanced Dual-Camera Clarity  Up to 40 ft (12 m):  Capture every event around your home in ultra-clear 3K resolution. Enjoy sharp, detailed visuals with 8× zoom to see what matters most.\n\n\n\n\n\n\nSolar-Powered, Install Once and it Runs Forever: Experience constant peace of mind with this solar-powered security camera that's easy to set up and always on, thanks to its removable solar panel.\n\n\n\n\n\n\n360° Guardian, No Blind Spots: Say goodbye to blind spots with full home coverage. Enjoy 360° surveillance, check your front porch, monitor your backyard, and keep an eye on the driveway with ease.\n\n\n\n\n\n\nExperience Dual Views for Ultimate Surveillance: See the big picture while zooming in on crucial details, all in one frame.\n\n\n\nAlarm System:\n\n\n\nExpansive Wireless Range with a  US version of HomeBase™: Provides a stable connection with HomeBase™ at open-air distances of up to 656 ft (200 m).\n\n Requires a  US version of HomeBase™ to Operate:  Compatible with HomeBase ™ Mini (v4.0.5.2 or above), HomeBase ™ 2 (v3.4.1.2 or above, released after 2021), HomeBase ™ 3 (v3.7.2.6 or above), and HomeBase ™ Pro (v4.1.4.3 or above). Ensure your HomeBase ™ is updated to the latest version for optimal performance.",
    "price": 1299.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/Frame_2121235745.png?v=1782274894",
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/T81701W1_4_T90E0121_4_T90M0121_1_T90S0121_1_T90F0121_1_T9000121_1_T90R0121_1.png?v=1769589190"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t81701w1-4-t80301d1-1-t90e0121-4-t90s0121-1-t90f0121-1-t90m0121-1-t90r0121-1-v1",
        "title": "Default Title",
        "price": 1299.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t90e0121-5-t90m0121-5-t90f0121-5",
    "title": "eufy Basic Alarm System",
    "slug": "bundle-t90e0121-5-t90m0121-5-t90f0121-5",
    "description": "Bundle Includes 5  Entry Sensor E20 + 5   Motion Sensor E20+ 5  Flood and Freeze Sensor E20\n\n\nExpansive Wireless Range with a \nUS version of HomeBase™: Provides a stable connection with HomeBase™ at open-air distances of up to 656 ft (200 m).\n\n\nRequires a \nUS version of HomeBase™ to Operate:  Compat",
    "longDescription": "Bundle Includes 5  Entry Sensor E20 + 5   Motion Sensor E20+ 5  Flood and Freeze Sensor E20\n\n\nExpansive Wireless Range with a \nUS version of HomeBase™: Provides a stable connection with HomeBase™ at open-air distances of up to 656 ft (200 m).\n\n\nRequires a \nUS version of HomeBase™ to Operate:  Compatible with HomeBase ™ Mini (v4.0.5.2 or above), HomeBase ™ 2 (v3.4.1.2 or above, released after 2021), HomeBase ™ 3 (v3.7.2.6 or above), and HomeBase ™ Pro (v4.1.4.3 or above). Ensure your HomeBase ™ is updated to the latest version for optimal performance.\n\n\n  Entry Sensor E20: \n\n\nDual-Side Detection: Supports both left and right-side installation for quick, error-free setup.\n\n\nConvenient Bypass Button: Simply press the bypass button to temporarily deactivate the sensor, allowing you to open the door without triggering an alarm. Your other sensors remain active.\n\nLong-Lasting 5-Year Battery Life: Features a CR123A battery with up to a 5-year lifespan, meaning less maintenance for you.\n\nMotion Sensor E20:\n\nPet-Friendly Detection to Reduce False Alarms: Differentiates between humans and pets, reducing false alarms for pets up to 80 lb.\n\nLong-Lasting 5-Year Battery Life: Includes a 1,400 mAh CR123A battery for long life and low maintenance.\n\nEasy and Versatile Installation: Mounts effortlessly on walls or corners with simple height setup—no extra adjustment required.\n\n Flood and Freeze Sensor E20:\n\n\nDual Detection for Flooding and Freezing: Monitors for water leaks and freezing temper",
    "price": 549.85,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/T90E0121_5_T90M0121_5_T90F0121_5.png?v=1769514928"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "DIFM",
      "security"
    ],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t90e0121-5-t90m0121-5-t90f0121-5-v1",
        "title": "White",
        "price": 549.85,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t81621w1-4-t9000121-1",
    "title": "eufyCam S3 Pro Add-on Camera (4-Cam Kit)  + eufy HomeBase Professional S1",
    "slug": "bundle-t81621w1-4-t9000121-1",
    "description": "The bundle includes 4 eufyCam S3 Pro Add-on Camera + 1 HomeBase™ Professional S1\neufyCam S3 Pro: \n\n\nNighttime That's as Bright as Day: Harness the power of a 4K camera combined with MaxColor Vision™ technology. eufyCam S3 Pro captures exceptionally detailed surveillance footage in every frame, offer",
    "longDescription": "The bundle includes 4 eufyCam S3 Pro Add-on Camera + 1 HomeBase™ Professional S1\neufyCam S3 Pro: \n\n\nNighttime That's as Bright as Day: Harness the power of a 4K camera combined with MaxColor Vision™ technology. eufyCam S3 Pro captures exceptionally detailed surveillance footage in every frame, offering day-like image clarity even in ultra-low light conditions without the need for a spotlight.\n\n\n\n\n\nReliable Solar Power System: Experience peace of mind year-round with continuous, reliable security powered by SolarPlus™ 2.0 technology. Choose the built-in panel for streamlined efficiency or add an external panel to expand energy coverage. This system offers versatile mounting options and reliable backup power for continuous security.(not includes backup solar panel).\n\n\n\n\n\n\nRadar-Powered Detection Alerts Only What Matters: The dual motion detection system, combining radar and passive infrared (PIR), accurately identifies human movement and reduces false alerts by 99%, guaranteeing that alerts are only triggered by major security events in specified areas.\n\n\n\n\n\n\nCompatible with Apple Home, Alexa, and Google Assistant. (The video footage will be 1080P resolution when using Apple Home.)\n\n\n\nHomeBase™ Professional S1:\n\n\n\nUninterrupted Video Security: Stay secure during power or Internet outages with 4G connectivity and a 24-hour built-in battery for continuous vid\n\n\n\n\n\nDevice Compatibility:Compatible with select eufy devices, including eufy POE cameras, eufyCams, eufy battery doorbell",
    "price": 1379.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/T81621W1_4T9000121_1.png?v=1769415777"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t81621w1-4-t9000121-1-v1",
        "title": "Default Title",
        "price": 1379.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "bundle-t90k0121-2",
    "title": "eufy Key Fob E10 (2 Pack)",
    "slug": "bundle-t90k0121-2",
    "description": "Quick Arm and Disarm: Includes 4 modes—Home, Away, Disarm, and SOS—for easy arming and disarming.\nWeather-Resistant and Durable: With an IP65-rated dust and waterproof design, the key fob operates reliably in both dusty and damp environments, reducing maintenance needs.\nVersatile Carrying Options: E",
    "longDescription": "Quick Arm and Disarm: Includes 4 modes—Home, Away, Disarm, and SOS—for easy arming and disarming.\nWeather-Resistant and Durable: With an IP65-rated dust and waterproof design, the key fob operates reliably in both dusty and damp environments, reducing maintenance needs.\nVersatile Carrying Options: Easily attach to a keychain or wear with a lanyard for convenient, on-the-go access.\n\n Requires a US version of HomeBase™ to Operate: Compatible with HomeBase ™ Mini (v4.0.5.2 or above), HomeBase ™ 2 (v3.4.1.2 or above, released after 2021), HomeBase ™ 3 (v3.7.2.6 or above), and HomeBase ™ Pro (v4.1.4.3 or above). Ensure your HomeBase ™ is updated to the latest version for optimal performance.",
    "price": 59.98,
    "images": [
      "https://cdn.shopify.com/s/files/1/0504/7094/4954/files/T90K0121_2.png?v=1767692443"
    ],
    "category": "Security",
    "categorySlug": "security",
    "tags": [
      "DIFM",
      "security"
    ],
    "brand": "eufy",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bundle-t90k0121-2-v1",
        "title": "White",
        "price": 59.98,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wall-display-x1i-silver",
    "title": "Shelly Wall Display X1i Silver",
    "slug": "shelly-wall-display-x1i-silver",
    "description": "The Shelly Wall Display X1i Silver by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: not-discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wall Display X1i Silver by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: not-discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 189,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wall-Display-X1i-Silver_main-image.png?v=1783436581",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display-X1i-Silver_diagonal_view.jpg?v=1783436580",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display-X1i-Silver_Back.jpg?v=1783436580",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display-X1i-Silver_Size.jpg?v=1783436580",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display-X1i-Silver_side_view.jpg?v=1783436580"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "not-discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wall-display-x1i-silver-v1",
        "title": "Silver",
        "price": 189,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wall-display-x1i-black",
    "title": "Shelly Wall Display X1i Black",
    "slug": "shelly-wall-display-x1i-black",
    "description": "The Shelly Wall Display X1i Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: Bluetooth, Plus, Wall Display, Wi-Fi. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wall Display X1i Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: Bluetooth, Plus, Wall Display, Wi-Fi. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 189,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wall-Display-X1i-Black_main-image.png?v=1781703296",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display-X1i-Black_diagonal_view.jpg?v=1781703302",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display-X1i-Black_side_view.jpg?v=1781703301",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display-X1i-Black_Size.jpg?v=1781703304",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display-X1i-Black_Back.jpg?v=1781703299"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "Bluetooth",
      "Plus",
      "Wall Display",
      "Wi-Fi"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wall-display-x1i-black-v1",
        "title": "Black",
        "price": 189,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wave-i4-dc-eu-lr",
    "title": "Shelly Wave i4 DC EU LR",
    "slug": "shelly-wave-i4-dc-eu-lr",
    "description": "The Shelly Wave i4 DC EU LR by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, NewLR. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wave i4 DC EU LR by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, NewLR. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 18.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wave-i4-DC-main-image.png?v=1727260149",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/02_Wave_i4DC_webshop-625x625.webp?v=1726740671",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/03_Wave_i4DC_webshop-625x625.webp?v=1726740671",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/PNG_Wave_i4_DC-625x625.webp?v=1726740672"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable",
      "NewLR"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wave-i4-dc-eu-lr-v1",
        "title": "Default Title",
        "price": 18.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-rc-button-4-zb",
    "title": "Shelly BLU RC Button 4 ZB",
    "slug": "shelly-blu-rc-button-4-zb",
    "description": "The Shelly BLU RC Button 4 ZB by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, SmartController. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU RC Button 4 ZB by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, SmartController. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 17.1,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-RC-button-4_EU-main-image.png?v=1750072878",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/RCbuttonEU3.webp?v=1755850608",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/RCbuttonEU2.webp?v=1755850608",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/RCButtonEU1.webp?v=1755850608",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/rcbuttononwallEU.webp?v=1755850608"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable",
      "SmartController"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-rc-button-4-zb-v1",
        "title": "Default Title",
        "price": 17.1,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-button-add-on-list",
    "title": "Shelly Button Add-on List",
    "slug": "shelly-button-add-on-list",
    "description": "The Shelly Button Add-on List by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Button Add-on List by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 7.16,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_black_main-image-01.png?v=1765525740",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_white_main-image-01.png?v=1765525740",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_white_side_view_02_1.jpg?v=1765874279",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_white_side_view_03_1.jpg?v=1765874279",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_black_side_view_02.jpg?v=1765873590"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-button-add-on-list-v1",
        "title": "Black",
        "price": 7.16,
        "available": true
      },
      {
        "id": "shelly-button-add-on-list-v2",
        "title": "White",
        "price": 7.16,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-button-tough-1-zb",
    "title": "Shelly BLU Button Tough 1 ZB List",
    "slug": "shelly-blu-button-tough-1-zb",
    "description": "The Shelly BLU Button Tough 1 ZB List by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, SmartController. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Button Tough 1 ZB List by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, SmartController. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 16.2,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Button-Tought-1-Black-main-image.png?v=1765792374",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Button-Tought-1-Ivory-main-image.png?v=1765792374",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Button-Tought-1-Mocha-main-image.png?v=1763733254"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable",
      "SmartController"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-button-tough-1-zb-v1",
        "title": "Black",
        "price": 16.2,
        "available": true
      },
      {
        "id": "shelly-blu-button-tough-1-zb-v2",
        "title": "Ivory",
        "price": 16.2,
        "available": true
      },
      {
        "id": "shelly-blu-button-tough-1-zb-v3",
        "title": "Mocha",
        "price": 16.2,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "neo-smart-water-valve-nas-wv02w",
    "title": "Neo Smart Water Valve NAS-WV02W",
    "slug": "neo-smart-water-valve-nas-wv02w",
    "description": "The Neo Smart Water Valve NAS-WV02W by Neo is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: Powered by Shelly. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Neo Smart Water Valve NAS-WV02W by Neo is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: Powered by Shelly. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 278.1,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Water-Valve_main-image.png?v=1763711133",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Water-Valve_front_valves.jpg?v=1764076724",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Water-Valve_front.jpg?v=1764076724",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Water-Valve_accessories.jpg?v=1764076724",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Water-Valve_bottom.jpg?v=1764076724"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "Powered by Shelly"
    ],
    "brand": "Neo",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "neo-smart-water-valve-nas-wv02w-v1",
        "title": "Default Title",
        "price": 278.1,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wall-display-x2i",
    "title": "Shelly Wall Display X2i List",
    "slug": "shelly-wall-display-x2i",
    "description": "The Shelly Wall Display X2i List by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: All Products Collection, discountable, SmartController, wall-display. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wall Display X2i List by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: All Products Collection, discountable, SmartController, wall-display. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 191.25,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display_Black_main_image.png?v=1763111865",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display_Silver_main_image.png?v=1763469048"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "All Products Collection",
      "discountable",
      "SmartController",
      "wall-display"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wall-display-x2i-v1",
        "title": "Black",
        "price": 191.25,
        "available": true
      },
      {
        "id": "shelly-wall-display-x2i-v2",
        "title": "Silver",
        "price": 191.25,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "blu-remote-control",
    "title": "Shelly BLU Remote Control ZB List",
    "slug": "blu-remote-control",
    "description": "The Shelly BLU Remote Control ZB List by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, SmartController. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Remote Control ZB List by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, SmartController. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 21.7,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_White_main_image_01.png?v=1760353694",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_Black_main_image_01.png?v=1760353694"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable",
      "SmartController"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blu-remote-control-v1",
        "title": "White",
        "price": 21.7,
        "available": true
      },
      {
        "id": "blu-remote-control-v2",
        "title": "Black",
        "price": 21.7,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wall-display-xl-black",
    "title": "Shelly Wall Display XL Black",
    "slug": "shelly-wall-display-xl-black",
    "description": "The Shelly Wall Display XL Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wall Display XL Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 277.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wall-Display-XL-main-image-01_3ad82466-72af-4455-b4a6-920e5e98611a.png?v=1757675153",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wall-Display-XL-Black-diagonal-left.jpg?v=1757675238",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wall-Display-XL-Black-side.jpg?v=1757675239",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Wall-Display_XL_Size_1000.webp?v=1775551524",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Wall-Display-XL_Control_panel_Black_lifestyle_02_1.jpg?v=1769414594"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wall-display-xl-black-v1",
        "title": "Black",
        "price": 277.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-button-add-on",
    "title": "Shelly Button Add-on White",
    "slug": "shelly-button-add-on",
    "description": "The Shelly Button Add-on White by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: Button, Corporate Benefits, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Button Add-on White by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: Button, Corporate Benefits, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 7.16,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_white_wiring_01_1.jpg?v=1765874279",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_white_side_view_top-view-01_1.jpg?v=1765874279",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_white_side_view_01.jpg?v=1765874279"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "Button",
      "Corporate Benefits",
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-button-add-on-v1",
        "title": "White",
        "price": 7.16,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-button-add-on-black-1",
    "title": "Shelly Button Add-on Black",
    "slug": "shelly-button-add-on-black-1",
    "description": "The Shelly Button Add-on Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: Button, Corporate Benefits, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Button Add-on Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: Button, Corporate Benefits, discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 7.16,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on-Black-open.jpg?v=1765873590",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_black_top-view-01.jpg?v=1765873590",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_black_side_view_04.jpg?v=1765873590",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Button-Add-on_accessory_black_side_view_03.jpg?v=1765873590"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "Button",
      "Corporate Benefits",
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-button-add-on-black-1-v1",
        "title": "Black",
        "price": 7.16,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-button-tough-1-zb-mocha",
    "title": "Shelly BLU Button Tough 1 ZB Mocha",
    "slug": "shelly-blu-button-tough-1-zb-mocha",
    "description": "The Shelly BLU Button Tough 1 ZB Mocha by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Button Tough 1 ZB Mocha by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 16.2,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonmochainhand-625x625.jpg?v=1726245132",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/mochaontable2-625x625.jpg?v=1726245133",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonmochabathroom-625x625.jpg?v=1726245132",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/allbuttonsontable-625x625_2.jpg?v=1726245133"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-button-tough-1-zb-mocha-v1",
        "title": "Mocha",
        "price": 16.2,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-button-tough-1-zb-black",
    "title": "Shelly BLU Button Tough 1 ZB Black",
    "slug": "shelly-blu-button-tough-1-zb-black",
    "description": "The Shelly BLU Button Tough 1 ZB Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Button Tough 1 ZB Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 16.2,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonblackinhand-625x625_c6910064-5a72-479c-a3a9-a09d40e67175.webp?v=1726244996",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonblackontable-625x625_5139c068-a250-4844-acb1-e82eb3b1c565.jpg?v=1726244996",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonblackbathroom-625x625_1e9bf02b-cc95-4b67-bc02-e247050c0cd6.jpg?v=1726244997",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonblackontable2-625x625_6163f7c4-bb75-408d-b077-5ab0fb8257b5.jpg?v=1726244996"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-button-tough-1-zb-black-v1",
        "title": "Black",
        "price": 16.2,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-button-tough-1-zb-ivory",
    "title": "Shelly BLU Button Tough 1 ZB Ivory",
    "slug": "shelly-blu-button-tough-1-zb-ivory",
    "description": "The Shelly BLU Button Tough 1 ZB Ivory by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Button Tough 1 ZB Ivory by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 16.2,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonivoryinhand-625x625.webp?v=1726245056",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonivoryontable-625x625.webp?v=1726245056",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/buttonivorybathroom-625x625.webp?v=1726245055",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/ivoryontable2-625x625.webp?v=1726245056"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-button-tough-1-zb-ivory-v1",
        "title": "Ivory",
        "price": 16.2,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wall-display-x2i-silver",
    "title": "Shelly Wall Display X2i Silver",
    "slug": "shelly-wall-display-x2i-silver",
    "description": "The Shelly Wall Display X2i Silver by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wall Display X2i Silver by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 191.25,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display_Silver_diagonal.jpg?v=1763470443",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display_side.jpg?v=1763470443",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display_size.jpg?v=1763470443",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Wall_Display_x2i_Lifestyle_01_1.jpg?v=1763470869"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wall-display-x2i-silver-v1",
        "title": "Silver",
        "price": 191.25,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wall-display-x2i-black",
    "title": "Shelly Wall Display X2i Black",
    "slug": "shelly-wall-display-x2i-black",
    "description": "The Shelly Wall Display X2i Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wall Display X2i Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 191.25,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display_Black_diagonal.jpg?v=1763111865",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display_Black_side.jpg?v=1763453023",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/shelly-Wall-Display_Black_size.jpg?v=1763453023",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Wall_Display_x2i_Lifestyle_03.jpg?v=1763122059"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wall-display-x2i-black-v1",
        "title": "Black",
        "price": 191.25,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-remote-control-zb-white",
    "title": "Shelly BLU Remote Control ZB White",
    "slug": "shelly-blu-remote-control-zb-white",
    "description": "The Shelly BLU Remote Control ZB White by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Remote Control ZB White by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 21.7,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_White_side_view_01.jpg?v=1760340349",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_White_side_view_02.jpg?v=1760340349",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_White_lifestyle_01.jpg?v=1760340349",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_White_lifestyle_02.jpg?v=1760340349"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-remote-control-zb-white-v1",
        "title": "White",
        "price": 21.7,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-blu-remote-control-zb-black",
    "title": "Shelly BLU Remote Control ZB Black",
    "slug": "shelly-blu-remote-control-zb-black",
    "description": "The Shelly BLU Remote Control ZB Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly BLU Remote Control ZB Black by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 21.7,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_Black_side_view_02.jpg?v=1758183425",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_Black_side_view_01.jpg?v=1758183425",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_Black_top_view_01.jpg?v=1758183425",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-BLU-Remote-Control-ZB_BLU_Black_lifestyle_02.jpg?v=1758183386"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-blu-remote-control-zb-black-v1",
        "title": "Black",
        "price": 21.7,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "shelly-wall-display-xl-list",
    "title": "Shelly Wall Display XL list",
    "slug": "shelly-wall-display-xl-list",
    "description": "The Shelly Wall Display XL list by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Shelly Wall Display XL list by Shelly is a hubs product designed for your smart home. Centralize control of your smart home devices from a single interface. Features: discountable, Product Feed AU, Product Feed DE, Product Feed FR, Product Feed ROW. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 277.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wall-Display-XL-main-image-01_1_b5a327cf-3b8d-4fd2-8991-01cc569bcdca.png?v=1756976437",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Shelly-Wall-Display-XL-main-image-01.png?v=1756976408",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/Wall-Display_XL_Size_1000.jpg?v=1767862229"
    ],
    "category": "Hubs",
    "categorySlug": "hubs",
    "tags": [
      "discountable",
      "Product Feed AU",
      "Product Feed DE",
      "Product Feed FR",
      "Product Feed ROW",
      "Product Feed UK",
      "SmartController",
      "wall-display"
    ],
    "brand": "Shelly",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shelly-wall-display-xl-list-v1",
        "title": "Gray",
        "price": 277.5,
        "available": true
      },
      {
        "id": "shelly-wall-display-xl-list-v2",
        "title": "Black",
        "price": 277.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "solarflow-800-series",
    "title": "Zendure SolarFlow 800 Series",
    "slug": "solarflow-800-series",
    "description": "The Zendure SolarFlow 800 Series by Zendure is a chargers product designed for your smart home. Keep your devices powered with reliable charging and power management. Features: zendure. Free shipping on orders over $50. 7-day eligible returns.",
    "longDescription": "The Zendure SolarFlow 800 Series by Zendure is a chargers product designed for your smart home. Keep your devices powered with reliable charging and power management. Features: zendure. Free shipping on orders over $50. 7-day eligible returns.",
    "price": 475,
    "images": [
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/800_d301a071-b70e-4c8c-acb5-8ef7ddef4c57.webp?v=1753707539",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/6_f8da72f8-3a10-4361-8a0e-414f404d774b.png?v=1753856917",
      "https://cdn.shopify.com/s/files/1/0871/9967/8813/files/3_ce1a2085-8ca5-4887-892e-9193dde7530a.png?v=1753856914"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "zendure"
    ],
    "brand": "Zendure",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "solarflow-800-series-v1",
        "title": "Default Title",
        "price": 475,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-40a-charging-cable",
    "title": "Jackery 40A Charging Cable",
    "slug": "jackery-40a-charging-cable",
    "description": "This accessory is only suitable for the HomePower 3600 Pro Max.",
    "longDescription": "This accessory is only suitable for the HomePower 3600 Pro Max.",
    "price": 100,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-40a-charging-cable-7866985.png?v=1783018387"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "Fremont Accessories"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-40a-charging-cable-v1",
        "title": "Default Title",
        "price": 100,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-parallel-communication-cable",
    "title": "Jackery Parallel Communication Cable",
    "slug": "jackery-parallel-communication-cable",
    "description": "This accessory is only suitable for the HomePower 3600 Pro Max.",
    "longDescription": "This accessory is only suitable for the HomePower 3600 Pro Max.",
    "price": 19,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-parallel-communication-cable-2931285.png?v=1783018387"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "Fremont Accessories"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-parallel-communication-cable-v1",
        "title": "Default Title",
        "price": 19,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "battery-pack-3600-plus",
    "title": "Battery Pack 3600 Plus",
    "slug": "battery-pack-3600-plus",
    "description": "Expandable to 10 Packs: Each Home Power 3600 Plus(Or HomePower 3600 Pro Max) Power Station supports 5 packs, totaling 21.5kWh. Up to 2 Home Power 3600 Plus(Or HomePower 3600 Pro Max) units can be paralleled, supporting a total of 10 b",
    "longDescription": "Expandable to 10 Packs: Each Home Power 3600 Plus(Or HomePower 3600 Pro Max) Power Station supports 5 packs, totaling 21.5kWh. Up to 2 Home Power 3600 Plus(Or HomePower 3600 Pro Max) units can be paralleled, supporting a total of 10 battery packs for a combined capacity of 43kWh. \n3584Wh capacity, expandable up to 21.4kWh with 5 additional packs using the HomePower 3600 Plus.\nOver 6000 cycles with ≥70% capacity retention, delivering 10+ years of reliable home backup, backed by a 5-year warranty.\nThe smallest and lightest in its class, powered by CTB technology.\nOperates reliably in extreme cold, down to -20°C.\nDual-handle design ensures effortless, convenient transport.\nNote: The Battery Pack 3600 is compatible with the Jackery HomePower 3600 Plus and Jackery HomePower 3600 Pro Max.",
    "price": 1299,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-battery-pack-3600-8233483.png?v=1757326031",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-battery-pack-3600-1399966.png?v=1757326030",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-battery-pack-3600-8235337.png?v=1757326031",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-battery-pack-3600-3770127.png?v=1757326031",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-battery-pack-3600-9646737.png?v=1757326031"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "Accessories of Portable Power Station",
      "price-change-job-active"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "battery-pack-3600-plus-v1",
        "title": "Default Title",
        "price": 1299,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "solar-generator-homepower-1000-v2",
    "title": "Solar Generator HomePower 1000 v2",
    "slug": "solar-generator-homepower-1000-v2",
    "description": "\n\n1. Backup That Outlasts Any UPSWith 1024Wh capacity, 1500W output and sub-10ms switchover, enjoy professional-grade backup that keep your PC running 100x longer than a traditional UPS.\n2. Advanced Protection for High-Sensitivity Equ",
    "longDescription": "\n\n1. Backup That Outlasts Any UPSWith 1024Wh capacity, 1500W output and sub-10ms switchover, enjoy professional-grade backup that keep your PC running 100x longer than a traditional UPS.\n2. Advanced Protection for High-Sensitivity EquipmentBuilt-in lightning protection and 3kV surge resistance act as a fortress for your PC and fridge, ensuring both the power station and your devices remain unharmed during lightning strikes or sudden restarts.\n3. Never Lose Power to What Matters Most\nJackery Priority Routing™ lets you decide what stays powered. When the battery reaches your preset level, it automatically shuts down less critical devices and keeps essentials like your refrigerator, router, lights, and other household appliances running for as long as possible.\n4. A Decade and a Half of Reliable EnergySmall size, massive endurance. Supports 6,000+ cycles for over 16+ years of daily use.\n5. Fully Charged in Just 50 MinutesPower up in less time than it takes to watch half a movie. Whether it's for the office, emergencies, or a last-minute road trip, say goodbye to waiting.\n6. Quiet Power, Zero DistractionsOperating at under 30dB, the 1000 v2 respects your space. Perfect for focused work or a peaceful night's sleep.",
    "price": 939,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-1000-v2-5794485.png?v=1781774649",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-1000-v2-8314826.png?v=1781774649"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "solar-generator-homepower-1000-v2-v1",
        "title": "Black / HomePower 1000 v2 +SolarSaga 200W",
        "price": 939,
        "available": true
      },
      {
        "id": "solar-generator-homepower-1000-v2-v2",
        "title": "White / HomePower 1000 v2 +SolarSaga 200W",
        "price": 969,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "solar-generator-homepower-2000-plus-v2",
    "title": "Solar Generator HomePower 2000 Plus v2",
    "slug": "solar-generator-homepower-2000-plus-v2",
    "description": "Your Accessible Home Backup GeneratorWith 2400W output  and a 2048Wh capacity that can be expanded to 12kWh, you can feel confident you'll have the power you need to weather blackouts with ease.\nNever Lose Power to What Matters MostSm",
    "longDescription": "Your Accessible Home Backup GeneratorWith 2400W output  and a 2048Wh capacity that can be expanded to 12kWh, you can feel confident you'll have the power you need to weather blackouts with ease.\nNever Lose Power to What Matters MostSmart Energy Management and all-new Jackery Priority Routing™ seamlessly keep essential circuits running during shortages base on your priority.\nBuilt to Last 16 YearsWith 6000+ LFP batterey cycles, enjoy peace of mind for many, many years to come.\nLighter, Smarter, StrongerThe lightest expandable 2kWh system on the market, with a 34% weight reduction from the previous generation, makes powerful energy more portable than ever before.\nThe Ultimate Partner for Apple GearFeaturing 140W USB-C and AVS protocol support. Fast-charge your iPhone, MacBook, and iPad with the future-proof energy they deserve.\nWhisper-Quiet OperationAt a mere 30dB, it’s quieter than a library. Enjoy uninterrupted peace in your workspace or bedroom.",
    "price": 1659,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-2000-plus-v2-4016651.png?v=1781774653",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-2000-plus-v2-5314223.webp?v=1781774653",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-2000-plus-v2-1524918.png?v=1781774654",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-2000-plus-v2-5157209.png?v=1781774655",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-2000-plus-v2-7934378.png?v=1781774655"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "solar-generator-homepower-2000-plus-v2-v1",
        "title": "HomePower 2000 Plus v2 + 200W × 2",
        "price": 1659,
        "available": true
      },
      {
        "id": "solar-generator-homepower-2000-plus-v2-v2",
        "title": "HomePower 2000 Plus v2 + 500W",
        "price": 1719,
        "available": true
      },
      {
        "id": "solar-generator-homepower-2000-plus-v2-v3",
        "title": "Battery Pack 2000 Plus v2",
        "price": 899,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "solar-generator-homepower-3600-pro-max",
    "title": "Solar Generator HomePower 3600 Pro Max",
    "slug": "solar-generator-homepower-3600-pro-max",
    "description": "Next-Gen Home Backup for $3,000 LessTurn your 3600 Pro Max into a home energy hub using a manual transfer switch. Enjoy the comfort of 4kW–8kW at 240V or 2kW–4kW at 120V auto backup power, at a fraction of the cost.- Save up to $3,000 vs. standard Automatic Transfer Switch setups.- Faster, simpler i",
    "longDescription": "Next-Gen Home Backup for $3,000 LessTurn your 3600 Pro Max into a home energy hub using a manual transfer switch. Enjoy the comfort of 4kW–8kW at 240V or 2kW–4kW at 120V auto backup power, at a fraction of the cost.- Save up to $3,000 vs. standard Automatic Transfer Switch setups.- Faster, simpler installation in half the time.\nExperience True SeamlessnessThanks to a sub-10ms UPS switch that operates faster than a blink, your computers and appliances keep running without a hitch, saving you from manual restarts forever.\nTrue 240V Performance from a Single UnitGet 4000W of 240V or 2000W of 120V power from one unit. Expandable up to 21.5 kWh for a single unit, and up to 43 kWh in parallel, able to run both 240V and 120V appliances in your home simultaneously.\nSafe Inside & Out: Home Storage You Can TrustExperience the gold standard in safety with EV-grade LFP cells designed to last 16+ years (6,000 cycles). With UL 9540 certification, 5VA-grade fireproofing, and a dedicated EPO emergency stop, the unparamounted attention to detail allows you to power your home with total confidence.\nStay Quiet, Stay PoweredOperating at under 30dB to stay as quiet as a library, the 3600 Pro Max keeps things peaceful for you and the neighborhood. With 8 ways to recharge, including gas generator compatibility, you’ll always have a backup for your backup.\nSlash Your Utility Bills by $4,238/YearTake control with Time-of-Use Mode. Our system automatically charges when rates are lowest and powers your",
    "price": 2249,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-3600-pro-max-1952910.webp?v=1783600508",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-3600-pro-max-5989592.webp?v=1781774651",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-3600-pro-max-9403752.webp?v=1781774651",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-3600-pro-max-7920233.webp?v=1781774651",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-homepower-3600-pro-max-4768592.webp?v=1781774652"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "solar-generator-homepower-3600-pro-max-v1",
        "title": "HomePower 3600 Pro Max + MTS + 40A Charging Cable",
        "price": 2249,
        "available": true
      },
      {
        "id": "solar-generator-homepower-3600-pro-max-v2",
        "title": "HomePower 3600 Pro Max + Extra Battery + 500W + MTS + 40A Charging Cable",
        "price": 3849,
        "available": true
      },
      {
        "id": "solar-generator-homepower-3600-pro-max-v3",
        "title": "HomePower 3600 Pro Max + 500W",
        "price": 2399,
        "available": true
      },
      {
        "id": "solar-generator-homepower-3600-pro-max-v4",
        "title": "HomePower 3600 Pro Max + 500W + MTS + 40A Charging Cable",
        "price": 2949,
        "available": true
      },
      {
        "id": "solar-generator-homepower-3600-pro-max-v5",
        "title": "HomePower 3600 Pro Max + Extra Battery",
        "price": 2699,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-solar-generator-homepower-1000-v2",
    "title": "Jackery Solar Generator HomePower 1000 v2",
    "slug": "jackery-solar-generator-homepower-1000-v2",
    "description": "\n1. Backup That Outlasts Any UPSWith 1024Wh capacity, 1500W output and sub-10ms switchover, enjoy professional-grade backup that keep your PC running 100x longer than a traditional UPS.\n2. Advanced Protection for High-Sensitivity Equi",
    "longDescription": "\n1. Backup That Outlasts Any UPSWith 1024Wh capacity, 1500W output and sub-10ms switchover, enjoy professional-grade backup that keep your PC running 100x longer than a traditional UPS.\n2. Advanced Protection for High-Sensitivity EquipmentBuilt-in lightning protection and 3kV surge resistance act as a fortress for your PC and fridge, ensuring both the power station and your devices remain unharmed during lightning strikes or sudden restarts.\n3. Never Lose Power to What Matters Most\nJackery Priority Routing™ lets you decide what stays powered. When the battery reaches your preset level, it automatically shuts down less critical devices and keeps essentials like your refrigerator, router, lights, and other household appliances running for as long as possible.\n4. A Decade and a Half of Reliable EnergySmall size, massive endurance. Supports 6,000+ cycles for over 16+ years of daily use.\n5. Fully Charged in Just 50 MinutesPower up in less time than it takes to watch half a movie. Whether it's for the office, emergencies, or a last-minute road trip, say goodbye to waiting.\n6. Quiet Power, Zero DistractionsOperating at under 30dB, the 1000 v2 respects your space. Perfect for focused work or a peaceful night's sleep.",
    "price": 939,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-homepower-1000-v2-4308850.webp?v=1784014089",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-homepower-1000-v2-5453360.webp?v=1784014088",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-homepower-1000-v2-1226600.webp?v=1784262971"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "__label_text: NEW"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-solar-generator-homepower-1000-v2-v1",
        "title": "Black / HomePower 1000 v2 +SolarSaga 200W",
        "price": 939,
        "available": true
      },
      {
        "id": "jackery-solar-generator-homepower-1000-v2-v2",
        "title": "White / HomePower 1000 v2 +SolarSaga 200W",
        "price": 969,
        "available": true
      },
      {
        "id": "jackery-solar-generator-homepower-1000-v2-v3",
        "title": "Black / HomePower 1000v2 + SolarSaga 100W Air x 2",
        "price": 949,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-dc-extension-cable-plus",
    "title": "Jackery 10m DC Extension Cable Plus",
    "slug": "jackery-dc-extension-cable-plus",
    "description": "SMARTER SOLAR SETUP, INSIDE AND OUT\nThe upgraded 10-meter (32.8 ft) DC extension cable helps you overcome long-distance charging challenges. Suitable for home backup, balconies, yards, RV trips, and various outdoor scenarios.\nENHANCED COMPATIBILITY\nFeaturing DC8020 to 8020 connectors, the DC Extensi",
    "longDescription": "SMARTER SOLAR SETUP, INSIDE AND OUT\nThe upgraded 10-meter (32.8 ft) DC extension cable helps you overcome long-distance charging challenges. Suitable for home backup, balconies, yards, RV trips, and various outdoor scenarios.\nENHANCED COMPATIBILITY\nFeaturing DC8020 to 8020 connectors, the DC Extension Cable Plus works with most Jackery solar panels.\nBUILT TO LAST, ENGINEERED FOR RELIABILITY\nMade with UL2464 PVC insulation and a tough grey sheath, it withstands daily wear and is built for long-term use.\nSTABLE, EFFICIENT POWER\nThe internal 14AWG copper core offers low resistance, delivering stable current across the full 10-meter (32.8 ft) length while reducing heat and power loss.",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-extension-cable-plus-7267024.png?v=1768046170",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-extension-cable-plus-8788624.png?v=1768046171",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-extension-cable-plus-2151863.png?v=1768046171",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-extension-cable-plus-1474429.png?v=1768046171",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-extension-cable-plus-9326944.png?v=1768046171"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "Accessories of Portable Power Station"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-dc-extension-cable-plus-v1",
        "title": "Default Title",
        "price": 59,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-solar-generator-1500-ultra",
    "title": "Jackery Solar Generator  1500 Ultra",
    "slug": "jackery-solar-generator-1500-ultra",
    "description": "Anywhere, Any Condition\nThe Explorer 1500 Ultra is IP65-rated dustproof and waterproof, level 9 seismic shockproof, and one-meter drop-resistant, ensuring durability and reliability in the harshest conditions.Its industry-leading Tita",
    "longDescription": "Anywhere, Any Condition\nThe Explorer 1500 Ultra is IP65-rated dustproof and waterproof, level 9 seismic shockproof, and one-meter drop-resistant, ensuring durability and reliability in the harshest conditions.Its industry-leading Titanium-Alloy cooling structure and a patented bottom-drainage design. Whether it's a dusty construction site or a heavy downpour, the IP65-rated enclosure ensures your power stays protected and operational.\nExtreme Performance\nBoasting a 1536Wh LiFePO₄ battery, this station delivers up to 3600W peak output for 5 seconds,10 times longer than the industry standard. It also handles a 2000W peak for up to 15 minutes. With a consistent 1800W AC output, it ensures seamless operation of DIY tools, heavy-duty pumps, and 98% of household appliances.\n10-Year Lifespan\nPowered by high-stability LiFePO₄ battery cells, this station is rated for over 4,000 charge cycles to 70% capacity, providing over a decade of reliable use. Includes a worry-free 5-year warranty (3-year standard + 2-year extension) to back your investment.\nUltra-Fast Mulit-Way Charging\nGet back to full power faster than ever. Features exclusive ChargeShield 2.0 technology for a full AC charge in just 1.5 hours, high-efficiency solar charging in 2.5 hours (800W Max), or convenient vehicle alternator charging in ~3 hours.\nHigh Quality with Craftsmanship\nAward-winning design excellence with a motorsport-inspired, sculpted form and m",
    "price": 1499,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-ultra-5442572.png?v=1767548891",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-ultra-1649127.png?v=1767548891",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-ultra-7559365.jpg?v=1767548892",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-ultra-9344427.jpg?v=1767548892",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-ultra-7083166.jpg?v=1767548892"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-solar-generator-1500-ultra-v1",
        "title": "Explorer 1500 Ultra + SolarSaga 200W x 2",
        "price": 1499,
        "available": true
      },
      {
        "id": "jackery-solar-generator-1500-ultra-v2",
        "title": "Explorer 1500 Ultra + SolarSaga 100 Prime  x 2",
        "price": 1319,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-explorer-300d-portable-power-station",
    "title": "Jackery Explorer  300D Portable Power Station",
    "slug": "jackery-explorer-300d-portable-power-station",
    "description": "Handle & Charging Cable\nA built-in 2-in-1 USB-C strap delivers 140W fast charging—power up with no extra cords.\n288Wh All-Day Power + Starlink Support\nUp to 11 iPhone charges and ~10 hours of Starlink Mini connectivity.\nUltra-Light, Ultra-Compact\nJust 5.5 lbs — 64% smaller than typical 300Wh power s",
    "longDescription": "Handle & Charging Cable\nA built-in 2-in-1 USB-C strap delivers 140W fast charging—power up with no extra cords.\n288Wh All-Day Power + Starlink Support\nUp to 11 iPhone charges and ~10 hours of Starlink Mini connectivity.\nUltra-Light, Ultra-Compact\nJust 5.5 lbs — 64% smaller than typical 300Wh power stations, easy to pack in a backpack.\n10-Year LiFePO₄ Lifespan\n4,000+ cycles with 70% capacity retention — built for long-term daily reliability.\nPower Up to 5 Devices\nMultiple USB-C, USB-A, and DC ports for everyday essentials.",
    "price": 179,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-explorer-300d-portable-power-station-6439637.png?v=1765393691",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-300d-8944437.png?v=1781690956",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-explorer-300d-portable-power-station-4621209.png?v=1765393691",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-explorer-300d-portable-power-station-5723963.png?v=1765393691",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-explorer-300d-portable-power-station-4059455.png?v=1765393691"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-explorer-300d-portable-power-station-v1",
        "title": "Explorer 300D Portable Power Station",
        "price": 179,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-solar-generator-1500-v2",
    "title": "Jackery Solar Generator 1500 v2",
    "slug": "jackery-solar-generator-1500-v2",
    "description": "\n\nHigh Power OutputDelivers 1536Wh capacity with 2000W AC output and 4000W surge for high-demand devices.\n\n\nUltra Cost-EffectiveEnjoy 9% lower cost per Wh than other 1.5kWh portable power stations.\n\n7 Ports for Multiple DevicesDual US",
    "longDescription": "\n\nHigh Power OutputDelivers 1536Wh capacity with 2000W AC output and 4000W surge for high-demand devices.\n\n\nUltra Cost-EffectiveEnjoy 9% lower cost per Wh than other 1.5kWh portable power stations.\n\n7 Ports for Multiple DevicesDual USB-C fast-charge and 3 AC outlets power phones, laptops, e-bikes, and car fridges — indoors or outdoors.\n\nFast Charging ModeRecharges from 0% to 100% in just 64 minutes for instant readiness.\n\nSpace-Saving & LightweightThe world’s smallest and lightest 1.5kWh LiFePO4 power station - only 31.97 lbs ≈ 1 bucket of water.\n\n\nBuilt to Last6,000+ Life Cycles, 10 years lifespan. \n\n\nMulti-Layer Safety ProtectionEquipped with over 10 safety protocols to protect both you and your devices.",
    "price": 999,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-v2-8566495.png?v=1763652596",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-v2-6923604.png?v=1773394891",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-v2-8924086.png?v=1763652597",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-v2-3641690.png?v=1763652597",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-generator-1500-v2-1811574.png?v=1763652597"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-solar-generator-1500-v2-v1",
        "title": "Explorer 1500 v2 + SolarSaga 100W Air x 2",
        "price": 999,
        "available": true
      },
      {
        "id": "jackery-solar-generator-1500-v2-v2",
        "title": "Explorer 1500 v2",
        "price": 699,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-solarsaga-40-air",
    "title": "Jackery SolarSaga 40 Air",
    "slug": "jackery-solarsaga-40-air",
    "description": "Cables included. Just plug in and charge.\n\nUltra-Light 0.9 kg Design | Easy to Carry Anywhere\n\n23% Bifacial Efficiency | More Power in Limited Sunlight\n\nIP68 Waterproof & IEC-Certified | Reliable in Extreme Weather\n\nFour-Corner Mounting System | Hang, Strap, or Attach Anywhere\n\nDual USB Direct Charg",
    "longDescription": "Cables included. Just plug in and charge.\n\nUltra-Light 0.9 kg Design | Easy to Carry Anywhere\n\n23% Bifacial Efficiency | More Power in Limited Sunlight\n\nIP68 Waterproof & IEC-Certified | Reliable in Extreme Weather\n\nFour-Corner Mounting System | Hang, Strap, or Attach Anywhere\n\nDual USB Direct Charging | Phone & Gear Power Anytime",
    "price": 109,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solarsaga-40-air-3145974.png?v=1763486774",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solarsaga-40-air-4629731.png?v=1763486774",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solarsaga-40-air-4381901.png?v=1763486775"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "__label_text: NEW"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-solarsaga-40-air-v1",
        "title": "Default Title",
        "price": 109,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "add-onjackery-102w-gan-3-port-fast-charger",
    "title": "[Add-on]Jackery 102W GaN 3-Port Fast Charger",
    "slug": "add-onjackery-102w-gan-3-port-fast-charger",
    "description": "GaN Technology: Features dual USB-C ports with up to 100W fast charging, allowing easy blind plug-in for seamless use at home or on business trips.\nCompact Size, High Power: 37% smaller than traditional 96W chargers, offering a powerful yet portable solution perfect for travel.\nEco-Friendly Design:",
    "longDescription": "GaN Technology: Features dual USB-C ports with up to 100W fast charging, allowing easy blind plug-in for seamless use at home or on business trips.\nCompact Size, High Power: 37% smaller than traditional 96W chargers, offering a powerful yet portable solution perfect for travel.\nEco-Friendly Design: Crafted from sustainable, recycled PCR material, reducing waste and environmental impact.\nBroad Compatibility: Supports multiple charging protocols (PD3.0, PPS, QC3.0, QC4.0, FCP, SCP, AFC, Apple 2.4A, Samsung 2.0A, DCP-1.5A), making it versatile for various devices.",
    "price": 99.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/add-onjackery-102w-gan-3-port-fast-charger-6377742.png?v=1754016790",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/add-onjackery-102w-gan-3-port-fast-charger-9087595.png?v=1754016790",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/add-onjackery-102w-gan-3-port-fast-charger-5826728.png?v=1754016791",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/add-onjackery-102w-gan-3-port-fast-charger-3259385.png?v=1754016791",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/add-onjackery-102w-gan-3-port-fast-charger-9124027.png?v=1754016791"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "add-onjackery-102w-gan-3-port-fast-charger-v1",
        "title": "Default Title",
        "price": 99.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-solar-panel-connector",
    "title": "Jackery Solar Panel Connector",
    "slug": "jackery-solar-panel-connector",
    "description": "Jackery Solar Panel Connector (E1500B): Allows you to connect two Solar panels to one DC port of Explorer 1500 \nJackery Solar Panel Connector (E1000/E880): Allows you to connect two Solar panels to one DC port of Explorer 1000 and Explorer 880\nBUILT TO LAST: Filmed with PVC material, the cable with",
    "longDescription": "Jackery Solar Panel Connector (E1500B): Allows you to connect two Solar panels to one DC port of Explorer 1500 \nJackery Solar Panel Connector (E1000/E880): Allows you to connect two Solar panels to one DC port of Explorer 1000 and Explorer 880\nBUILT TO LAST: Filmed with PVC material, the cable with a 0.28 inches diameter is flame-retardant and durable that can be used for off-grid adventures\nSAFE & RELIABLE: Please avoid usage during rainy days/wet environments",
    "price": 20,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-panel-connector-9792982.png?v=1754016789",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-panel-connector-5263044.png?v=1754016789"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "Fremont Accessories"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-solar-panel-connector-v1",
        "title": "Jackery Solar Panel Connector (E1500B)",
        "price": 20,
        "available": false
      },
      {
        "id": "jackery-solar-panel-connector-v2",
        "title": "Jackery Solar Panel Connector (E1000/E880)",
        "price": 35,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-solar-panel-dc-charging-cable",
    "title": "Jackery Solar Panel DC Charging Cable",
    "slug": "jackery-solar-panel-dc-charging-cable",
    "description": "Jackery Solar Panel DC Charging Cable (Saga 200A):  Replacement solar panel cable for SolarSaga 200W solar panels, models JS-200A & JS200-B.\n\nJackery Solar Panel DC Charging Cable (Saga 200C): Replacement solar panel cable for SolarSaga 200W solar panels, models JS-200C\n\nJackery Solar Panel DC Charg",
    "longDescription": "Jackery Solar Panel DC Charging Cable (Saga 200A):  Replacement solar panel cable for SolarSaga 200W solar panels, models JS-200A & JS200-B.\n\nJackery Solar Panel DC Charging Cable (Saga 200C): Replacement solar panel cable for SolarSaga 200W solar panels, models JS-200C\n\nJackery Solar Panel DC Charging Cable (Saga 200D): Replacement solar panel cable for SolarSaga 200W solar panels, models JS-200D\n\nJackery Solar Panel DC Extension Cable (Saga 80): Replacement solar panel extension cable for SolarSaga 80W solar panels\nJackery Solar Panel DC Changing Cable (Saga 40 Mini/Saga 100 Mini): Replacement solar panel cable for SolarSaga 40W mini & 100W mini solar panels, DC8020 connector.",
    "price": 29,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-panel-dc-charging-cable-9365795.png?v=1754016791",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-panel-dc-charging-cable-9893115.png?v=1754016792",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-panel-dc-charging-cable-8317734.png?v=1754016792",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-panel-dc-charging-cable-8524615.png?v=1754016792",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solar-panel-dc-charging-cable-2556899.png?v=1754016793"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "Fremont Accessories"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-solar-panel-dc-charging-cable-v1",
        "title": "Jackery Solar Panel DC Charging Cable (Saga 200A)",
        "price": 29,
        "available": false
      },
      {
        "id": "jackery-solar-panel-dc-charging-cable-v2",
        "title": "Jackery Solar Panel DC Charging Cable (Saga 200C)",
        "price": 29,
        "available": true
      },
      {
        "id": "jackery-solar-panel-dc-charging-cable-v3",
        "title": "Jackery Solar Panel DC Charging Cable (Saga 200D)",
        "price": 29,
        "available": false
      },
      {
        "id": "jackery-solar-panel-dc-charging-cable-v4",
        "title": "Jackery Solar Panel DC Extension Cable (Saga 80)",
        "price": 20,
        "available": false
      },
      {
        "id": "jackery-solar-panel-dc-charging-cable-v5",
        "title": "Jackery Solar Panel DC Changing Cable (Saga 40 Mini/Saga 100 Mini)",
        "price": 29,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-solarsaga-100-air",
    "title": "Jackery SolarSaga 100 Air",
    "slug": "jackery-solarsaga-100-air",
    "description": "Cables included. Just plug in and charge.\n\nUltra-Light 3.2 kg Build | 27% lighter than average 100 W panels — easy to carry anywhere for camping or road trips.\n\n23% Bifacial Efficiency | Dual-sided PERC cells capture sunlight from both sides, generating up to 803 kWh in 5 years.\n\nIP68 Waterproof & D",
    "longDescription": "Cables included. Just plug in and charge.\n\nUltra-Light 3.2 kg Build | 27% lighter than average 100 W panels — easy to carry anywhere for camping or road trips.\n\n23% Bifacial Efficiency | Dual-sided PERC cells capture sunlight from both sides, generating up to 803 kWh in 5 years.\n\nIP68 Waterproof & Dustproof | Proven in 18 international tests and 4,000 fold cycles for long-term outdoor use.\n\nQuick Setup in 60 Seconds | Integrated aluminum stand with 10 mm stake holes ensures stable support in high winds.\n\nMulti-Device Charging | 100 W output + dual USB ports charge up to 3 devices simultaneously on the go.\nNot compatible with Explorer 300 v2, Explorer 300, 300D, or 240D for recharging.",
    "price": 249,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solarsaga-100-air-8365810.png?v=1761660877",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/add-on-jackery-solarsaga-100-air-7802370.png?v=1762158009",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-solarsaga-100-air-2548570.png?v=1762135715"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "__label_text: NEW"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-solarsaga-100-air-v1",
        "title": "Default Title",
        "price": 249,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "solar-generator-2000-v2-100-mini-refurbished",
    "title": "Jackery Solar Generator 2000 v2（Refurbished）",
    "slug": "solar-generator-2000-v2-100-mini-refurbished",
    "description": "2042Wh capacity and 2200W output, powering over 1 day of emergency needs.\nThe smallest, lightest home backup power: 40% smaller, 34% lighter at just 17.9kg.\n1.7-hour Emergency Super Charge.\nJackery’s exclusive CTB technology maximizes both space efficiency and safety through its compact honeycomb de",
    "longDescription": "2042Wh capacity and 2200W output, powering over 1 day of emergency needs.\nThe smallest, lightest home backup power: 40% smaller, 34% lighter at just 17.9kg.\n1.7-hour Emergency Super Charge.\nJackery’s exclusive CTB technology maximizes both space efficiency and safety through its compact honeycomb design.\nQuiet, eco-friendly energy with next-gen LiFePO4 battery lasting over 10 years.\nChargeShield 2.0 for advanced protection and efficient charging.\nUPS ≤20ms for seamless power backup for computers, network devices, refrigerators, lighting, microwaves, and more.\nSmart App Control for easy management and monitoring.",
    "price": 2099,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-2000-v2100-mini-6488572.png?v=1754016778",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-2000-v2-series-1.png?v=1781688333",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-2000-v2-series-8021546.png?v=1763358186",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-2000-v2-series-6337002.png?v=1763358186",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/solar-generator-2000-v2-series-2225018.png?v=1763358186"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "__label_text: 55% OFF",
      "refurbished"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "solar-generator-2000-v2-100-mini-refurbished-v1",
        "title": "Explorer 2000 v2 + SolarSaga 100 Mini x 2",
        "price": 2099,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "explorer-1000-portable-power-station-refurbished",
    "title": "Jackery Explorer 1000 Portable Power Station (Refurbished)",
    "slug": "explorer-1000-portable-power-station-refurbished",
    "description": "Larger Capacity and Higher Wattages: It features a 1002Wh(46.4Ah) lithium battery capacity, 1000W continuous and 2000W surge power.\nMultiple Output Ports: Two USB-C, two USB, one DC car port & three pure sine wave AC outlets. Go off-grid and power your cameras, computers, communication devices, CPAP",
    "longDescription": "Larger Capacity and Higher Wattages: It features a 1002Wh(46.4Ah) lithium battery capacity, 1000W continuous and 2000W surge power.\nMultiple Output Ports: Two USB-C, two USB, one DC car port & three pure sine wave AC outlets. Go off-grid and power your cameras, computers, communication devices, CPAP, and electric grill.\n\nGreen Outdoor Power Solution: Efficient solar charging with a built-in MPPT charge controller.  \n\nPortable and Compact: It weighs only 22lbs and has a solid handle for easy carrying.\nSafe and Easy To Use: Features an LCD screen with charge/discharge data and battery life status for safety and ease of use.\nEvery Refurbished product completes a rigorous refurbishment process that includes full functional testing and is backed by a 6-month warranty.",
    "price": 799,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/products/jackery-explorer-1000-portable-power-station-refurbished-8214977.jpg?v=1754016925",
      "https://cdn.shopify.com/s/files/1/0970/9262/products/jackery-explorer-1000-portable-power-station-refurbished-3261719.jpg?v=1754016925",
      "https://cdn.shopify.com/s/files/1/0970/9262/products/jackery-explorer-1000-portable-power-station-refurbished-2350072.jpg?v=1754016926",
      "https://cdn.shopify.com/s/files/1/0970/9262/products/jackery-explorer-1000-portable-power-station-refurbished-6301253.jpg?v=1754016925",
      "https://cdn.shopify.com/s/files/1/0970/9262/products/jackery-explorer-1000-portable-power-station-refurbished-2063892.jpg?v=1754016926"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "__label_text: 55% OFF"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "explorer-1000-portable-power-station-refurbished-v1",
        "title": "Default Title",
        "price": 799,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  },
  {
    "id": "jackery-dc-dc-alternator-charger",
    "title": "Jackery DC-DC Alternator Charger",
    "slug": "jackery-dc-dc-alternator-charger",
    "description": "Golden 600W Car Power | Balanced for fast charging and safe for your vehicle battery and alternator.\n\nCharge While You Drive | Turn every mile into stored energy — arrive fully powered.\n\n6× Faster Than Cigarette Lighter Ports | 2h of driving delivers 1kWh, perfect for road trips.\n\nIP40 Dustproof & –",
    "longDescription": "Golden 600W Car Power | Balanced for fast charging and safe for your vehicle battery and alternator.\n\nCharge While You Drive | Turn every mile into stored energy — arrive fully powered.\n\n6× Faster Than Cigarette Lighter Ports | 2h of driving delivers 1kWh, perfect for road trips.\n\nIP40 Dustproof & –4~140°F Ready | Stable performance in tough environments.\n\nSmart Auto Start & Stop | ACC signal + voltage detection protect your starter battery.\n\nWide Compatibility | Supports 12V/24V vehicles and works with Jackery DC8020 models.\nTo ensure safety and neat wiring, it is recommended to have the installation performed by a professional modification shop. Non-professionals should not attempt to install it themselves.",
    "price": 259,
    "images": [
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-dc-alternator-charger-9893119.png?v=1760417604",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-dc-alternator-charger-5890552.png?v=1760417604",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-dc-alternator-charger-1356867.jpg?v=1761246706",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-dc-alternator-charger-8073546.png?v=1761213247",
      "https://cdn.shopify.com/s/files/1/0970/9262/files/jackery-dc-dc-alternator-charger-2739686.png?v=1761213247"
    ],
    "category": "Chargers",
    "categorySlug": "chargers",
    "tags": [
      "__label_text: NEW"
    ],
    "brand": "Jackery",
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "jackery-dc-dc-alternator-charger-v1",
        "title": "Default Title",
        "price": 259,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Shipping estimate confirmed before payment",
    "returnsInfo": "7-day returns",
    "reviews": [],
    "inStock": true
  }
];
export const allProducts: Product[] = [...products];
