// ============================================================
//  ADURA — DATA FILE
//  HOW TO CHANGE IMAGES:
//
//  ARTIST AVATAR:  change the `avatar` URL in each artist object below
//  ARTIST COVER:   change the `cover` URL in each artist object below
//  ARTWORK IMAGE:  change the `image` + `images` URLs in each artwork
//
//  You can use:
//    - Any direct image URL from the web
//    - A local file: put it in /public/images/ then use '/images/myfile.jpg'
//    - Unsplash: https://images.unsplash.com/photo-XXXX?w=800&h=600&fit=crop
// ============================================================
import ayib from "../assets/artist/ayib.jpeg";
import abp from "../assets/artist/abp.png";
import abpc from "../assets/artist/abpc.png";
export const artists = [
  {
    id: "a1",
    name: "Ayoola ibrahim",
    origin: "Kano, Nigeria",
    // ── CHANGE AVATAR: swap this URL with your own artist photo ──────────────
    avatar: ayib,
    // ── CHANGE COVER: swap this URL with a wide banner image (16:5 ratio) ───
    cover:
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1400&h=500&fit=crop",
    bio: "Blends Islamic manuscript traditions with luxurious African gold detailing.",
    totalSales: 142,
    totalRevenue: "₦48.2M",
    verified: true,
    followers: 3800,
    speciality: "Goldwork & Manuscript Art",
    rating: 4.9,
  },
  {
    id: "a2",
    name: "Emeka Nwosu",
    origin: "Owerri, Nigeria",
    // ── CHANGE AVATAR ────────────────────────────────────────────────────────
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face",
    // ── CHANGE COVER ─────────────────────────────────────────────────────────
    cover:
      "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=1400&h=500&fit=crop",
    bio: "Traditional wood carving artist focused on ceremonial masks and tribal storytelling.",
    totalSales: 89,
    totalRevenue: "₦31.7M",
    verified: true,
    followers: 2200,
    speciality: "Wood Carving & Masks",
    rating: 4.8,
  },
  {
    id: "a3",
    name: "Halima Yusuf",
    origin: "Abuja, Nigeria",
    // ── CHANGE AVATAR ────────────────────────────────────────────────────────
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    // ── CHANGE COVER ─────────────────────────────────────────────────────────
    cover:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1400&h=500&fit=crop",
    bio: "Creates handcrafted pottery inspired by rural Nigerian traditions and earth tones.",
    totalSales: 64,
    totalRevenue: "₦22.1M",
    verified: false,
    followers: 1540,
    speciality: "Ceramics & Pottery",
    rating: 4.7,
  },
  {
    id: "a4",
    name: "Kehinde Adeyemi",
    origin: "Ibadan, Nigeria",
    // ── CHANGE AVATAR ────────────────────────────────────────────────────────
    avatar:
      "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face",
    // ── CHANGE COVER ─────────────────────────────────────────────────────────
    cover:
      "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=1400&h=500&fit=crop",
    bio: "Combines detailed African bead craftsmanship with cultural documentary photography.",
    totalSales: 53,
    totalRevenue: "₦19.3M",
    verified: true,
    followers: 1890,
    speciality: "Beadwork & Photography",
    rating: 4.9,
  },
  {
    id: "a5",
    name: "Favour Daniel",
    origin: "Port Harcourt, Nigeria",
    // ── CHANGE AVATAR ────────────────────────────────────────────────────────
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    // ── CHANGE COVER ─────────────────────────────────────────────────────────
    cover:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&h=500&fit=crop",
    bio: "Modern mixed-media artist exploring Afrofuturism and Nigerian youth culture.",
    totalSales: 78,
    totalRevenue: "₦27.6M",
    verified: true,
    followers: 2640,
    speciality: "Acrylic & Mixed Media",
    rating: 4.8,
  },
  {
    id: "a6",
    name: "Amina Bello",
    origin: "Benin City, Nigeria",
    // ── CHANGE AVATAR ────────────────────────────────────────────────────────
    avatar: abp,
    // ── CHANGE COVER ─────────────────────────────────────────────────────────
    cover: abpc,
    bio: "Inspired by ancient Benin bronze casting traditions with modern African storytelling.",
    totalSales: 41,
    totalRevenue: "₦14.8M",
    verified: false,
    followers: 980,
    speciality: "Bronze Sculpture",
    rating: 4.6,
  },
  {
    id: "a7",
    name: "Chinelo Okafor",
    origin: "Enugu, Nigeria",
    // ── CHANGE AVATAR ────────────────────────────────────────────────────────
    avatar:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop&crop=face",
    // ── CHANGE COVER ─────────────────────────────────────────────────────────
    cover:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1400&h=500&fit=crop",
    bio: "Combines hand-dyed textile patterns with expressive African painting styles.",
    totalSales: 35,
    totalRevenue: "₦11.2M",
    verified: true,
    followers: 1120,
    speciality: "Textile Art & Painting",
    rating: 4.7,
  },
  {
    id: "a8",
    name: "Tunde Afolayan",
    origin: "Lagos, Nigeria",
    // ── CHANGE AVATAR ────────────────────────────────────────────────────────
    avatar:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&h=400&fit=crop&crop=face",
    // ── CHANGE COVER ─────────────────────────────────────────────────────────
    cover:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1400&h=500&fit=crop",
    bio: "Creates realistic and emotional oil paintings inspired by urban Nigerian life.",
    totalSales: 29,
    totalRevenue: "₦9.4M",
    verified: true,
    followers: 870,
    speciality: "Oil Painting",
    rating: 4.8,
  },
];

export const categories = [
  {
    id: "c1",
    name: "Bronze Sculptures",
    count: 1,
    image: bl2,
  },
  {
    id: "c2",
    name: "Tribal Masks",
    count: 73,
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=380&fit=crop",
  },
  {
    id: "c3",
    name: "Woven Textiles",
    count: 56,
    image:
      "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=500&h=380&fit=crop",
  },
  {
    id: "c4",
    name: "Ceremonial Beads",
    count: 91,
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=380&fit=crop",
  },
  {
    id: "c5",
    name: "Ancient Pottery",
    count: 37,
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&h=380&fit=crop",
  },
  {
    id: "c6",
    name: "Oil Paintings",
    count: 62,
    image:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=500&h=380&fit=crop",
  },
];

// ============================================================
//  ARTWORKS
//  Each artwork has:
//    image  — the card thumbnail
//    images — array of full-size gallery images (at least 1)
//
//  TO CHANGE AN ARTWORK IMAGE:
//    Find the artwork by its `title`, then replace the URL in
//    `image` and/or `images` array.
//
//  TO ADD YOUR OWN IMAGE:
//    Put it in /public/images/myart.jpg  →  use '/images/myart.jpg'
// ============================================================

import oya from "../assets/artworks/oya.png";
import owc from "../assets/artworks/BS/bs.png";
import cpb from "../assets/artworks/BS/cpb.png";
import hoo from "../assets/artworks/BS/hoo.png";
import bl from "../assets/artworks/BS/bl.png";
import bl1 from "../assets/artworks/BS/bl1.png";
import bl2 from "../assets/artworks/BS/bl2.png";
import as from "../assets/artworks/GW/as.png";

export const artworks = [
  {
    id: "p1",
    title: "Oya  Goddess of Storm",
    artist: artists[0],
    category: "Bronze Sculptures",
    // ── ARTWORK CARD IMAGE ────────────────────────────────────────────────────
    image: oya,
    // ── ARTWORK GALLERY IMAGES (shown on detail page) ─────────────────────────
    images: [
      oya,
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 2850000,
    startingBid: 1500000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 2 * 3600000 + 14 * 60000),
    bids: 23,
    origin: "Benin Kingdom, 17th Century",
    medium: "Lost-wax bronze casting",
    dimensions: "62cm × 28cm × 22cm",
    provenance: "Private European collection, acquired 1974",
    description:
      "An extraordinary bronze figure embodying Oya, Yoruba deity of wind, storms, and transformation. Cast using the ancient lost-wax technique perfected by Benin artisans.",
    condition: "Excellent",
    certificate: true,
    featured: true,
    hot: true,
  },
  {
    id: "p1",
    title: "Oya  Goddess of Storm",
    artist: artists[0],
    category: "Bronze Sculptures",
    // ── ARTWORK CARD IMAGE ────────────────────────────────────────────────────
    image: as,
    // ── ARTWORK GALLERY IMAGES (shown on detail page) ─────────────────────────
    images: [as],
    isAuction: true,
    currentBid: 2850000,
    startingBid: 1500000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 2 * 3600000 + 14 * 60000),
    bids: 23,
    origin: "Benin Kingdom, 17th Century",
    medium: "Lost-wax bronze casting",
    dimensions: "62cm × 28cm × 22cm",
    provenance: "Private European collection, acquired 1974",
    description:
      "An extraordinary bronze figure embodying Oya, Yoruba deity of wind, storms, and transformation. Cast using the ancient lost-wax technique perfected by Benin artisans.",
    condition: "Excellent",
    certificate: true,
    featured: true,
    hot: true,
  },
  {
    id: "p2",
    title: "Kente Council Cloth",
    artist: artists[1],
    category: "Woven Textiles",
    image:
      "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 780000,
    startingBid: 500000,
    buyNowPrice: 1200000,
    endsAt: new Date(Date.now() + 5 * 3600000 + 33 * 60000),
    bids: 11,
    origin: "Ashanti Kingdom, Ghana",
    medium: "Hand-loomed silk and gold thread",
    dimensions: "4.2m x 2.1m",
    provenance: "Gifted by Asantehene court, 1989",
    description:
      "A museum-quality Kente cloth woven for a chief's council. Each strip carries encoded meaning — prosperity, longevity, and unity.",
    condition: "Very Good",
    certificate: true,
    featured: true,
    hot: false,
  },
  {
    id: "p3",
    title: "Dan Forest Mask",
    artist: artists[4],
    category: "Tribal Masks",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 1200000,
    startingBid: 800000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 18 * 3600000),
    bids: 8,
    origin: "Côte d'Ivoire, Early 20th Century",
    medium: "Carved wood, raffia, pigment",
    dimensions: "34cm × 22cm",
    provenance: "Zurich private collector, 1962",
    description:
      "A sacred Dan go-ge mask used in initiation rites. The characteristic concave face speaks to the idealized feminine spirit that mediates between villages and the forest.",
    condition: "Good",
    certificate: true,
    featured: false,
    hot: true,
  },
  {
    id: "p4",
    title: "Ife Terracotta Head",
    artist: artists[1],
    category: "Ancient Pottery",
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 5500000,
    startingBid: 3000000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 1 * 3600000 + 8 * 60000),
    bids: 41,
    origin: "Ile-Ife, 12th–15th Century",
    medium: "Terracotta",
    dimensions: "28cm height",
    provenance: "Belgian collection, documented 1951",
    description:
      "Naturalistic terracotta head from the height of Ife civilization. The striation lines across the face represent either scarification or veil markings.",
    condition: "Good",
    certificate: true,
    featured: true,
    hot: true,
  },
  {
    id: "p5",
    title: "Bamana Chiwara Antelope",
    artist: artists[0],
    category: "Bronze Sculptures",
    image:
      "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 980000,
    startingBid: 600000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 9 * 3600000 + 22 * 60000),
    bids: 14,
    origin: "Mali, Bamana people, c.1920",
    medium: "Carved wood, metal accents",
    dimensions: "78cm height",
    provenance: "French colonial officer estate, 1947",
    description:
      "The Chiwara is a mythical being that taught humans to farm. This headdress would be worn during agricultural celebrations, its leaping form evoking abundance.",
    condition: "Very Good",
    certificate: true,
    featured: false,
    hot: false,
  },
  {
    id: "p6",
    title: "Ndebele Beadwork Panel",
    artist: artists[6],
    category: "Ceremonial Beads",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 340000,
    startingBid: 200000,
    buyNowPrice: 550000,
    endsAt: new Date(Date.now() + 28 * 3600000),
    bids: 6,
    origin: "South Africa, Ndebele, c.1985",
    medium: "Czech glass beads, hide, wire",
    dimensions: "90cm × 60cm",
    provenance: "Artist's estate, Pretoria",
    description:
      "A vibrant Ndebele beadwork panel in the classic geometric style. The chevrons and rectangles encode a marriage blessing passed down through generations.",
    condition: "Excellent",
    certificate: false,
    featured: false,
    hot: false,
  },
  {
    id: "p7",
    title: "Benin Bronze Warrior",
    artist: artists[4],
    category: "Bronze Sculptures",
    image:
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 4100000,
    startingBid: 2800000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 4 * 3600000 + 50 * 60000),
    bids: 29,
    origin: "Benin Kingdom, Nigeria, 16th C.",
    medium: "Bronze, lost-wax casting",
    dimensions: "48cm × 18cm",
    provenance: "Returned from Vienna Museum, 2019",
    description:
      "A rare Benin court warrior plaque, one of only eleven documented in private hands. The coral-bead collar marks this as a figure of the highest court rank.",
    condition: "Good",
    certificate: true,
    featured: true,
    hot: true,
  },
  {
    id: "p8",
    title: "Timbuktu Manuscript Leaf",
    artist: artists[3],
    category: "Oil Paintings",
    image:
      "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 1650000,
    startingBid: 900000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 36 * 3600000),
    bids: 17,
    origin: "Timbuktu, Mali, 15th Century",
    medium: "Gold leaf, iron gall ink on vellum",
    dimensions: "42cm × 30cm",
    provenance: "Ahmed Baba Institute, deaccessioned 2018",
    description:
      "A single illuminated leaf from a 15th-century Malian astronomical treatise. The marginal decorations in gold are characteristic of the Sankore school.",
    condition: "Fragile / Stabilised",
    certificate: true,
    featured: false,
    hot: true,
  },
  {
    id: "p9",
    title: "Fang Reliquary Head",
    artist: artists[4],
    category: "Tribal Masks",
    image:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 2200000,
    startingBid: 1200000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 7 * 3600000 + 15 * 60000),
    bids: 19,
    origin: "Gabon, Fang people, c.1910",
    medium: "Carved wood, palm oil patina",
    dimensions: "35cm height",
    provenance: "Paris Surrealist collection, ex-Tristan Tzara",
    description:
      "A Fang byeri reliquary figure used to protect ancestral bones. The elongated skull and heart-shaped face are hallmarks of Fang classical sculpture.",
    condition: "Very Good",
    certificate: true,
    featured: false,
    hot: false,
  },
  {
    id: "p11",
    title: "The Elder Speaks",
    artist: artists[2],
    category: "Oil Paintings",
    image:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&h=1100&fit=crop",
    ],
    isAuction: false,
    currentBid: null,
    startingBid: null,
    buyNowPrice: 450000,
    endsAt: null,
    bids: 0,
    origin: "Lagos, Contemporary 2023",
    medium: "Oil on canvas",
    dimensions: "120cm × 90cm",
    provenance: "Artist's studio",
    description:
      "A contemporary oil painting where Yoruba adire patterns spiral into the figure of an elder mid-sentence. The painting captures the weight of oral tradition.",
    condition: "Mint",
    certificate: true,
    featured: false,
    hot: false,
  },
  {
    id: "p12",
    title: "Royal Beaded Crown",
    artist: artists[2],
    category: "Ceremonial Beads",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop&crop=top",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1100&fit=crop",
    ],
    isAuction: false,
    currentBid: null,
    startingBid: null,
    buyNowPrice: 890000,
    endsAt: null,
    bids: 0,
    origin: "Ekiti Kingdom, Nigeria",
    medium: "Glass beads, velvet, wire frame",
    dimensions: "45cm height including veil",
    provenance: "Royal palace estate, 1998",
    description:
      "An Oba's beaded crown in excellent condition. The frontal face — bird atop, faces on all sides — is classical Yoruba royal regalia.",
    condition: "Excellent",
    certificate: false,
    featured: false,
    hot: false,
  },
  {
    id: "p10",
    title: "Head of Ooni with Crown",
    artist: artists[5],
    category: "Bronze Sculptures",
    image: owc,
    images: [owc],
    isAuction: true,
    currentBid: 720000,
    startingBid: 400000,
    buyNowPrice: 1100000,
    endsAt: new Date(Date.now() + 14 * 3600000 + 40 * 60000),
    bids: 9,
    origin: "Ile-Ife, present-day Nigeria",
    medium:
      "Brass (sometimes identified as copper alloy or bronze through lost-wax casting)",
    dimensions: "24cm height",
    provenance:
      "Believed to have originated from the royal and sacred city of Ile-Ife, regarded in Yoruba tradition as the spiritual birthplace of the Yoruba people. Many similar heads were unearthed in the early 20th century around palace and shrine sites connected to Yoruba royalty and ritual practices.",
    description:
      " A naturalistic brass head representing an Ooni (king) wearing a crown. The sculpture features detailed facial markings, balanced proportions, and fine metal casting associated with ancient Yoruba art traditions.",
    condition: "Good",
    certificate: true,

    featured: false,
    hot: false,
  },
  {
    id: "p10",
    title: "Benin Bronze Leopard (Replica)",
    artist: artists[5],
    category: "Bronze Sculptures",
    image: bl,
    images: [bl, bl1, bl2],
    isAuction: true,
    currentBid: 720000,
    startingBid: 400000,
    buyNowPrice: 1100000,
    endsAt: new Date(Date.now() + 14 * 3600000 + 40 * 60000),
    bids: 50,
    origin: "Benin City, Nigeria",
    medium: "Bronze",
    dimensions: "48cm height",
    provenance:
      "Replica associated with the collection of the British Empire and Commonwealth Museum. Inspired by the original Benin Bronzes of the Kingdom of Benin.",
    description:
      " A bronze leopard sculpture decorated with fine dot-and-ring patterns. The leopard has bared teeth, raised whiskers, elliptical eye openings, and finely lined ears. In Benin art, the leopard symbolized royal power, strength, and the authority of the Oba (king).",
    condition: "Good",
    certificate: true,

    featured: true,
    hot: true,
  },
  {
    id: "p13",
    title: "Iyaoba",
    artist: artists[5],
    category: "Bronze Sculptures",
    image: cpb,
    images: [cpb],
    isAuction: false,
    currentBid: null,
    startingBid: null,
    buyNowPrice: 680000,
    endsAt: null,
    bids: 0,
    origin: "Benin City, Nigeria",
    medium: "bronze, iron, and copper",
    dimensions: "25cm height",
    provenance:
      "Created by Edo artists for the royal court of the Kingdom of Benin and associated with palace ceremonies and royal regalia.",
    description:
      "A finely carved ivory pendant mask representing the Iyoba (Queen Mother). The mask features delicate facial details, a calm expression, and an elaborate headdress with iron and copper inlays. It symbolized royal authority, spiritual power, and the important status of the Queen Mother in Benin court culture.",
    condition: "Good",
    certificate: true,
    featured: false,
    hot: false,
  },
  {
    id: "p14",
    title: "Head of an Oba",
    artist: artists[5],
    category: "Bronze Sculptures",
    image: hoo,
    images: [hoo],
    isAuction: false,
    currentBid: null,
    startingBid: null,
    buyNowPrice: 680000,
    endsAt: null,
    bids: 0,
    origin: "Benin City, Nigeria",
    medium: "bronze",
    dimensions: "35cm height",
    provenance:
      "Created by Edo artists for the royal palace of the Kingdom of Benin as part of the famous Benin Bronzes collection that decorated palace altars and ceremonial spaces.",
    description:
      "A bronze sculpture representing an Oba (king) of Benin, featuring detailed coral-bead regalia, stylized facial features, and refined casting techniques. The work symbolized royal authority, wealth, and the spiritual importance of the Benin monarchy.",
    condition: "Good",
    certificate: true,
    featured: false,
    hot: false,
  },
  {
    id: "p15",
    title: "Kikuyu Dream Garden",
    artist: artists[7],
    category: "Oil Paintings",
    image:
      "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=900&h=1100&fit=crop",
    ],
    isAuction: false,
    currentBid: null,
    startingBid: null,
    buyNowPrice: 320000,
    endsAt: null,
    bids: 0,
    origin: "Nairobi, Kenya, 2024",
    medium: "Acrylic and collage on board",
    dimensions: "80cm × 100cm",
    provenance: "Artist's studio, Westlands",
    description:
      "Vibrant acrylic abstraction layered with fragments of Kikuyu poetry. A meditation on memory, soil, and diaspora.",
    condition: "Mint",
    certificate: true,
    featured: false,
    hot: false,
  },
  {
    id: "p16",
    title: "Zulu Love Letter Necklace",
    artist: artists[6],
    category: "Ceremonial Beads",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=1100&fit=crop",
    ],
    isAuction: false,
    currentBid: null,
    startingBid: null,
    buyNowPrice: 195000,
    endsAt: null,
    bids: 0,
    origin: "KwaZulu-Natal, South Africa",
    medium: "Czech seed beads, sinew",
    dimensions: "58cm length",
    provenance: "Artist's collection",
    description:
      'A traditional Zulu love letter necklace — each color and pattern encoding a message. This piece translates to: "My heart is patient for you."',
    condition: "New",
    certificate: false,
    featured: false,
    hot: false,
  },
  {
    id: "p17",
    title: "Senufo Poro Helmet Mask",
    artist: artists[4],
    category: "Tribal Masks",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop&crop=top",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 870000,
    startingBid: 600000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 11 * 3600000 + 5 * 60000),
    bids: 12,
    origin: "Côte d'Ivoire, Senufo, c.1940",
    medium: "Carved wood, horns, scarification marks",
    dimensions: "42cm length",
    provenance: "Brussels gallery, 1972",
    description:
      "A warthog-faced Poro initiation helmet used in kponyugu ceremony. The beast combines multiple animal powers into one terrifying form.",
    condition: "Good",
    certificate: true,
    featured: false,
    hot: false,
  },
  {
    id: "p18",
    title: "Adinkra Adire Wrap",
    artist: artists[1],
    category: "Woven Textiles",
    image:
      "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=600&h=750&fit=crop&crop=bottom",
    images: [
      "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 430000,
    startingBid: 280000,
    buyNowPrice: 750000,
    endsAt: new Date(Date.now() + 22 * 3600000),
    bids: 7,
    origin: "Ghana / Nigeria fusion, 2022",
    medium: "Indigo-dyed cotton, stamped adinkra",
    dimensions: "3.6m × 1.8m",
    provenance: "Artist's workshop, Accra",
    description:
      "A contemporary fusion piece merging Akan Adinkra symbolism with Yoruba adire tie-dye.",
    condition: "New",
    certificate: true,
    featured: false,
    hot: false,
  },
  {
    id: "p19",
    title: "Hausa Palace Door Panel",
    artist: artists[3],
    category: "Bronze Sculptures",
    image:
      "https://images.unsplash.com/photo-1620510625142-b45ba7b1b7b7?w=600&h=750&fit=crop&crop=bottom",
    images: [
      "https://images.unsplash.com/photo-1620510625142-b45ba7b1b7b7?w=900&h=1100&fit=crop",
    ],
    isAuction: true,
    currentBid: 1100000,
    startingBid: 750000,
    buyNowPrice: null,
    endsAt: new Date(Date.now() + 42 * 3600000),
    bids: 5,
    origin: "Kano, Nigeria, 19th Century",
    medium: "Carved wood, geometric relief",
    dimensions: "180cm × 60cm",
    provenance: "Kano Emirate palace records",
    description:
      "An interior palace door panel from a Hausa noble house in Kano, carved with interlocking geometric patterns encoding the family lineage.",
    condition: "Very Good",
    certificate: true,
    featured: false,
    hot: false,
  },
];

export const recentlySold = [
  { title: "Benin Bronze Warrior", price: "₦3.2M", buyer: "Lagos" },
  { title: "Ndebele Beadwork Panel", price: "₦890K", buyer: "Accra" },
  { title: "Bamana Chiwara Antelope", price: "₦1.45M", buyer: "London" },
  { title: "Zulu Love Letter Beads", price: "₦320K", buyer: "New York" },
  { title: "Fang Reliquary Head", price: "₦2.1M", buyer: "Paris" },
  { title: "Senufo Poro Helmet", price: "₦760K", buyer: "Nairobi" },
  { title: "Yoruba Ere Ibeji Twins", price: "₦540K", buyer: "Toronto" },
  { title: "Kuba Royal Cup", price: "₦680K", buyer: "Amsterdam" },
  { title: "Timbuktu Leaf Fragment", price: "₦1.1M", buyer: "Dubai" },
  { title: "Ashanti Gold Weight Set", price: "₦450K", buyer: "Dakar" },
];

export const formatPrice = (amount) => {
  if (!amount) return null;
  if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(1)}M`;
  if (amount >= 1000) return `₦${(amount / 1000).toFixed(0)}K`;
  return `₦${amount.toLocaleString()}`;
};
