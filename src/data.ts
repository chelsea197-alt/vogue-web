import { StoryCircle, Article, Product, Hotspot } from "./types";

// Products for "Shop the Look" (Home page)
export const TRENCH_PRODUCT: Product = {
  id: "trench-1",
  name: "Oversized Leather Trench",
  price: 3200,
  brand: "VANGUARD ATELIER",
  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNXtPp4DCNP7uFSTEouDUkhPMDJfhNCkiwpeO1dW0Ptf_CebgpQaTgkPTrHAq9CIiVTbCPrTZhUdtqezZCH0_r5HYKCZIO_OPav31xGAa5zTOIacgYg8pJzr8tr7JloB0OlgJQs_2JlNuPcGxf9KYWLo-fTatgGhSQLu1Oki0g4wJ4FRrcwam_hM5Z0j4Bf6DuRHy8AGlCXHyAqmZ4fIwh37k3mBihqW8_Ae4uXhCSyyi0BXpybusUWgoGEC6ZW8JFNLQg5velvuE",
  description: "Sustainably sourced calf leather, crafted in our Parisian atelier. Features an architectural drape, double-breasted closure, and a dramatic storm flap. A timeless piece of structured modernity."
};

export const BOOTS_PRODUCT: Product = {
  id: "boots-1",
  name: "Architectural Platform Boots",
  price: 1150,
  brand: "VANGUARD ATELIER",
  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBifr5hfV2jSDs6ZBV_xOe9LlP4y8Z1e989GYbgu5qbHa7bAc4s1lvO0hmtKfAm5R_fJeqoNhcPyrZQ1JA_1WFa2VXP0exHhtHnQGEzg2LuOYi23CoUH1VakpHoodMOvGQFQA3bnKQwpbQezEw1XeDmX9giEIDer0WelhZqAzfYIeXA_GOnNsFkVFVJXLI9-NVjXziwc_gHbtNEFydvac-60kOz57Ue_L3Vn1weZVgOETp-Esx9kdgQbZMxSKYpAZBXv5dJS_x4-g4",
  description: "Sculptural square-toe boots carved from premium matte leather. Featuring an ultra-lightweight solid platform, side zip fastening, and memory-foam interior cushioning for pristine ease."
};

export const HOME_HOTSPOTS: Hotspot[] = [
  {
    id: "hotspot-trench",
    top: "22%",
    left: "48%",
    product: TRENCH_PRODUCT
  },
  {
    id: "hotspot-boots",
    top: "82%",
    left: "58%",
    product: BOOTS_PRODUCT
  }
];

// Products for "The New Minimal" Cover Story
export const BLAZER_PRODUCT: Product = {
  id: "blazer-1",
  name: "Sculptural Blazer",
  price: 2450,
  brand: "VANGUARD ATELIER",
  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_u6gR4_VnBKOHUcxtNpDgHgQk1FvF4ErldSkxgxaFFifRGO6wvLHF-Kn-Y3rLESxR7bFVgCM28QeOvvtdObGMspuL4GvutGQ5gNeYAPRRv0EQc_YPBzDOVWMslV08pItOjuGB3qm62jBYobTvJdoofMUnW0Q8ovFCwtZgGcU3jih70CBjT15hMqhrQO0r4y3k5KTC1ZX63rGCoY135uvO-tk-_hMlpoSYxvLE5kXQ6UTirgWpfSlpFubgUm1U_Kj4fWBNjzfmIEY",
  description: "A collarless single-piece architectural blazer with hidden double-breasted magnetic closures. Impeccably tailored from virgin wool and technical silk fiber."
};

export const TROUSERS_PRODUCT: Product = {
  id: "trousers-1",
  name: "Wide Archive Trouser",
  price: 1100,
  brand: "VANGUARD ATELIER",
  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7lPEXc_LL5Gcz0W_30imrXHSBPkSCHJGq9sEUWR1VuH2jbrWcJtZEFWmQN9puG0lz0zwgnY6-wshWRO7ssQMox5zPAVWBo1pVH43PtT0ocpGI7JJd2EPQ00buEpxtKHYh9GA4syt8uK1z5W9kU6GBhiuREzR7swSw9S3mN07SJlficiMag7brPK0cmIXjKAa32iJtqYa3UbYYmAkGDLUyXA2UxzS-URprd750-IDLU8ldzGVD6PetrvkJVP9HG8gkMShis47oZsY",
  description: "Deep charcoal double-pleated wool trousers featuring a relaxed wide-leg silhouette and a sharp front crease. Finished with adjustable side tabs for a customized fit."
};

export const BAG_PRODUCT: Product = {
  id: "bag-1",
  name: "Monolith Bucket Bag",
  price: 3200,
  brand: "VANGUARD ATELIER",
  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzBPcZquU7zNpLc8lHlw9VZbWslhXfvQZFlf81ETXLZijslIP7veP1SoDjzDob7HoeiH21eMsBZOiYukFzGjh8AcEB6TrljVbMWaexYsGW47AmHRGKhVIM_C-DZMz0TY6lMIMuhAadfNYh3vyK9e4wE2xWxcYf0KdDi3AjveI1JcsqcS0g_LDCnIyGLATiZboOcokyn69TNHu7q2zBQy9hABab6DmVne_odCHy--pealVFt_8gc1JJwNi8zCDkWPIwbBdbZBKhjt4",
  description: "Rigid geometric bucket bag constructed in Italian vegetable-tanned full grain leather. Features a broad custom-padded shoulder strap and polished raw brass custom lock details."
};

export const STORY_CIRCLES: StoryCircle[] = [
  {
    id: "story-bts",
    title: "BTS: PARIS",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcaNHLVAA_bquNH2wKd9JO3H23-thzgZcywUXfncrpqVeeyksIZhqx3acKNj9zyp-BAqb_963JWhiTbdqpCxR9w8qOeQHmUPrZjoWbBwTYfZIwamgka4Z7tvbHM-Fmc1qCbVWELNrme5zWphWFFelyTIVMSTk1VoO3JmYzUtpjnb7L64yqXttLcrGPVSMXwoZ2dF0xDMrN-MReIKbzLvPm1ET9zHewAMJzKMXBLenUxg-7RkMkf2PkeO9-N1jK1yaviiGcIe9AxuY"
  },
  {
    id: "story-runway",
    title: "RUNWAY",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6PY4hcZTR0XZ9wjT2SQAf7nJx6Zekwxdly_S7YRuvdfn1tr-pR1XQqBP401--psIzG_3Rq9th72WIqVlGimO_PEqYMZC9-S8MfaDNelJXqYGd35U8CJnVh_P43j_JveTbc39JzApdHn5wsNXdhgOfobui7neCpM1qE1cjH00vfOAy4VHoqyx7GwtYZpU8iuJuE2_kD9hJk3njw9vnyHTuQOEIb4HX1rvZd4Zo-728Yzoj3yjG-7oEh-T6QhPhDa_X1UiRjYmV7RA"
  },
  {
    id: "story-archive",
    title: "ARCHIVE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvKyrbXipQOtzi64zxsNZhUXN6-M3dOhEF5U6O5GNqlXt_1bU2s667GaH3qDJDDLG5vdH6kfO0k7ZUoGnTl2a4fyjY_d9F9WrfwOaBnKkz_dG6Pz_Sbsf5yv8hg-ukfhC_sjOk0MclVJOX4mCPt9VH9ELphCDe8LZTpXTGE7E2hvBneu2ZnDh2UTtkNilR2W1AqmN8pJ-NewpamdAMWPNmqX86jUsKWb23HByZ5Oe8W8i4qO-kY1H1JI8ARfb6UBWMTFYsP4I1T3Q"
  },
  {
    id: "story-jewelry",
    title: "JEWELRY",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBifr5hfV2jSDs6ZBV_xOe9LlP4y8Z1e989GYbgu5qbHa7bAc4s1lvO0hmtKfAm5R_fJeqoNhcPyrZQ1JA_1WFa2VXP0exHhtHnQGEzg2LuOYi23CoUH1VakpHoodMOvGQFQA3bnKQwpbQezEw1XeDmX9giEIDer0WelhZqAzfYIeXA_GOnNsFkVFVJXLI9-NVjXziwc_gHbtNEFydvac-60kOz57Ue_L3Vn1weZVgOETp-Esx9kdgQbZMxSKYpAZBXv5dJS_x4-g4"
  }
];

export const ARTICLES: Article[] = [
  {
    id: "cover-monolith",
    category: "COVER STORY / SEPT 2024",
    title: "THE MONOLITH OF MODERNITY",
    subtitle: "THE MONOLITH OF MODERNITY.",
    summary: "An exploration into the architectural silhouettes defining the new season, where structure meets the surreal in a monochromatic landscape.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbRUwke3XYF59BQaQt8WD7-1sYJ1T0hOYnzoLZc8FthWpPP6sXs2F1TdruN5_K5Xw5qiuYkXt4wzvse15ycmqEVZiGBQcn3yx8c9A_ZfL49ItHYWo_2S2KjkDI2zyoApZ5K6DJ2NjXWMYBCDzsLMmFIhS012wvEU30VXJcggFj1Ms9aA4YaUQs7D0paRL2IgKTfSxAx3XkngIuYexIjhjvhV36x_lMZElDMkB_lira8PEJeb5MpGYG2a0rWkaBM1zozW67VAPil8E",
    hasArticleView: false
  },
  {
    id: "beauty-metallic",
    category: "BEAUTY",
    title: "METALLIC MURMURS",
    summary: "Redefining the gaze with liquid silver and obsidian pigments. High-impact finishes and dewy, structural glow take center stage.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFE1lzzamCiL6mBSxRoHD_I2U_LJWN-xEso_YlkvqaDpItplE3S0NSnqbTpaQl07XyGIVc3RNMqELz7I3JcMmf8u1lrGr7ggEZ4w8IgSeyTq5RHuhBESbvLA8dNFrRTzLMjgrdvcWWJyJ04yT_nWSwpIzksuGMUrDq_x7OaDX2zCw35kiYVBgIHUQOObNrAeJ2c7c8Bl7ZBlThJvRXbQNIq5YZGMkmwNFkif5rRdvv-1zsalpvMI5vQmadkv93tsM0ofBuuo6iAms",
    hasArticleView: false
  },
  {
    id: "culture-dusk",
    category: "CULTURE",
    title: "THE DUSK CHRONICLES",
    summary: "A cinematic journey through the rural landscapes of the avant-garde. Poetic imagery capturing natural, fading light over golden drapes.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiEr2WoqxHIIXZ6JE1eEXB8W06a-P84SjSFD0xu3sVp1smmuk01ZoXx0izLxZv3MxmOL1JxuGopsoITd194iPlSDgLmwDbRWf1SdYH8DM6L9yroqDG6BpJV_ldwNwmZtKxn984_1h22m3PygxvmW38429ah-BLFeozP4Thv9343a-3mLKh7RFQwVK0K1GWjkx_A6_cpJ_OLPCh6lOrwGqfDUDJTezoTC3tcYFOPout4soc-O0SsrlO_tndqbsht0m4tJat0crkppY",
    hasArticleView: false
  },
  {
    id: "collections-reflections",
    category: "COLLECTIONS",
    title: "REFLECTIONS IN THE VOID",
    summary: "A wide cinematic installation of mirrored sculptures standing tall in a desert terrain at sunrise, reflecting infinite ambers and purples.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWzlxFdqXYocATUs78jtTHsoNN2VJhqK9PHW3WGQ4EWZaUCVKcwKMIQspO70nSCpeNmJGad2C6MR_w_xkO_47K6NIU8YGkVbc_5vcwdeUnA89KPf1w6NHEZna8xtgYSHsGmtP7hUYTCSmiC4eYHIdIoq-iTRELLlOPteSz31VJecXEYs0fKktJlXSX8ectlmCK3cjb9e_liMGg38mDVL33EJcq4FN4Dd7R62EGQww9-ylEWFuwEzioH0z1cB8Mo7qC0ELbs2TTQwA",
    hasArticleView: false
  },
  {
    id: "shop-objects",
    category: "SHOP",
    title: "OBJECTS OF DESIRE",
    summary: "A highly curated highlight of suspended luxury accessories that express a refined standard of absolute visual peace.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH_LQOz6jOlNh6Reanxe9TnjOLbEBgC4ukYCeqAfvVWPjXNAacVk76-LMVPGboqxDTWMvbW0NNm0GnBfuzlqhhMu8W2wSh_oapn-QffGJ-Z9QnVSr5m6Cq2A4M6AY_6FTZAsixmVpOv99sApMXmMkldbrKJUf_6hVNxL7kbLXV5JdLNjxqsJgVeDjiXrgT0EhkUWhD7Y9vC5-QhgSiysaMcS89Cs-4WfXm3vjAiuCW4tilSysqTgmIUzJ7FsbpLqU1E7g7D9lTkYQ",
    hasArticleView: false
  },
  // The interactive Cover Story detail view article!
  {
    id: "cover-new-minimal",
    category: "COVER STORY / OCT 2024",
    title: "THE NEW MINIMAL",
    subtitle: "Beyond the beige and the basic. A radical return to architectural precision.",
    summary: "In a world defined by the cacophony of digital noise, the most transgressive act has become silence. Fashion is pivoting toward a structural re-evaluation of why we dress.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBatRdgmQumGlakd_iTsFZpPANPw0lnFy51ZokEUzkZprKqyV_WqB8VJLlp4Fn093YA4WUUQkKXNbuzoReNQGt5Ndqn3a9ZTqR1_cO7lWCSBd06nN9QivwKA7xMBDhHswN8S2-6oV4ijpw34CzJoT5BROOe72OV5OTjioQdZUK5zX2BSpI9FbUKHF-CEXUw4s1XlphuFtOHfxPulJUME6sEVu-mZ5QzwhVj5gIPd2LIdGT2OL1TESpJs_9oU62RnAuYp5mq40wAwUA",
    date: "OCTOBER 2024",
    author: "Words by Elara Vance • Photography by Julien Thorne",
    paragraphs: [
      "In a world defined by the cacophony of digital noise, the most transgressive act has become silence. Fashion, often the first mirror to reflect our collective exhaustion, is pivoting away from the maximalist exuberance of the last decade.",
      "What we are witnessing is not just a trend toward minimalism, but a structural re-evaluation of why we dress. It is a return to \"The New Minimal\"—an aesthetic that demands more from the cut than the color.",
      "The new minimalists are not interested in the \"quiet luxury\" of cashmere sweaters. They are looking for tension. It is the razor-sharp edge of a lapel, the intentional void created by a dropped waist, or the heavy drape of a technical silk that suggests weight without bulk.",
      "\"It's about the discipline of removal,\" says the director of design at Vanguard. \"We spent four months refining the curve of a single sleeve. If there is no decoration, the silhouette must be perfect. There is nowhere to hide.\"",
      "As we move into the next decade, the 'vanguard' consumer is looking for a wardrobe that functions like an art collection. Each piece is an investment in a specific vision of the future—one that is clean, composed, and undeniably powerful."
    ],
    quote: "Simplicity is the ultimate sophistication.",
    quoteAuthor: "LEONARDO DA VINCI",
    quoteImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA04hXr1oNR8ZOxvmi3p6bOkI6UmcRexrPvorVs1Mtw95gPoEGAe3_UMbw472bLcu7Rt4l4QEerLOuTGCNfKxQJTzCUjiv2XrAY08u-PYtrrCrVvO2Km-VcH7boRXGLPH55MfqpwQH4uLkEPmEmLHVgHUTO1UvgZ6YVaam2WGZ8K4FOMCq3gSN1ZP_xibo_H9UyASHAHhQiE9WnxkoT-biuquD5aWrle09W0lE_rlnfkw1Uxc8aZFD4AC7hfCpa5kNsfBybNMLmMOc",
    hasArticleView: true,
    products: [BLAZER_PRODUCT, TROUSERS_PRODUCT, BAG_PRODUCT]
  }
];
