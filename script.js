/* ============================================================
   ARCHIVEREPSS — script.js (FINAL, OPTIMIZED v2)
   ============================================================
   - QC z grupowaniem (jak doppel.fit)
   - Tracking na stronie (bez 17track)
   - Auto-karrier dla USFans → Fortis
   - Lazy loading + debouncing
   - DocumentFragment + event delegation
   ============================================================ */


   // ============================================
// 🏷️ PODKATEGORIE (TAGI) — dostępne per kategoria
// ============================================
const subcategoryConfig = {
  Shoes: [
    { key: 'slides', label: 'Slides' },
    { key: 'boots', label: 'Boots' }
  ],
  Hoodies: [
    { key: 'zip-ups', label: 'Zip-ups' },
    { key: 'sweaters', label: 'Sweaters' }
  ],
  Tshirts: [
    { key: 'longsleeve', label: 'Longsleeve' },
    { key: 'polo', label: 'Polo' },
    { key: 'tank-tops', label: 'Tank Tops' }
  ],
  Jackets: [
    { key: 'puffer', label: 'Puffer' },
    { key: 'vest', label: 'Vest' },
    { key: 'windbreaker', label: 'Windbreaker' }
  ],
  Belts: [
    { key: 'backpacks', label: 'Backpacks' },
    { key: 'bags', label: 'Bags' },
    { key: 'beanie', label: 'Beanie' },
    { key: 'hats', label: 'Hats' },
    { key: 'belts', label: 'Belts' },
    { key: 'glasses', label: 'Glasses' },
   { key: 'scarfs', label: 'Scarfs' },
    { key: 'wallet', label: 'Wallet' }
  ]
};
// ============================================
// 🛍️ PRODUKTY - WKLEJ TUTAJ SWOJE
// ============================================
const products = [
  {
    name: "Jordan 4 Frozen Moments / Black Canvas",
    category: "Shoes",
    price: "$63",
    image: "https://si.geilicdn.com/pcitem1764521644-621f0000018c4aa1f7c00a20e672_1111_1111.jpg",
    linkKakobuy: "https://ikako.vip/caj2t",
    linkUsfans: "https://usfans.com/product/3/6337195972?ref=TX9V9N",
    tag: "R1",
    rating: 5
  },
  {
    name: "Jordan 1 (A LOT OF CW)",
    category: "Shoes",
    price: "$73.65",
    image: "https://si.geilicdn.com/open1733523732-1234478995-573c000001937484b6860a8115b5_889_889.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7565902946&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7565902946?ref=TX9V9N",
    tag: "LJR",
    rating: 5
  },
  {
    name: "ERD BLACK HOODIE",
    category: "Hoodies",
    price: "$30.75",
    image: "./items/erdblackhoodie.webp",
    linkKakobuy: "https://ikako.vip/ct5va",
    linkUsfans: "https://usfans.com/product/3/7491911039?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 4
  },
  {
    name: "ERD EXPOSED CHRISTINA",
    category: "Hoodies",
    price: "$37",
    image: "https://img.alicdn.com/bao/uploaded/i3/2209401688377/O1CN01nzkhiG2BkixFHPEOI_!!2209401688377.jpg",
    linkKakobuy: "https://ikako.vip/2nz6h",
    linkUsfans: "https://usfans.com/product/2/aVYpa0olpkWMteuHv2r5KLxbsJnyYGBL0-eQnqZ4t6aJoE1O7Ats0jg?ref=TX9V9N",
    tag: "BDSJ MADE",
    rating: 4
  },
  {
    name: "Jordan 3 (A LOT OF CW)",
    category: "Shoes",
    price: "$67",
    image: "https://si.geilicdn.com/wdseller1800766149-03d500000199ce69b8010a23041a_1004_1004.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7580289365&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7580289365?ref=TX9V9N",
    tag: "GX",
    rating: 5
  },
  {
    name: "Jordan 4 (A LOT OF CW)",
    category: "Shoes",
    price: "$68-82",
    image: "https://si.geilicdn.com/wdseller1800766149-751d00000199be1057b40a21146b_1189_1189.jpg",
    linkKakobuy: "https://ikako.vip/9s8kv",
    linkUsfans: "https://usfans.com/product/3/7783113392?ref=TX9V9N",
    tag: "GX",
    rating: 5
  },
  {
    name: "AF1",
    category: "Shoes",
    price: "$33",
    image: "https://si.geilicdn.com/open1733523732-1234478995-610f0000019490b1b22c0aa0834c_1179_1179.jpg",
    linkKakobuy: "https://ikako.vip/mug7s",
    linkUsfans: "https://usfans.com/product/3/7783109456?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "AF1 X CDG",
    category: "Shoes",
    price: "$44",
    image: "https://si.geilicdn.com/wdseller1745861162-27f50000019ac1319b630a207569_1179_1180.jpg",
    linkKakobuy: "https://ikako.vip/mug7s",
    linkUsfans: "https://usfans.com/product/3/7783109456?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "AF1 CPFFM",
    category: "Shoes",
    price: "$57",
    image: "https://si.geilicdn.com/open1733523732-1234478995-01f900000193832a70b50a8133b5_1179_884.jpg",
    linkKakobuy: "https://ikako.vip/33vjb",
    linkUsfans: "https://usfans.com/product/3/7780116095?ref=TX9V9N",
    tag: "WWT",
    rating: 5
  },
  {
    name: "AF1 X NOCTA",
    category: "Shoes",
    price: "$41",
    image: "https://si.geilicdn.com/open1733523732-1234478995-7a39000001937dd368d70aa08290_1166_874.jpg?w=640&h=640",
    linkKakobuy: "https://ikako.vip/wntsf",
    linkUsfans: "https://usfans.com/product/3/7783614004?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "AF1 X SUPREME",
    category: "Shoes",
    price: "$38",
    image: "https://si.geilicdn.com/pcitem1845163825-537600000190c026304e0a210349_1080_816.jpg",
    linkKakobuy: "https://ikako.vip/fszb3",
    linkUsfans: "https://usfans.com/product/3/7611437475?ref=TX9V9N",
    tag: "OWF",
    rating: 5
  },
  {
    name: "AIR MAX 95 X CORTEIZ",
    category: "Shoes",
    price: "$32-37",
    image: "https://si.geilicdn.com/pcitem1743028401-3a130000019330171c080a20e2c5_800_800.jpg",
    linkKakobuy: "https://ikako.vip/gj2j3",
    linkUsfans: "https://www.usfans.com/product/3/7237972520?ref=TX9V9N",
    tag: "ST",
    rating: 5
  },
  {
    name: "AIR MAX 95",
    category: "Shoes",
    price: "$49-53",
    image: "https://si.geilicdn.com/wdseller1800766149-690900000199c3e75fae0a8133cc_1280_1708.jpg",
    linkKakobuy: "https://ikako.vip/bvejm",
    linkUsfans: "https://usfans.com/product/3/7780120319?ref=TX9V9N",
    tag: "GX",
    rating: 5
  },
  {
    name: "AIR MAX 97",
    category: "Shoes",
    price: "$34-71",
    image: "https://si.geilicdn.com/pcitem1854263096-5f2b00000195d8ec7db00a8133cc_1200_1200.jpg",
    linkKakobuy: "https://ikako.vip/zq4ez",
    linkUsfans: "https://usfans.com/product/3/7436015958?ref=TX9V9N",
    tag: "G/OWF",
    rating: 5
  },
  {
    name: "NIKE P-6000",
    category: "Shoes",
    price: "$27",
    image: "https://si.geilicdn.com/pcitem901870080011-253b000001955d587db00a23038e_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/ptjfm",
    linkUsfans: "https://usfans.com/product/3/7615088496?ref=TX9V9N",
    tag: "WM",
    rating: 5
  },
  {
    name: "NIKE SHOX",
    category: "Shoes",
    price: "$25-29",
    image: "https://si.geilicdn.com/wdseller901792703548-332c0000019003199ace0a22d172_1280_960.jpg",
    linkKakobuy: "https://ikako.vip/gguwx",
    linkUsfans: "https://usfans.com/product/3/7242663953?ref=TX9V9N",
    tag: "BAYMAX",
    rating: 4
  },
  {
    name: "NUMBER NINE NECKLACE TEE (LMYER)",
    category: "Tshirts",
    price: "$14",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN019apdfS1FEtZ2Pj4qE_!!2943390456.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D798219996153&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/JLEwRqOs3BNxirWEiThc2T8Ii_VHFO2nSO7nm-GN1xBerKB4Zi3OGw?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE  SHIELD HOODIE",
    category: "Hoodies",
    price: "$39",
    image: "https://img.alicdn.com/bao/uploaded/i3/2943390456/O1CN01tC9CQu1FEteE2U0KP_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/auvew",
    linkUsfans: "https://usfans.com/product/2/rprJgsbJC4teCLl0JKq3fO0VLpCdlqtRhR9rC72n8xtMXy5QpU12hg?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "RICK OWENS SHOES",
    category: "Shoes",
    price: "$69.26 - $93",
    image: "https://si.geilicdn.com/open1268847658-1234478995-509a000001898d9e69790a230227_1080_1080.jpg",
    linkKakobuy: "https://ikako.vip/k7fpd",
    linkUsfans: "https://usfans.com/product/3/6502982488?ref=TX9V9N",
    tag: "GZ (EVGA)",
    rating: 4.5
  },
  {
    name: "PRADA CUPS",
    category: "Shoes",
    price: "$108",
    image: "https://si.geilicdn.com/wdseller1725607234-2af70000019d0598e1990a81347d_1691_1691.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7714607278&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7714607278?ref=TX9V9N",
    tag: "BEST (ZZZTOP)",
    rating: 5
  },
  {
    name: "ERD PINK HOODIE",
    category: "Hoodies",
    price: "$31",
    image: "./items/erdpinkhoodie.webp",
    linkKakobuy: "https://ikako.vip/g47ay",
    linkUsfans: "https://usfans.com/product/3/7493854628?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 4
  },
  {
    name: "NUMBER NINE SOVC HOODIE (HONGSHENG)",
    category: "Hoodies",
    price: "$40",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01eh7nHv1CUymor3p8e_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1017388726264&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/0xtDuBdNETLE1fDmbGhnWvx97G-R3OiwgoRKvugCOqUxM8sic2uB7VziKt1ybRU1RgMgw67kSp3DONxFZ1b2PtsqMXBGKOG1IC3l?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "NUMBER NINE KNIGHT HOODIE",
    category: "Hoodies",
    price: "$40",
    image: "https://img.alicdn.com/bao/uploaded/i4/2943390456/O1CN01GsdOc11FEteLPRn3Z_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D903317040153",
    linkUsfans: "https://usfans.com/product/2/1-HSm_zvI49-6k3Cy9MOI41qKD3tSQ7An0KwzdI5xE-zWLmQBFi1Tg?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE LION HOODIE",
    category: "Hoodies",
    price: "$40",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01aWiY7m1FEthKJs5lq~crop,0,125,768,768~_!!2943390456.jpg_400x400q85.jpg_.webp",
    linkKakobuy: "https://ikako.vip/8qtac",
    linkUsfans: "https://usfans.com/product/2/h0KemRfLLFhQ0gZfL5r49XRTbSBPuVVtJd6e0vEfUNm1oeNG8qZALg?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE SOVC BURGUNDY HOODIE",
    category: "Hoodies",
    price: "$38",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN018SyP5i1FEtZiTM8qt_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D973545172940",
    linkUsfans: "https://usfans.com/product/2/lvf4rY9CBk29C1pt30f0uSxY4YxLX7XRsbIx2fnCFgA75BGkeYCOVg?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE SKULL  WHITE HODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$62",
    image: "https://img.alicdn.com/bao/uploaded/i1/2200736549757/O1CN01RuSeJ72LwlWUhFC7U_!!2200736549757.jpg",
    linkKakobuy: "https://ikako.vip/usgae",
    linkUsfans: "https://usfans.com/product/2/dgZc3OgLVYN9fIcia7KZtgPvVowCUFntNPXcC97xhp7_ovA5HwkYQA?ref=TX9V9N",
    tag: "MADEBYSWAG",
    rating: 5
  },
  {
    name: "NUMBER NINE SKULL HODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$72",
    image: "https://img.alicdn.com/bao/uploaded/i3/2200736549757/O1CN01ZZcv0c2LwlVdmMKRt_!!2200736549757.jpg",
    linkKakobuy: "https://ikako.vip/hpcxu",
    linkUsfans: "https://usfans.com/product/2/aQhZNudnPCiAP4mXjNe791wyS-XILy3Ub5nDudCfagEmypmUSOoHAA?ref=TX9V9N",
    tag: "MADEBYSWAG",
    rating: 5
  },
  {
    name: "SUPREME X HYSTERIC GLAMOUR",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$68",
    image: "https://www.theillest.pl/wp-content/uploads/2024/11/Supreme-HYSTERIC-GLAMOUR-Fall-Winter-2024-8.jpg",
    linkKakobuy: "https://ikako.vip/zmcw3",
    linkUsfans: "https://usfans.com/product/2/c5pZvbVv-sNzPrQMxmktCZ10PHkBcm4jjtBjrHB2rCHg12Wj_e3jRw?ref=TX9V9N",
    tag: "MVT",
    rating: 5
  },
  {
    name: "BALENCIAGA SOCCER HOODIE",
    category: "Hoodies",
    price: "$45",
    image: "./items/img-1797603038993.webp",
    linkKakobuy: "https://ikako.vip/tu6eq",
    linkUsfans: "https://usfans.com/product/2/qbMjJeaDNbFB7tGNrx75uqNAzxNdXs6CojYRNk0uggRLiHlSf1e5lw?ref=TX9V9N",
    tag: "APEXMADE",
    rating: 5
  },
  {
    name: "BALENCIAGA EBAY ZIP UP",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$37",
    image: "https://img.alicdn.com/bao/uploaded/i4/3550899246/O1CN01tVBTxl2IAj3yGdZey_!!3550899246.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D895618734663",
    linkUsfans: "https://usfans.com/product/2/98e7jDvByldnigDZWRifWCoNTU8zirmQHsLeeRNAJ_hyTRAKL7H1bQ?ref=TX9V9N",
    tag: "APEXMADE",
    rating: 5
  },
  {
    name: "BALENCIAGA FUR ZIP UP",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$56",
    image: "https://assets.allchinabuysheets.com/665f4b5bc53ebfd135d04b40/69273032577f2ab88a1b263b_6925d65b0f585962b0b359df_561506090_2228718664283514_9131020294079013372_n-removebg-preview.webp",
    linkKakobuy: "https://ikako.vip/dzwbm",
    linkUsfans: "https://usfans.com/product/2/mhTCFDtTJv55cjynKTiQWnkSNMha_By5yquxORkrWS3hxYtlQdolig?ref=TX9V9N",
    tag: "APEXMADE",
    rating: 5
  },
  {
    name: "BUDGET HELLSTAR HOODIES",
    category: "Hoodies",
    price: "$29",
    image: "https://img.alicdn.com/bao/uploaded/i4/2217139011106/O1CN01Nj651l1K2b1lhXqjp_!!2217139011106.jpg",
    linkKakobuy: "https://ikako.vip/zb326",
    linkUsfans: "https://usfans.com/product/2/elamzV5ZEd0LqbNK3QWDzL6OOrXJgzW9tHilzj0Fj22uyCCOrPjo0A?ref=TX9V9N",
    tag: "RANDOM BATCH",
    rating: 5
  },
  {
    name: "JORDAN 11 (A LOT OF CW)",
    category: "Shoes",
    price: "$71 - $77",
    image: "https://si.geilicdn.com/wdseller1505219366-3bf100000194c160da770a210349_960_961.jpg",
    linkKakobuy: "https://ikako.vip/ba8ym",
    linkUsfans: "https://usfans.com/product/3/7564030699?ref=TX9V9N",
    tag: "LJR",
    rating: 5
  },
  {
    name: "DUNK'S",
    category: "Shoes",
    price: "$37 - $55",
    image: "https://si.geilicdn.com/wdseller1845163825-66b8000001903fab445a0a2303ee_1080_1080.jpg",
    linkKakobuy: "https://ikako.vip/my7mt",
    linkUsfans: "https://usfans.com/product/3/7614451240?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "DUNK'S",
    category: "Shoes",
    price: "$26 - $56",
    image: "https://si.geilicdn.com/open1850717273-1234478995-35c90000018f485757ce0a210298_1268_1268.jpg",
    linkKakobuy: "https://ikako.vip/cyv6p",
    linkUsfans: "https://usfans.com/product/3/7611445385?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "DUNK'S",
    category: "Shoes",
    price: "$41 - $56",
    image: "https://si.geilicdn.com/pcitem901759954358-72e3000001880535e0400a20e2c5_1170_1161.jpg",
    linkKakobuy: "https://ikako.vip/d9bkx",
    linkUsfans: "https://usfans.com/product/3/7614131537?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Off-White Out Of Office",
    category: "Shoes",
    price: "$49.2",
    image: "https://si.geilicdn.com/wdseller2007014970-79a70000019c0b1721340a2304aa_800_800.jpg",
    linkKakobuy: "https://ikako.vip/465v6",
    linkUsfans: "https://usfans.com/product/3/7614176437?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Off-White Be Right Back",
    category: "Shoes",
    price: "$47.67",
    image: "https://si.geilicdn.com/pcitem901805158979-0def00000190cd230fec0a239646_1080_1080.jpg",
    linkKakobuy: "https://ikako.vip/82zya",
    linkUsfans: "https://usfans.com/product/3/7614234423?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Off - White Sneakers",
    category: "Shoes",
    price: "$54-57$",
    image: "https://si.geilicdn.com/open338847680-1234478995-594a00000183665a29f20a22d58f_2560_2560.jpg",
    linkKakobuy: "https://ikako.vip/uq5q5",
    linkUsfans: "https://usfans.com/product/3/5566288946?ref=TX9V9N",
    tag: "TOP/OWF",
    rating: 5
  },
  {
    name: "YEEZY SLIDE",
    category: "Shoes",
    subcategory: "slides",
    price: "$18.63",
    image: "https://si.geilicdn.com/open1733523732-1234478995-3ea90000019379c005df0a8133b5_960_961.jpg",
    linkKakobuy: "https://ikako.vip/mqtj6",
    linkUsfans: "https://usfans.com/product/3/7780610003?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "YEEZY FOAM RUNNER",
    category: "Shoes",
    subcategory: "slides",
    price: "$21.73",
    image: "https://si.geilicdn.com/open1733523732-1234478995-06e9000001937481b6330a8133b5_2560_2504.jpg",
    linkKakobuy: "https://ikako.vip/vbznk",
    linkUsfans: "https://usfans.com/product/3/7565932674?ref=TX9V9N",
    tag: "LW = BEST",
    rating: 5
  },
  {
    name: "YEEZY 350",
    category: "Shoes",
    price: "$63",
    image: "./items/yeezy350.webp",
    linkKakobuy: "https://ikako.vip/gjsvt",
    linkUsfans: "https://usfans.com/product/3/7436863807?ref=TX9V9N",
    tag: "LW = BEST",
    rating: 5
  },
  {
    name: "YEEZY 500",
    category: "Shoes",
    price: "$62",
    image: "https://si.geilicdn.com/pcitem1437660918-07cf00000178b8495aca0a217216_4032_4030.jpg",
    linkKakobuy: "https://ikako.vip/quc5s",
    linkUsfans: "https://usfans.com/product/3/7363285902?ref=TX9V9N",
    tag: "LW",
    rating: 5
  },
  {
    name: "YEEZY 700 V2",
    category: "Shoes",
    price: "$59",
    image: "https://si.geilicdn.com/open1773336045-1234478995-552800000195f0f5d5c30aa0834c_1122_1122.jpg",
    linkKakobuy: "https://ikako.vip/xzgyc",
    linkUsfans: "https://usfans.com/product/3/7438739618?ref=TX9V9N",
    tag: "LW = BEST",
    rating: 5
  },
  {
    name: "RICK OWENS MEGA BUMPERS",
    category: "Shoes",
    price: "$119.09",
    image: "https://img.alicdn.com/bao/uploaded/i4/2073165527/O1CN01npjSp81qhQ9eM137S_!!2073165527.heic",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D989070127428",
    linkUsfans: "https://usfans.com/product/2/DF0PGm3QR6DWiSxaKyNew5UxYufZTMb4BWBmpiEGU0l8HHw7vPYPFQ?ref=TX9V9N",
    tag: "ROK (BEST)",
    rating: 5
  },
  {
    name: "RICK OWENS GEOBASKETS",
    category: "Shoes",
    price: "$102",
    image: "https://img.alicdn.com/bao/uploaded/i3/2073165527/O1CN01gjVVAR1qhPwO82u0k_!!2073165527.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D742989586219",
    linkUsfans: "https://usfans.com/product/2/-ZWxKiXvSgD1qnKgDdTg-Du9nShVgutUi1cfbjxYg1nr1wbQttij9Q?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "CHANEL RUNNER",
    category: "Shoes",
    price: "$86.35",
    image: "https://si.geilicdn.com/wdseller1725607234-3b8c0000019d079ef8480a20e2c5_1277_1640.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7714763378&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7714763378?ref=TX9V9N",
    tag: "BEST (ZZZTOP)",
    rating: 5
  },
  {
    name: "PHILIP PLEIN THUNDER HI-TOP RANDOM BATCH",
    category: "Shoes",
    price: "$76.55",
    image: "https://img.alicdn.com/bao/uploaded/i2/2212485637805/O1CN01MuaF1d27WkCqD1x3H_!!2212485637805.jpg",
    linkKakobuy: "https://ikako.vip/exqp5",
    linkUsfans: "https://usfans.com/product/2/758883089071?ref=TX9V9N",
    tag: "RANDOM BATCH",
    rating: 5
  },
  {
    name: "MARGIELA FUTURE",
    category: "Shoes",
    price: "$98.73",
    image: "https://si.geilicdn.com/wdseller901910887734-29320000019b653808960a23038e_1290_1290.jpg",
    linkKakobuy: "https://ikako.vip/fkxmb",
    linkUsfans: "https://usfans.com/product/3/7337653369?ref=TX9V9N",
    tag: "ANON",
    rating: 5
  },
  {
    name: "MAISON MIHARA",
    category: "Shoes",
    price: "$30",
    image: "https://si.geilicdn.com/pcitem1845163825-26ec00000195499ce70d0a20e273_1440_1440.jpg?w=400&h=400",
    linkKakobuy: "https://ikako.vip/qnv7v",
    linkUsfans: "https://usfans.com/product/3/7614479136?ref=TX9V9N",
    tag: "Z",
    rating: 5
  },
  {
    name: "MARGIELA GATS",
    category: "Shoes",
    price: "$64.13",
    image: "https://images.stockx.com/images/Maison-Margiela-Replica-Dark-Wash-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1738193358",
    linkKakobuy: "https://ikako.vip/4jdjd",
    linkUsfans: "https://usfans.com/product/2/1027814116602?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "TIMBERLAND X BAPE",
    category: "Shoes",
    price: "$52",
    image: "https://img.alicdn.com/bao/uploaded/i4/905145255/O1CN01UfZoda1ogq2kKnMwc_!!905145255.jpg",
    tag: "BEST",
    rating: 5
  },
  {
    name: "TIMBERLAND",
    category: "Shoes",
    price: "$58",
    image: "https://si.geilicdn.com/wdseller1268847658-5e0f00000187c5f8dc6a0a20e7c7-unadjust_1170_1170.gif",
    linkKakobuy: "https://ikako.vip/m988f",
    linkUsfans: "https://usfans.com/product/3/6230413247?ref=TX9V9N",
    tag: "GZ = BEST",
    rating: 5
  },
  {
    name: "ADIDAS SAMBA/GAZELLE/SPEZIAL",
    category: "Shoes",
    price: "$26.66",
    image: "https://si.geilicdn.com/wdseller1268847658-130d0000019c1e813cbb0a210256_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1268847658.v.weidian.com%2Fitem.html%3FitemID%3D7684300655&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7684300655?ref=TX9V9N",
    tag: "S2",
    rating: 5
  },
  {
    name: "ADIDAS SAMBA",
    category: "Shoes",
    price: "$20.06",
    image: "https://si.geilicdn.com/weidian1744790155-01e80000018b473df5600a231273_1080_810.jpg",
    linkKakobuy: "https://ikako.vip/cfec3",
    linkUsfans: "https://usfans.com/product/3/6735844511?ref=TX9V9N",
    tag: "VT",
    rating: 5
  },
  {
    name: "ADIDAS CAMPUS",
    category: "Shoes",
    price: "$25.08",
    image: "https://si.geilicdn.com/wdseller1541848429-5fdb000001869d59ac360a22d246_1284_1284.jpg",
    linkKakobuy: "https://ikako.vip/ydzgh",
    linkUsfans: "https://usfans.com/product/3/6104895106?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NEW BALANCE 530",
    category: "Shoes",
    price: "$43.88",
    image: "https://si.geilicdn.com/pcitem1854263096-7b1e00000195dd73e3850a20e2c5_1200_1200.jpg",
    linkKakobuy: "https://ikako.vip/5azyb",
    linkUsfans: "https://usfans.com/product/3/7435542236?ref=TX9V9N",
    tag: "M",
    rating: 5
  },
  {
    name: "NEW BALANCE 990",
    category: "Shoes",
    price: "$41",
    image: "https://si.geilicdn.com/pcitem901870080011-39bf00000197227e34340a23047e_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/r2d6r",
    linkUsfans: "https://usfans.com/product/3/7611411555?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "NEW BALANCE 990",
    category: "Shoes",
    price: "$41",
    image: "https://si.geilicdn.com/pcitem901870080011-39bf00000197227e34340a23047e_1440_1440.jpg",
    linkUsfans: "https://usfans.com/product/3/7611411555?ref=TX9V9N",
    tag: "ZC",
    rating: 5
  },
  {
    name: "NEW BALANCE 9060",
    category: "Shoes",
    price: "$29",
    image: "https://si.geilicdn.com/pcitem901870080011-0f5900000197ccd442460a23041a_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/m75qc",
    linkUsfans: "https://usfans.com/product/3/7611481057?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "NEW BALANCE 1906",
    category: "Shoes",
    price: "$31",
    image: "https://si.geilicdn.com/wdseller1558770107-683f0000018f7d842c330a230417_1742_1739.jpg",
    linkKakobuy: "https://ikako.vip/f2988",
    linkUsfans: "https://usfans.com/product/3/7239672992?ref=TX9V9N",
    tag: "RANDOM BATCH",
    rating: 3.5
  },
  {
    name: "NEW BALANCE 2002",
    category: "Shoes",
    price: "$40-43",
    image: "https://si.geilicdn.com/wdseller901559461514-266c00000180deef08dd0a8134f0_1284_1285.jpg",
    linkKakobuy: "https://ikako.vip/89pb2",
    linkUsfans: "https://usfans.com/product/3/7616064965?ref=TX9V9N",
    tag: "ZC/M",
    rating: 5
  },
  {
    name: "LANVIN LEATHER CURB",
    category: "Shoes",
    price: "$75",
    image: "./items/lanvin.webp",
    linkKakobuy: "https://ikako.vip/8a84f",
    linkUsfans: "https://usfans.com/product/3/7617138156?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "LV TRAINER",
    category: "Shoes",
    price: "$76",
    image: "https://si.geilicdn.com/pcitem1710010242-1de500000198412384980a230115_1840_1840.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7614250357%3Fref%3Darchivee",
    linkUsfans: "https://usfans.com/product/3/7614250357?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "LV SKATE",
    category: "Shoes",
    price: "$72",
    image: "https://si.geilicdn.com/weidian1710010242-62d800000188ac29f0b60a231179_1496_1496.jpg",
    linkKakobuy: "https://ikako.vip/eqwhz",
    linkUsfans: "https://usfans.com/product/3/6386513161?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "UGG",
    category: "Shoes",
    price: "$26 - $40",
    image: "https://si.geilicdn.com/pcitem901870080011-25c6000001990c6cb29b0a20e7c7_1080_1080.jpg",
    linkKakobuy: "https://ikako.vip/2eqst",
    linkUsfans: "https://usfans.com/product/3/7615231442?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ASICS GEL KAYANO 14",
    category: "Shoes",
    price: "$37.61",
    image: "https://si.geilicdn.com/wdseller1845163825-6813000001930325d8200a8134f0_1179_1179.jpg",
    linkKakobuy: "https://ikako.vip/m2avv",
    linkUsfans: "https://usfans.com/product/3/7614280923?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ASICS GEL NYC",
    category: "Shoes",
    price: "$36",
    image: "https://si.geilicdn.com/pcitem1845163825-774f000001988d52d82f0a81347d_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/k99a6",
    linkUsfans: "https://usfans.com/product/3/7614453260?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "NUMERIS",
    category: "Shoes",
    price: "$60 ",
    image: "https://si.geilicdn.com/pcitem1809160355-344300000197e7a863740a20e273_4279_4376.jpg",
    linkKakobuy: "https://ikako.vip/7dpc7s",
    linkUsfans: "https://usfans.com/product/3/7550731290?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "BALENCIAGA RUNNER 7.0",
    category: "Shoes",
    price: "$69",
    image: "https://si.geilicdn.com/wdseller1268847658-287900000187c2f2271f0a20e273-unadjust_1170_1170.gif",
    linkKakobuy: "https://ikako.vip/5hmve",
    linkUsfans: "https://usfans.com/product/3/6223355835?ref=TX9V9N",
    tag: "XA = BEST",
    rating: 5
  },
  {
    name: "BALENCIAGA TRACK 2.0",
    category: "Shoes",
    price: "$75",
    image: "https://si.geilicdn.com/open1268847658-1234478995-1b7200000196303502cc0a23b4de_769_767.jpg",
    linkKakobuy: "https://ikako.vip/6278e",
    linkUsfans: "https://usfans.com/product/3/7447859512?ref=TX9V9N",
    tag: "VG = BEST",
    rating: 5
  },
  {
    name: "BALENCIAGA TRACK",
    category: "Shoes",
    price: "$60",
    image: "https://si.geilicdn.com/wdseller1268847658-37100000018adde9cc270a20e273-unadjust_1170_1170.gif",
    linkKakobuy: "https://ikako.vip/xqj28",
    linkUsfans: "https://usfans.com/product/3/6665205608?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "BALENCIAGA TRACK LED",
    category: "Shoes",
    price: "$76 ",
    image: "https://si.geilicdn.com/wdseller1268847658-38100000018adde920f70a23034c_1170_1170.jpg",
    linkKakobuy: "https://ikako.vip/57u8s",
    linkUsfans: "https://usfans.com/product/3/6664103067?ref=TX9V9N",
    tag: "VG",
    rating: 4
  },
  {
    name: "HYSTERIC GLAMOUR STRAWBERRY HOODIE",
    category: "Hoodies",
    price: "$58",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01fFyu291RR3c2VDKOd~hdr~_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D962214060243",
    linkUsfans: "https://usfans.com/product/2/Ibb3iXqTkOjNghc0fpeSPfsFA569ipONBDz2h4zcqadkUyHMYnKK9w?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR HEADACHE HOODIE",
    category: "Hoodies",
    price: "$40",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01z6bJYX1FEti8NG0Fq_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D994038198668",
    linkUsfans: "https://usfans.com/product/2/DHA_kAYvmBQ0v9MpFko_G7Ze5Mz6LdFN4SbTB3XQnZnM0IkHdrBOEA?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "SP5DER PINK HOODIE",
    category: "Hoodies",
    price: "$42",
    image: "https://img.alicdn.com/bao/uploaded/i1/2219813327674/O1CN01kBCXn826YkT4irGlc_!!2219813327674.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D929834666023&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/ki1YiW7SZrSejX9nMWVoHLFh5AKIsa4MFTbiR7aILHe1yHrOU3KFOQ?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "SP5DER RHINESTONE HOODIE",
    category: "Hoodies",
    price: "$45",
    image: "https://img.alicdn.com/bao/uploaded/i1/2219813327674/O1CN01azRhoa26YkVqZGFgm_!!2219813327674.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D992372979833&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/e953fpsJiJAyUNHIBHgpWkanrFYg-pFRewkt_FqoAjNnl6V-iO1AsA?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "CHROME HEARTS HOODIE",
    category: "Hoodies",
    price: "$43",
    image: "https://media-photos.depop.com/b1/34953571/1405202588_a0646994b5d14e8fa6d6d03bba9c6d9f/P0.jpg",
    linkKakobuy: "https://ikako.vip/2pm5s",
    linkUsfans: "https://usfans.com/product/3/7577183147?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "RICK OWENS HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$41",
    image: "https://img.alicdn.com/bao/uploaded/i1/62314016/O1CN01e9pAON1fXNjKDiAAl_!!62314016.jpg",
    linkKakobuy: "https://ikako.vip/9nekn",
    linkUsfans: "https://usfans.com/product/2/wZmxRzbyBtKvSOlC675RAnH51wwsKO4NrJhzw4KeP3AG2ZTz1EK8hQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RICK OWENS WIZARD HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$41",
    image: "https://img.alicdn.com/bao/uploaded/i4/62314016/O1CN01acQlrm1fXNTge4elY_!!62314016.jpg",
    linkKakobuy: "https://ikako.vip/7a3v6",
    linkUsfans: "https://usfans.com/product/2/JeG1kP8TjnRhYASM6S7qJ_38h03289uo1_AHO7dvTwMwFYjXYSqEkw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RICK OWENS SUBHUMAN HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$39",
    image: "https://img.alicdn.com/bao/uploaded/i3/62314016/O1CN01OVNA0I1fXNf0akPcv_!!62314016.jpg",
    linkKakobuy: "https://ikako.vip/ghbm5",
    linkUsfans: "https://usfans.com/product/2/622741344038?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DIOR HOMME SS07 BRUCE LEE HOODIE",
    category: "Hoodies",
    price: "$34",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/25/987caa4325a3033d07db37d9cdca1547.jpg",
    linkKakobuy: "https://ikako.vip/k9crx",
    linkUsfans: "https://usfans.com/product/2/qnb-XXW4cK3El4BuCLwzKvJ-l59UBJNu45efToR-GxxA1G_c0cMU_a8?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VETEMENTS SEXUAL FANTASIES",
    category: "Hoodies",
    price: "$58",
    image: "https://img.alicdn.com/bao/uploaded/i4/3822597683/O1CN014fPBij26cs22QmStU_!!3822597683.jpg",
    linkKakobuy: "https://ikako.vip/8c7vs",
    linkUsfans: "https://usfans.com/product/2/iG4WsrA86V3C53gym-OjKjuzItHnpyWxKc805Q-gpLUWKHoOupWGFA?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS MTB HOODIE",
    category: "Hoodies",
    price: "$59",
    image: "https://img.alicdn.com/bao/uploaded/i4/3822597683/O1CN01Yhu5J226cs1sovJJR_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D851411609247",
    linkUsfans: "https://usfans.com/product/2/FXvESTvpGm9IMNmcsRoypaOPzSjUot6EoIa7rsBP2xJ3BFm1CTjG7A?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS ELEVEN INCH GUN CLUB GRAY",
    category: "Hoodies",
    price: "$59",
    image: "https://img.alicdn.com/bao/uploaded/i2/3822597683/O1CN01UPBPBu26crxz53r1G_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D757458682100",
    linkUsfans: "https://usfans.com/product/2/2Gp7vnFOQqc8Ej4m71cYkEAB_UiSTOgxQELYQZ7WPRpDeUmr6q__ng?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS ELEVEN INCH GUN CLUB BLACK",
    category: "Hoodies",
    price: "$59",
    image: "https://img.alicdn.com/bao/uploaded/i2/3822597683/O1CN01pGP7R726cs20IAU16_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D847058966068",
    linkUsfans: "https://usfans.com/product/2/cm-xLq4zkEsdgBfvm3IxZ4_ZzMzRLoIctjduXBuoDWvFtErpJlUpkw?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "HELLSTAR BRAINWASHED PINK HOODIE",
    category: "Hoodies",
    price: "$66",
    image: "https://images.stockx.com/images/Hellstar-Brainwashed-With-Brain-Hoodie-Pink.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1692432898",
    linkKakobuy: "https://ikako.vip/26z7v",
    linkUsfans: "https://usfans.com/product/2/uTkMno85btBviEHpdAKEu1Jfn4gKB8Ysg3r7lNs568oiyhs8vczk8A?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "360GSM BLANK HOODIE",
    category: "Hoodies",
    price: "$25",
    image: "https://img.alicdn.com/bao/uploaded/i1/808386976/O1CN01Z31Ese21P44B6wCSa_!!808386976.jpg",
    linkKakobuy: "https://ikako.vip/jdar4",
    linkUsfans: "https://usfans.com/product/2/4t2FJOCsLhUl62wkx9KHeF0FjjCLu8rAd0GzXAez4YV28cwgW8KNFV8?ref=TX9V9N",
    tag: "UNIONKINGDOM",
    rating: 5
  },
  {
    name: "480GSM BLANK HOODIE",
    category: "Hoodies",
    price: "$34",
    image: "https://img.alicdn.com/bao/uploaded/i4/808386976/O1CN01xJiAAp21P44PkivwB_!!808386976.jpg",
    linkKakobuy: "https://ikako.vip/d65q6",
    linkUsfans: "https://usfans.com/product/2/Lpg8uBi7gtEebCyH4ZgwPkvsSE6gTMq1qNcQ6LJQnQZ5GE450iSntBk?ref=TX9V9N",
    tag: "UNIONKINGDOM",
    rating: 5
  },
  {
    name: "630GSM BLANK HOODIE",
    category: "Hoodies",
    price: "$37",
    image: "https://img.alicdn.com/bao/uploaded/i3/808386976/O1CN01yn8oxv21P3z1hfHon_!!808386976.jpg",
    linkKakobuy: "https://ikako.vip/v8tnp",
    linkUsfans: "https://usfans.com/product/2/6k3b37ZxSnLsWV0xmVZAKLMjaHGeoSDO9UYUefsJA96OJY1QyiRrrA?ref=TX9V9N",
    tag: "UNIONKINGDOM",
    rating: 5
  },
  {
    name: "AKIMBO WHITE HOODIE",
    category: "Hoodies",
    price: "$29",
    image: "https://si.geilicdn.com/wdseller1746487736-199f00000199e306c9f50a23041a_1179_1179.jpg",
    linkKakobuy: "https://ikako.vip/ph9jr",
    linkUsfans: "https://usfans.com/product/3/7573186226?ref=TX9V9N",
    tag: "HOTDOG",
    rating: 5
  },
  {
    name: "RAF SIMONS NEW ORDER HOODIE",
    category: "Hoodies",
    price: "$75",
    image: "https://img.alicdn.com/bao/uploaded/i3/2200736549757/O1CN01fQtofd2LwlX2BV5UF_!!2200736549757.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1013935249594",
    linkUsfans: "https://usfans.com/product/2/9XYHhb5BezRggnGza6yJw1Q1Pslbpm362Y9-xXrtac4s6YnjviDLlFE?ref=TX9V9N",
    tag: "MADEBYSWAG",
    rating: 5
  },
  {
    name: "RAF SIMONS ROOTS HOODIE",
    category: "Hoodies",
    price: "$75",
    image: "http://img.alicdn.com/imgextra/i3/2200736549757/O1CN01C04sop2LwlX7Dmw5p_!!2200736549757.jpg",
    linkKakobuy: "https://ikako.vip/68ntw",
    linkUsfans: "https://usfans.com/product/2/GE-TxggWXoR8E9R-oIkmjnOt6RtMOkygO5k1ij8Zruj4_0VKGsUj3b4?ref=TX9V9N",
    tag: "MADEBYSWAG",
    rating: 5
  },
  {
    name: "PEACE IN WAR CHERRY BLOSSOM HOODIE",
    category: "Hoodies",
    price: "$31",
    image: "https://si.geilicdn.com/wdseller1995625455-017a0000019b0db3cdb80a2303ea_1290_1720.jpg",
    linkKakobuy: "https://ikako.vip/9ngyc",
    linkUsfans: "https://usfans.com/product/3/7630589589?ref=TX9V9N",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "PEACE IN WAR FUCK THE INDUSTRY HOODIE",
    category: "Hoodies",
    price: "$32.76",
    image: "https://si.geilicdn.com/wdseller1995625455-03d40000019b0db7d7b00a2102b1_1290_1720.jpg",
    linkKakobuy: "https://ikako.vip/kassc",
    linkUsfans: "https://usfans.com/product/3/7633602044?ref=TX9V9N",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "PEACE IN WAR WINTER WAR HOODIE",
    category: "Hoodies",
    price: "$32.6",
    image: "https://si.geilicdn.com/wdseller1995625455-5b8a0000019b5e45a2bb0a2395e9_1290_1720.jpg",
    linkKakobuy: "https://ikako.vip/pjby8",
    linkUsfans: "https://usfans.com/product/3/7644491945?ref=TX9V9N",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "PEACE IN WAR SWEDEN HOODIE",
    category: "Hoodies",
    price: "$31.03",
    image: "https://si.geilicdn.com/wdseller1995625455-4a6200000199b48e9dbe0a2301f1_1290_1720.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7567731360%26wfr%3Dc&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7567731360?ref=TX9V9N",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "BURBERRY GREY HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$50.93",
    image: "./items/bgr.webp",
    linkKakobuy: "https://ikako.vip/s7kpd",
    linkUsfans: "https://usfans.com/product/3/7638068345?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "SUPREME X BURBERRY",
    category: "Hoodies",
    price: "$48.27",
    image: "./items/supremexburberry.webp",
    linkKakobuy: "https://ikako.vip/vnfeq",
    linkUsfans: "https://usfans.com/product/3/7638048551?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "BURBERRY ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$50.93",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202512/25/7c0d044a539812b3b2d5eb77a7f0addc.jpg",
    linkKakobuy: "https://ikako.vip/zjmxnf",
    linkUsfans: "https://usfans.com/product/3/7578098348?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "ESSENTIALS X NBA HOODIE",
    category: "Hoodies",
    price: "$24.29",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/11/b02c219556fa4b16065c111d9828b494.jpg",
    linkKakobuy: "https://ikako.vip/tgsvs",
    linkUsfans: "https://usfans.com/product/1/983505698307?ref=TX9V9N",
    tag: "YISHAN",
    rating: 3
  },
  {
    name: "RALPH LAUREN ZIPPER HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$27.54",
    image: "https://si.geilicdn.com/open1831762514-252808396-13a1000001935930c3280aa08290_1239_1241.jpg",
    linkKakobuy: "https://ikako.vip/rfy5a",
    linkUsfans: "https://usfans.com/product/3/7597038790?ref=TX9V9N",
    tag: "NEWDP",
    rating: 4
  },
  {
    name: "BROKEN PLANET NOT FROM HERE ",
    category: "Hoodies",
    price: "$32.76",
    image: "https://si.geilicdn.com/wdseller1746487736-7f870000019ae9e68b210a21146b_1179_1179.jpg",
    linkKakobuy: "https://ikako.vip/sprp4",
    linkUsfans: "https://usfans.com/product/3/7627920146?ref=TX9V9N",
    tag: "HOTDOG",
    rating: 5
  },
  {
    name: "BROKEN PLANET MOON PHASE",
    category: "Hoodies",
    price: "$32.76",
    image: "https://si.geilicdn.com/wdseller1746487736-2220000001956987605d0a23041a_1170_1170.jpg",
    linkKakobuy: "https://ikako.vip/9q9e8",
    linkUsfans: "https://usfans.com/product/3/7409966155?ref=TX9V9N",
    tag: "HOTDOG",
    rating: 5
  },
  {
    name: "SYNA HOODIE",
    category: "Hoodies",
    price: "$25.81",
    image: "https://si.geilicdn.com/wdseller1274221412-6c8b0000019170bc30be0a2393d9_1284_1284.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7261685985%26wfr%3Dc&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7261685985?ref=TX9V9N",
    tag: "HOTDOG",
    rating: 5
  },
  {
    name: "I LOVE SYNA HOODIE",
    category: "Hoodies",
    price: "$31",
    image: "https://si.geilicdn.com/wdseller1274221412-15d2000001976435d3200a22d58f_1284_1284.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7491890348%26wfr%3Dc&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7491890348?ref=TX9V9N",
    tag: "HOTDOG",
    rating: 5
  },
  {
    name: "SUPREME X MM6",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$62.72",
    image: "https://images.stockx.com/images/Supreme-MM6-Maison-Margiela-Zip-Up-Hooded-Sweatshirt-Black.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1744142786",
    linkKakobuy: "https://ikako.vip/t64fj",
    linkUsfans: "https://usfans.com/product/2/QmEPaczHxIeZ8HJl2u8O3C7gfONkHYFE1jJJxOS2UOPR8iXIUI3wMg?ref=TX9V9N",
    tag: "MVT",
    rating: 5
  },
  {
    name: "MERTRA HOODIE",
    category: "Hoodies",
    price: "$36",
    image: "https://si.geilicdn.com/wdseller1940384309-770900000199d2b5e7b60a230449_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1739784557.v.weidian.com%2Fitem.html%3FitemID%3D7569423015&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7569423015?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA X UMBRO HOODIE",
    category: "Hoodies",
    price: "$36",
    image: "./items/mertraxumbro.webp",
    linkKakobuy: "https://ikako.vip/faqpu",
    linkUsfans: "https://usfans.com/product/3/7626932092?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "ERD MULHOLLAND T-SHIRT",
    category: "Tshirts",
    price: "$25.7",
    image: "https://img.alicdn.com/bao/uploaded/i1/3550899246/O1CN01A49ALr2IAj5LKXF92_!!3550899246.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D933818787049",
    linkUsfans: "https://usfans.com/product/2/YN13otSw9mwwlldeYFW1yPAfYjn04dFTNdLRBA-LcVlcWVI-o5t53Q?ref=TX9V9N",
    tag: "APEXMADE",
    rating: 5
  },
  {
    name: "ERD T-SHIRT",
    category: "Tshirts",
    price: "$20.22",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202602/5/8fa95a38b94c6c65549b40660032db9b.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7491984689&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7491984689?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 4
  },
  {
    name: "ERD CHRISTINA T-SHIRT",
    category: "Tshirts",
    price: "$19.12",
    image: "https://img.alicdn.com/bao/uploaded/i2/2214656006513/O1CN011G8Otv1xz0blTvUkr_!!2214656006513.jpg",
    linkUsfans: "https://usfans.com/product/2/887414307607?ref=TX9V9N",
    tag: "K8",
    rating: 5
  },
  {
    name: "CHROME HEARTS T-SHIRT",
    category: "Tshirts",
    price: "$28",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/18/7614d9903500303cd30469a9e0e7717a.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7506477680&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7506477680?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "CHROME HEARTS T-SHIRT",
    category: "Tshirts",
    price: "$28.05",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/14/289102da081ca2571c46a84d1f82aad8.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7504593741&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7504593741?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "CHROME HEARTS T-SHIRT",
    category: "Tshirts",
    price: "$28.05",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202509/15/e312e36ff34100469743281690df01d0.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7505571487&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7505571487?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "NUMBER NINE SOVC TEE WASHED (LMYER)",
    category: "Tshirts",
    price: "$20.79",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01B0RHgZ1FEtc0ZsHLP_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D850232694076",
    linkUsfans: "https://usfans.com/product/2/CA0Fv5F1bCHSG1vd_YrV_W5ABfwbevmPQNPHL85L4PdZqVpq3NzOMQ?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "UNDERCOVER TEE",
    category: "Tshirts",
    price: "$10",
    image: "https://img.alicdn.com/bao/uploaded/i2/2217964616975/O1CN01F56UB321ObbEM5ji2~crop,338,0,1899,2532~_!!2217964616975.jpg",
    linkKakobuy: "https://ikako.vip/drx57",
    linkUsfans: "https://usfans.com/product/2/gOIcF5l50TMPV6IZvZd1jgCf3jRvyrt-5yDOMACkDr4uXYo7Mfd14g?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "UNDERCOVER KLAUS TEE",
    category: "Tshirts",
    price: "$20.57",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01FxjFJU1FEtW2R4hRn_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/rwawv",
    linkUsfans: "https://usfans.com/product/2/AkG283hve_CA7SYXcoWjUq1oXj5XPO5sMTfQNdvnmqHTg_dN-hsttw?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "UNDERCOVER GURUGURU",
    category: "Tshirts",
    price: "$15.87",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01bCYjdF1FEtVrAiEHL_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D645671108769",
    linkUsfans: "https://usfans.com/product/2/nsBFyYzhRuI2EGOv5U7rMoK-0YivXjIlSSqUm_LOwUTMZL7MrtPshA?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "GOTHAM TEE",
    category: "Tshirts",
    price: "$20.87",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01Mh3Dpd1FEtc2vVoCn_!!2943390456.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D850109331994&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/qxtn_X79Jp3XRP1swR1jV5B19QzQ-mCUkn24w8YucqPuSBFQXCkMuQ?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "NUMBER NINE KURT TEE",
    category: "Tshirts",
    price: "$14.29",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01Fs4sxm1FEtb1nSbQO_!!2943390456.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D834164734264&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/vABRrAAFL5qr-TI6uPmLyUJ-qqX1ggtAT27mqr_NNQIJcCaeAMTK7w?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "GIVENCHY T-SHIRT",
    category: "Tshirts",
    price: "$28",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202507/30/d9ad15c50bafde4199670bd8167141c3.jpg",
    linkKakobuy: "https://ikako.vip/rbfcm",
    linkUsfans: "https://usfans.com/product/3/7400847823?ref=TX9V9N",
    tag: "BACKSTUDIO",
    rating: 5
  },
  {
    name: "ESSENTIALS T-SHIRTS",
    category: "Tshirts",
    price: "$20.63",
    image: "https://img.alicdn.com/bao/uploaded/i4/2219953490549/O1CN01Yvv4p51FvUWKVHMx9_!!2219953490549.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D962636024464&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/pmpBYenK9Yyjw1aJZ-JHETrhAceVfyJnQD_HP33FmPoTTCodxt398Q?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "ESSENTIALS T-SHIRTS",
    category: "Tshirts",
    price: "$20.86",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/21/5000a6f78c898bdf535f4cbcb730065e.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D962039057752&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/6dqnmp_tRUBxF3tIGS7H15oBqXVsq42ptbIAMIdGMp6SIQ70o4ShHg?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "ESSENTIALS T-SHIRTS (BUDGET BATCH)",
    category: "Tshirts",
    price: "$8.59",
    image: "https://img.alicdn.com/bao/uploaded/i1/2075710764/O1CN01TmCj9b1HVxKvJL8ZN_!!2075710764.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fcnfans.com%2Fproduct%2F%3Fshop_type%3Dtaobao%26id%3D668913880734&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/z-xIj5PvXuDKQiNkqGciLvtibUiIbl9LdM65K71uZ4vjZmt5veOFqQ?ref=TX9V9N",
    tag: "BUDGET",
    rating: 3
  },
  {
    name: "RALPH LAUREN T-SHIRTS",
    category: "Tshirts",
    price: "$12.38",
    image: "https://si.geilicdn.com/open1831762514-252808396-37160000019359434ee50aa0834c_978_1024.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1852083541.v.weidian.com%2Fitem.html%3FitemID%3D7596975464%26spider_token%3D4592&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7596975464?ref=TX9V9N",
    tag: "NEWDP",
    rating: 5
  },
  {
    name: "RALPH LAUREN POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$20.22",
    image: "https://si.geilicdn.com/wdseller1595179932-06af0000019759d8e5370a230115_1170_1170.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1852083541.v.weidian.com%2Fitem.html%3FitemID%3D7595170179&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7595170179?ref=TX9V9N",
    tag: "NEWDP",
    rating: 5
  },
  {
    name: "VETEMENTS INTERPOL TEE",
    category: "Tshirts",
    price: "$32.76",
    image: "https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i4/3410334215/O1CN01z6vrDX1h0WOiAv5WA_!!3410334215.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D824732030088",
    tag: "MVT",
    rating: 5
  },
  {
    name: "SYNA WORLD PLAYBOY T-SHIRT",
    category: "Tshirts",
    price: "$12",
    image: "https://img.alicdn.com/bao/uploaded/i2/2200616171702/O1CN018kCAEI1ORZ4zgd6WC_!!2200616171702.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D819278430583&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/m47Aij_jo4Ee_5qWkcA8GgrOn_7TKzbV1x7VIkHfAVkDnHgyRBmY5w?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "SYNA X PSG T-SHIRT",
    category: "Tshirts",
    price: "$12.23",
    image: "https://si.geilicdn.com/wdseller1274221412-3d860000019614d0152a0a2102b1_1284_1284.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1274221412.v.weidian.com%2Fitem.html%3FitemID%3D7443980484&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7443980484?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "SYNA BLACK T-SHIRT",
    category: "Tshirts",
    price: "$12.23",
    image: "https://si.geilicdn.com/wdseller1274221412-6f2900000192fba736a60a230246_1284_1284.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1274221412.v.weidian.com%2Fitem.html%3FitemID%3D7298162199&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7298162199?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "NIKE X STUSSY T-SHIRT",
    category: "Tshirts",
    price: "$14.89",
    image: "https://si.geilicdn.com/open1804138897-1234478995-1839000001900cbb3a7b0a8133b5_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7243919380&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7243919380?ref=TX9V9N",
    tag: "RANDOM BATCH",
    rating: 4
  },
  {
    name: "SP5DER OG WEB V2 GRAY TEE",
    category: "Tshirts",
    price: "$16.06",
    image: "https://img.alicdn.com/bao/uploaded/i3/2219813327674/O1CN013L2ggE26YkUE7zWaG_!!2219813327674.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D931241172963&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/rm8tSTIZiDKwCevWAZ78V8MrPHmaVzmKMYhObPqYWHpU3tywyvQbgw?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "SP5DER X TRAVIS CACTUS JACK",
    category: "Tshirts",
    price: "$16.73",
    image: "https://img.alicdn.com/bao/uploaded/i2/2219813327674/O1CN01UGy4hV26YkT5zYhNU_!!2219813327674.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D930374774167&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/yZRuXHA3o5-L7ObpECJUd8ayJu8mpP-y8pei2iU8I6ka58TZVA-phg?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "SP5DER TEE",
    category: "Tshirts",
    price: "$9.41",
    image: "https://img.alicdn.com/imgextra/i1/2212715957798/O1CN01WlY4l327TXW9PW7at_!!2212715957798.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D823211569627&affcode=archivee",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "CDG TEE",
    category: "Tshirts",
    price: "$20.62",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01vmC0951FEtQNWRf5j_!!2943390456.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D706505282193&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/7_PKj6EHG5XM4vdvxrl0m3DtZVtqYg-hL8DBzg-upfgRBaVON0nz2g?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "CDG PLAY TEE",
    category: "Tshirts",
    price: "$22.93",
    image: "https://img.alicdn.com/bao/uploaded/i3/2220706226099/O1CN01rAsnnL1uvOh82eklG_!!2220706226099.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D974955606875&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/zod8cs298vx0PdfBIVzqXpNntRkZgh2J3YEa8d1AbT2qJO8t7rHWmw?ref=TX9V9N",
    tag: "REPBROS",
    rating: 5
  },
  {
    name: "CDG DOUBLE HEARTS",
    category: "Tshirts",
    price: "$22.5",
    image: "https://img.alicdn.com/bao/uploaded/i2/2220706226099/O1CN01e2HvS31uvOh7Cx4Eo_!!2220706226099.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D976288568920&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/I649BiV8VLosnwor_JLQkap-YYjR4Mxw6kDJgpj0H-i5ZziW0baldA?ref=TX9V9N",
    tag: "REPBROS",
    rating: 5
  },
  {
    name: "CDG PLAY TEES",
    category: "Tshirts",
    price: "$19.46",
    image: "https://img.alicdn.com/bao/uploaded/i4/2220706226099/O1CN019YyHZ01uvOh7HyhDp_!!2220706226099.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D974427059839&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/UlNEe_7V1jUYYMABxfdOo5I_CXzoJsVu54dRgCJaN1f7-mHGhWHcQA?ref=TX9V9N",
    tag: "REPBROS",
    rating: 5
  },
  {
    name: "CDG PLAY TEE",
    category: "Tshirts",
    price: "$22.52",
    image: "https://img.alicdn.com/bao/uploaded/i1/2220706226099/O1CN01F6vyZ21uvOh7iPfPv_!!2220706226099.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D976313608209&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/_ZcMY5C0F-DEfk6SOeQCLi6Da2RR2S_1cSRhINwy7G8ntpSFrtyV0Q?ref=TX9V9N",
    tag: "REPBROS",
    rating: 5
  },
  {
    name: "GALLERY DEPT TSHIRTS (BUDGET)",
    category: "Tshirts",
    price: "$14.15",
    image: "https://img.alicdn.com/bao/uploaded/i2/2217139011106/O1CN01rLyBXN1K2b1ufD22p_!!2217139011106.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D771007293616&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/muYHoVd3zrLlsYwQ2PFGcEFQhxG_M9ky9IIZ9QWnPyERz5xF7Q7Sfw?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "PALM ANGELS TSHIRTS (BUDGET)",
    category: "Tshirts",
    price: "$14.15",
    image: "https://img.alicdn.com/bao/uploaded/i4/2217139011106/O1CN01ImpDF51K2azrRaWIl_!!2217139011106.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D770939300665&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/2a4VDrv-bYLiLPwEdu4c7olb80FNrDkAfb9KlCy9lWIIeFeDkmcBTA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "FORTNITE X BALENCIAGA (RANDOM/BUDGET)",
    category: "Tshirts",
    price: "$31.19",
    image: "https://si.geilicdn.com/wdseller1024195542-7f15000001814d53603a0a22b3e4_1124_1500.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D4980473884&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/4980473884?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "BUDGET BALENCIAGA BAGGY JEANS",
    category: "Pants",
    price: "$21.42",
    image: "./items/budgetbalencijeans.webp",
    linkKakobuy: "https://ikako.vip/an9zs",
    linkUsfans: "https://usfans.com/product/2/IcH3zu11IfAbQFUaYAew0LQ2gCYRKXCblaBow_9NaX0wLMjaxUNw1w?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "BALENCIAGA FLARED JEANS (BUDGET)",
    category: "Pants",
    price: "$25",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214514093/O1CN01iiHQSF1g6dzXIV2Gj_!!2214514093.jpg",
    linkKakobuy: "https://ikako.vip/z6naf",
    linkUsfans: "https://usfans.com/product/2/VLW0kyHNh2w69vShHTH2njS5Bp0fo_AUqpm0w4LjBjsLSE6IU7yu_g?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "BALENCIAGA CUT UP JEANS",
    category: "Pants",
    price: "$82",
    image: "https://media.usfans.com/upload/ori/2026/10/10/112228/a322d3f9-19d7-4b72-81bb-b643d26d88e7.jpg?x-oss-process=image/auto-orient,1/watermark,image_d2F0ZXJtYXJrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSxQXzIw,g_ne,x_1,y_20",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fe.tb.cn%2Fh.SJOZrGOcmZOEBIX%3Ftk%3Dwi7xf7YnCzH&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/3xqipBPXPm6NnHjHoeMIbOXjEQFQy_sUV6-YxelomaQsX1CEOKygUg?ref=TX9V9N",
    tag: "MVT",
    rating: 5
  },
  {
    name: "PURPLE BRAND JEANS (WM179)",
    category: "Pants",
    price: "$40.75",
    image: "https://si.geilicdn.com/pcitem453299265-22dd0000019afa3b95f30a23111a_500_500.jpg",
    linkKakobuy: "https://ikako.vip/2cb9f",
    linkUsfans: "https://usfans.com/product/3/7553919705?ref=TX9V9N",
    tag: "HENGYU",
    rating: 5
  },
  {
    name: "PURPLE BRAND JEANS (WM178)",
    category: "Pants",
    price: "$41",
    image: "https://si.geilicdn.com/pcitem453299265-20050000019afa3b80360a2303ee_500_500.jpg",
    linkKakobuy: "https://ikako.vip/2cb9f",
    linkUsfans: "https://usfans.com/product/3/7553919705?ref=TX9V9N",
    tag: "HENGYU",
    rating: 5
  },
  {
    name: "PURPLE BRAND JEANS(PB141)",
    category: "Pants",
    price: "$41",
    image: "https://si.geilicdn.com/pcitem453299265-417500000198053f14a20a23111a_1200_1200.jpg",
    linkKakobuy: "https://ikako.vip/7dh9b",
    linkUsfans: "https://usfans.com/product/3/7491274425?ref=TX9V9N",
    tag: "HENGYU",
    rating: 5
  },
  {
    name: "PURPLE BRAND JEANS (WM131)",
    category: "Pants",
    price: "$41",
    image: "https://si.geilicdn.com/pcitem453299265-4c9d000001996672c29e0a2303ee_4168_4168.jpg",
    linkKakobuy: "https://ikako.vip/2cb9f",
    linkUsfans: "https://usfans.com/product/3/7553919705?ref=TX9V9N",
    tag: "HENGYU",
    rating: 5
  },
  {
    name: "MIJKO PATCH JEANS",
    category: "Pants",
    price: "$22",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/15/140d728f36b7fa7716cc73b1bfdecf47.jpg",
    linkKakobuy: "./items/mijkopatch.webp",
    linkUsfans: "https://usfans.com/product/1/948138886155?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "ACNE 1981M VINTAGE BLACK",
    category: "Pants",
    price: "$53",
    image: "https://preview.redd.it/rep-topacney-vs-retail-comparison-acne-studios-1981m-v0-2e3k8p3tz1de1.jpg?width=640&crop=smart&auto=webp&s=0aa242d0926cb170c02200f94939f8e03fa789f4",
    linkKakobuy: "https://ikako.vip/byp9n",
    linkUsfans: "https://usfans.com/product/2/ji9FsYgvFxlmQ1PSqbb5M86KoybRVv57O-4zpb5aFwSUmXwqG4pnkA?ref=TX9V9N",
    tag: "MVT",
    rating: 5
  },
  {
    name: "ESSENTIALS PANTS (BUDGET)",
    category: "Pants",
    price: "$18.81",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/27/3ff28cfd0ce1bdc77444552311e3ed6d.jpg",
    linkKakobuy: "https://ikako.vip/gqh67",
    linkUsfans: "https://usfans.com/product/1/863899956013?ref=TX9V9N",
    tag: "BUDGET",
    rating: 3
  },
  {
    name: "RICK OWENS SUBHUMAN WAXED PANTS",
    category: "Pants",
    price: "$34.17",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01RLTOsZ1roZhST1sLl_!!3361665678-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/8rb6r",
    linkUsfans: "https://usfans.com/product/1/582710282139?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "RICK OWENS DRKSHDW JEANS",
    category: "Pants",
    price: "$28",
    image: "https://img.alicdn.com/bao/uploaded/i4/2214514093/O1CN01Mw6ugI1g6e9yzqzbr_!!2214514093.jpg",
    linkKakobuy: "https://ikako.vip/xrfzt",
    linkUsfans: "https://usfans.com/product/2/936846585403?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "RICK OWENS PANTS (cargo)",
    category: "Pants",
    price: "$34.48",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01zDhAm421Ez7BKOEsY_!!2213343996954-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/8qyny",
    linkUsfans: "https://usfans.com/product/1/736006892046?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "RO PANTS",
    category: "Pants",
    price: "$49.99",
    image: "https://si.geilicdn.com/pcitem1487039158-331200000196a90ffc680a20e7c7_800_800.jpg",
    linkKakobuy: "https://ikako.vip/4vm26",
    linkUsfans: "https://usfans.com/product/3/6602507923?ref=TX9V9N",
    tag: "PINK ELEPHANT",
    rating: 4
  },
  {
    name: "RICK OWENS PANTS",
    category: "Pants",
    price: "$58",
    image: "https://img.alicdn.com/bao/uploaded/i1/62314016/O1CN01nLKBFG1fXNMak3ugp_!!62314016.jpg",
    linkKakobuy: "https://ikako.vip/5fgu4",
    linkUsfans: "https://usfans.com/product/2/613071908927?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "TRUE RELIGION JEANS",
    category: "Pants",
    price: "$27",
    image: "https://img.alicdn.com/bao/uploaded/i4/2404365569/O1CN01Dd5upM1r0egErRCpf_!!2404365569.jpg",
    linkKakobuy: "https://ikako.vip/yn4wj",
    linkUsfans: "https://usfans.com/product/2/XKlY8mxeQLAZENSf1WKdJDEsVNlgne9eVOGUzy1eTCG4fbtiybZI3A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "PALM ANGELS PANTS",
    category: "Pants",
    price: "20.6",
    image: "https://img.alicdn.com/bao/uploaded/i1/574102188/O1CN010s0FJx1S29g8lHaPK_!!574102188.jpg",
    linkKakobuy: "https://ikako.vip/r57j9",
    linkUsfans: "https://usfans.com/product/2/773739418622?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "THE NORTH FACE 1996 VEST",
    category: "Jackets",
    subcategory: "vest",
    price: "28.21",
    image: "https://si.geilicdn.com/wdseller901828721618-4d7100000192201ef5a30a239646_1442_1444.jpg",
    linkKakobuy: "https://ikako.vip/6yhwt",
    linkUsfans: "https://usfans.com/product/3/7614207799?ref=TX9V9N",
    tag: "TOP",
    rating: 5
  },
  {
    name: "TNF 1996 RETRO NUPTSE 700",
    category: "Jackets",
    subcategory: "puffer",
    price: "42.31",
    image: "https://si.geilicdn.com/pcitem1425026222-3ec000000199e4a07d640a20e2c5_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/y6w24",
    linkUsfans: "https://usfans.com/product/3/7617186136?ref=TX9V9N",
    tag: "TOP",
    rating: 5
  },
  {
    name: "ARCTERYX  SL",
    category: "Jackets",
    subcategory: "windbreaker",
    price: "$63",
    image: "./items/arcsl.webp",
    linkKakobuy: "https://ikako.vip/mcegm",
    linkUsfans: "https://usfans.com/product/3/7639314314?ref=TX9V9N",
    tag: "DREAMREMAKE",
    rating: 5
  },
  {
    name: "Derschutze Denim Pants",
    category: "Pants",
    price: "$32.91",
    image: "./items/drschdenim.webp",
    linkKakobuy: "https://ikako.vip/8j95q8",
    linkUsfans: "https://usfans.com/product/3/7627220799?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "Derschutze Denim Pants",
    category: "Pants",
    price: "$32.91",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/28/14e6f3fb99a8b11cf8dcf951f7c96f39.jpg",
    linkKakobuy: "https://ikako.vip/f5hec",
    linkUsfans: "https://usfans.com/product/3/7526934664?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "Ralph Lauren Suit Pants",
    category: "Pants",
    price: "$24.51",
    image: "./items/ralphsuitpants.webp",
    linkKakobuy: "https://ikako.vip/vxpf4u",
    linkUsfans: "https://usfans.com/product/3/7595166141?ref=TX9V9N",
    tag: "NEWDP",
    rating: 5
  },
  {
    name: "Ralph Lauren FLeece Pants",
    category: "Pants",
    price: "$21.79",
    image: "./items/ralphfleece.webp",
    linkKakobuy: "https://ikako.vip/ep3p5",
    linkUsfans: "https://usfans.com/product/3/7570327918?ref=TX9V9N",
    tag: "NEWDP",
    rating: 5
  },
  {
    name: "Ralph Lauren Pants",
    category: "Pants",
    price: "$21.79",
    image: "./items/ralphpants.webp",
    linkKakobuy: "https://ikako.vip/j7dpx",
    linkUsfans: "https://usfans.com/product/3/7558813458?ref=TX9V9N",
    tag: "NEWDP",
    rating: 5
  },
  {
    name: "BALENCIAGA DOUBLE WAIST SHORTS",
    category: "Shorts",
    price: "$28.05",
    image: "https://si.geilicdn.com/wdseller901879073112-14a2000001980dc49d090a210256_1020_797.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7510584472%26wfr%3Dc&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7510584472?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 4
  },
  {
    name: "ESSENTIALS NBA SHORTS",
    category: "Shorts",
    price: "$14.11",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/26/b5787adaa03393adb57326c6b41d5a6a.jpg",
    linkKakobuy: "https://ikako.vip/apvuy",
    linkUsfans: "https://usfans.com/product/1/983502446561?ref=TX9V9N",
    tag: "YISHAN",
    rating: 4
  },
  {
    name: "GALLERY DEPT SHORTS",
    category: "Shorts",
    price: "$32.76",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202505/24/e69e06249af5084e7e44e981011e1d41.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D923514622610&affcode=archivee",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "DERSCHUTZE SHORTS",
    category: "Shorts",
    price: "$25.86",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/21/62e6dddcb36f78163bae1fcb55983694.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1739784557.v.weidian.com%2Fitem.html%3FitemID%3D7632918134&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7632918134?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "DERSCHUTZE SHORTS",
    category: "Shorts",
    price: "$25.86",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/26/4bbf8a50d359ec1a30a0619f350790f1.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1739784557.v.weidian.com%2Fitem.html%3FitemID%3D7618310132&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7618310132?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "DERSCHUTZE SHORTS",
    category: "Shorts",
    price: "$24.29",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/28/659cab4a9184888970269896b817b110.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1739784557.v.weidian.com%2Fitem.html%3FitemID%3D7576666451&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7576666451?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "ISLAND PUFF PRINT SHORTS",
    category: "Shorts",
    price: "$24.29",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/23/e7f6c5d48640b998df20b480690b274d.jpg",
    linkKakobuy: "https://ikako.vip/8ng37",
    linkUsfans: "https://usfans.com/product/3/7656862298?ref=TX9V9N",
    tag: "GOAT",
    rating: 5
  },
  {
    name: "EE X WARREN LOTAS",
    category: "Shorts",
    price: "$13.11",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/9/28e8ba7b6df49759ebc80caedd80d1db.jpg",
    linkKakobuy: "https://ikako.vip/43fhs",
    linkUsfans: "https://usfans.com/product/2/rJRV_4sIjIRRZcMDKUmOPbYpuCIyZ6UJVTFQ_Fyh-diZStnhtEVOWQ?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "EE SHORTS",
    category: "Shorts",
    price: "$12.96",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/28/01bdce96a23355117620332f72a225e2.jpg",
    linkKakobuy: "https://ikako.vip/a2vks",
    linkUsfans: "https://usfans.com/product/2/sMhfJDxuZ2WaIh5-fAmhkUmzd2iemm5qN2sPexl0PNlc6fZpTCxicA?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "EE SHORTS",
    category: "Shorts",
    price: "$12.96",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/14/97ba7964e94d9e242c4e365d16c1953a.jpg",
    linkKakobuy: "https://ikako.vip/numeb",
    linkUsfans: "https://usfans.com/product/2/JlAxUQMzDBDJ5T-zWqSil4htWqBWl-OKyB0lHFqdI97Anq8L7wEhhg?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "EE SHORTS",
    category: "Shorts",
    price: "$13.1",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/18/f1ba1d316fa6addab797657d25137b6d.jpg",
    linkKakobuy: "https://ikako.vip/tfdjm",
    linkUsfans: "https://usfans.com/product/2/OJxpAwxhKPPof77Ijs8s_aWZdh3HLfJqqi0zMv0U2f8TeSqhdrCL5Q?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "NIKE/JORDAN SHORTS",
    category: "Shorts",
    price: "$10.12",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/23/be00e61dbce212ec44aef4df4e24fe50.jpg",
    linkKakobuy: "https://ikako.vip/75yyf",
    linkUsfans: "https://usfans.com/product/3/2738528543?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "JORDAN SHORTS",
    category: "Shorts",
    price: "$6.27",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/28/291088b20efa88c4358653548e605092.jpg",
    linkKakobuy: "https://ikako.vip/55xmv",
    linkUsfans: "https://usfans.com/product/1/774249365947?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "CARHARTT SHORTS",
    category: "Shorts",
    price: "$26.63",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/15/e7881787353d393c62d2d66edc425982.jpg",
    linkKakobuy: "https://ikako.vip/fh3yp",
    linkUsfans: "https://usfans.com/product/2/F2AFc2K7jRjudHcdlR1obZGPO83A_9SOpDqSvoT-rtg4ubgPLSVeDDU?ref=TX9V9N",
    tag: "HUSKY",
    rating: 4
  },
  {
    name: "ARCTERYX MACAI REMOVABLE HOOD",
    category: "Jackets",
    price: "$94.03",
    image: "./items/macairemov.webp",
    linkKakobuy: "https://ikako.vip/fs6gt",
    linkUsfans: "https://usfans.com/product/3/7636254967?ref=TX9V9N",
    tag: "DREAMREMAKE / BEST",
    rating: 5
  },
  {
    name: "ARCTERYX MACAI",
    category: "Jackets",
    price: "$94.03",
    image: "./items/macai.webp",
    linkKakobuy: "https://ikako.vip/dn9k2",
    linkUsfans: "https://usfans.com/product/3/7636378281?ref=TX9V9N",
    tag: "DREAMREMAKE / BEST",
    rating: 5
  },
  {
    name: "JORDAN SOCKS 2 PAIR (42-46)",
    category: "Underwear",
    price: "$7.21",
    image: "https://si.geilicdn.com/pcitem1944479080-13890000019abefe66f00a2103bd_1276_1276.jpg",
    linkKakobuy: "https://ikako.vip/add9k",
    linkUsfans: "https://usfans.com/product/3/7619706700?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "NIKE SOCKS 6 PAIR (42-46)",
    category: "Underwear",
    price: "$9.25",
    image: "https://si.geilicdn.com/open1847561709-1234478995-59c70000019638db296d0a22d249_1276_1276.jpg",
    linkKakobuy: "https://ikako.vip/97wg9",
    linkUsfans: "https://usfans.com/product/3/7448825972?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "NIKE SOCKS 3 PAIR",
    category: "Underwear",
    price: "$5.49",
    image: "https://si.geilicdn.com/open1847561709-1234478995-571d000001978909a5ee0a22d249_2560_1920.jpg",
    linkKakobuy: "https://ikako.vip/nvxcm",
    linkUsfans: "https://usfans.com/product/3/7495699974?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "VETEMENTS SOCKS (36-42)",
    category: "Underwear",
    price: "$2.2",
    image: "https://si.geilicdn.com/pcitem1234071531-7e440000019a66c3da5e0a23111a_1276_1276.jpg",
    linkKakobuy: "https://ikako.vip/mbvwk",
    linkUsfans: "https://usfans.com/product/3/7598191449?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "ERIC EMANUEL SOCKS (3 PACK)",
    category: "Underwear",
    price: "$7.06",
    image: "https://si.geilicdn.com/pcitem2005654965-0c360000019aafb796620a207569_1702_1276.jpg",
    linkKakobuy: "https://ikako.vip/559eq",
    linkUsfans: "https://usfans.com/product/3/7602105957?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "CALVIN KLEIN BOXERS (5 PACK)",
    category: "Underwear",
    price: "$15.52",
    image: "https://si.geilicdn.com/open1847561709-1234478995-608c0000019638dab1650a8115c2_2560_2560.jpg",
    linkKakobuy: "https://ikako.vip/bgsjc",
    linkUsfans: "https://usfans.com/product/3/7516896626?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "FOG BOXERS (2 PACK)",
    category: "Underwear",
    price: "$15.52",
    image: "https://si.geilicdn.com/open1847561709-1234478995-65070000019639728abe0a8133b0_1155_1280.jpg",
    linkKakobuy: "https://ikako.vip/gj93u",
    linkUsfans: "https://usfans.com/product/3/7449086190?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "BALENCIAGA HAMPTONS",
    category: "Shoes",
    price: "$67",
    image: "https://si.geilicdn.com/wdseller1268847658-3dc60000019c2dd97f0d0a21146b_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1268847658.v.weidian.com%2Fitem.html%3FitemID%3D7509083332&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7509083332?ref=TX9V9N",
    tag: "XA/VG",
    rating: 4
  },
  {
    name: "BALENCIAGA 3XL",
    category: "Shoes",
    price: "$63",
    image: "https://si.geilicdn.com/pcitem1710010242-5ba400000198b83c96f30a2304aa_2832_2832.jpg",
    linkKakobuy: "https://ikako.vip/mk6w3",
    linkUsfans: "https://usfans.com/product/3/6531422617?ref=TX9V9N",
    tag: "VG",
    rating: 4
  },
  {
    name: "BALENCIAGA X-PANDER",
    category: "Shoes",
    price: "$82",
    image: "https://si.geilicdn.com/pcitem1425026222-7955000001964561a7a90a811411_1440_1920.jpg",
    linkKakobuy: "https://ikako.vip/9wev4",
    linkUsfans: "https://usfans.com/product/3/7613676745?ref=TX9V9N",
    tag: "OK",
    rating: 4
  },
  {
    name: "ARCTERYX BEANIE",
    category: "Belts",
    subcategory: "beanie",
    price: "$13",
    image: "https://si.geilicdn.com/pcitem1315629966-2d210000019a6dd599da0a23038e_1276_1276.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7549993727&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7549993727?ref=TX9V9N",
    tag: "OGWAVE / BEST",
    rating: 5
  },
  {
    name: "SUPREME BEANIE",
    category: "Belts",
    subcategory: "beanie",
    price: "$16",
    image: "https://si.geilicdn.com/pcitem1848650374-33f50000019ab4d09ec40a2301b4_1276_1276.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7617676948%26spider_token%3D9792&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7617676948?ref=TX9V9N",
    tag: "OGWAVE / BEST",
    rating: 5
  },
  {
    name: "LV BELTS",
    category: "Belts",
    subcategory: "belts",
    price: "$35",
    image: "https://si.geilicdn.com/open1621840505-1234478995-0ccd0000018f589a161f0a210559_1080_1080.jpg",
    linkKakobuy: "https://ikako.vip/gezpn",
    linkUsfans: "https://usfans.com/product/3/7564619134?ref=TX9V9N",
    tag: "K8 / BEST",
    rating: 5
  },
  {
    name: "GUCCI BELTS",
    category: "Belts",
    subcategory: "belts",
    price: "$35",
    image: "https://si.geilicdn.com/weidian1854818118-2fb60000019a70bdcd000a23041a_1279_1706.jpg",
    linkKakobuy: "https://ikako.vip/khkw5",
    linkUsfans: "https://usfans.com/product/3/7595122173?ref=TX9V9N",
    tag: "K8 / BEST",
    rating: 5
  },
  {
    name: "SLP T-SHIRTS (100 CW)",
    category: "Tshirts",
    price: "$15.5",
    image: "https://img.alicdn.com/bao/uploaded/i4/2214183518581/O1CN01zvzBmf2DG9jbN9HCS_!!2214183518581.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D975385164276",
    linkUsfans: "https://usfans.com/product/2/gw2AaywBp-5eNwqFtvrLfD0zrsDyWWfjzJ-_K32HMpJBgbvLv_WuLA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "KETAMINE T-SHIRT",
    category: "Tshirts",
    price: "$26.6",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215791284194/O1CN01sjBPY41gquCafTLof_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D991905213307",
    linkUsfans: "https://usfans.com/product/2/IJ33uD6icBmlws5M6kVmKVJDQ2802SOh9yoQeB_QO6FDl0kWL42Hcw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NETTSPEND INVERT T-SHIRT",
    category: "Tshirts",
    price: "$11.25",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01xWayyE2IpUKYRcAgu_!!2212643669335.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D924627845937",
    linkUsfans: "https://usfans.com/product/2/z-aYQFM6LABJddLOqF8RtlN1p1NYNM9XAr0Gkg7gr_vcEiQUItoscA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NETTSPEND EARLY LIFE CRISIS T-SHIRT",
    category: "Tshirts",
    price: "$20.59",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN01WNOvQf1gqu9vhs1qX_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D929461367636",
    linkUsfans: "https://usfans.com/product/2/9NovoUFpiOs98SJdmWKFPnh4B04YDXXbmA3qE32djzpSaHWblBvp8A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NETTSPEND REHAB T-SHIRT",
    category: "Tshirts",
    price: "$20.59",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215791284194/O1CN01CBZsge1gquBBxFzdl_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D959891279366",
    linkUsfans: "https://usfans.com/product/2/TDhxe2S621PlrvR6zx66u-hy0Peu76w8ODsHM9vTaOx9CqrKRhWCBw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR STRAWBERRY T-SHIRT",
    category: "Tshirts",
    price: "$22.13",
    image: "./items/hystericstawberry.webp",
    linkKakobuy: "https://ikako.vip/p34fw",
    linkUsfans: "https://usfans.com/product/2/kUZ08XrE_cspZOpjhikzV4c1YdpHiGSlKYrearO8dXvKelD3efzCQw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR T-SHIRT",
    category: "Tshirts",
    price: "$19.04",
    image: "https://img.alicdn.com/bao/uploaded/i3/2126072107/O1CN01jJ8hET1RR3ZKEXxxg_!!2126072107.png",
    linkKakobuy: "https://ikako.vip/8z3nm",
    linkUsfans: "https://usfans.com/product/2/gOJqzOGiy1McKxZ3HqIz5H1lKzBppg8cMv0NlgZ6kOMlCM1APUSiMA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Jordan 4 (LJR BATCH)",
    category: "Shoes",
    price: "$75.22",
    image: "https://si.geilicdn.com/open1773336045-1234478995-53ce00000195f0f1a5820a23b4de_960_962.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7436802531%26spider_token%3D6edf&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7436802531?ref=TX9V9N",
    tag: "LJR",
    rating: 5
  },
  {
    name: "Jordan 5 (Y3/LJR)",
    category: "Shoes",
    price: "$70",
    image: "https://si.geilicdn.com/wdseller1505219366-388a00000198fd3b8e8b0a20e2c5_1184_666.jpg",
    linkKakobuy: "https://ikako.vip/qf5bu5",
    linkUsfans: "https://usfans.com/product/3/7779704177?ref=TX9V9N",
    tag: "Y3/LJR",
    rating: 5
  },
  {
    name: "Nike Mind 001",
    category: "Shoes",
    subcategory: "slides",
    price: "$25.08",
    image: "https://si.geilicdn.com/pcitem902012511577-61820000019bd02b3acc0a207569_1179_1070.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1789988531.v.weidian.com%2Fitem.html%3FitemID%3D7665676161&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7665676161?ref=TX9V9N",
    tag: "S2",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR MEDICINE T-SHIRT",
    category: "Tshirts",
    price: "$22.23",
    image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01St4jiG1RR3bSE8ugM~crop,156,0,858,1144~_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D979272611838",
    linkUsfans: "https://usfans.com/product/2/RPbUPCTcOuPsfUkktxVWv_QS1TNh49C_4F6BXthKcVz81qeXaNsBOw?ref=TX9V9N",
    tag: "BDSS / BEST",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR T-SHIRT",
    category: "Tshirts",
    price: "$15.83",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN018ydGoN1RR3bBHQ0VV_!!2126072107.jpg",
    linkKakobuy: "https://ikako.vip/wvszt",
    linkUsfans: "https://usfans.com/product/2/584MWNGhRnpSx9VpxFX1JBARHE7yP8y5IEmWVEFvW1gTAFpyFbzR0g?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "RANDOM T-SHIRT",
    category: "Tshirts",
    price: "$8",
    image: "https://img.alicdn.com/bao/uploaded/i4/3043413681/O1CN014K74s61d3x01hzmT4_!!3043413681.jpg",
    linkKakobuy: "https://ikako.vip/rzmpc",
    linkUsfans: "https://usfans.com/product/2/1rd0tqWy3-Rp7qjF_48KjrxkgrSPwjlnYM4YTQlLiU-1JU2irjYphA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SHIBU T-SHIRT",
    category: "Tshirts",
    price: "$11.08",
    image: "https://img.alicdn.com/bao/uploaded/i2/2217023441945/O1CN01jwviZQ1QErOaZ7YP8_!!2217023441945.jpg",
    linkKakobuy: "https://ikako.vip/ykfau",
    linkUsfans: "https://usfans.com/product/2/tRlPlzsftHHxIfVZBZOSNkuFago_cieVmdud5K46qeo-VumAfl0B1w?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ANN D LOCTUS T-SHIRT",
    category: "Tshirts",
    price: "$20.89",
    image: "https://img.alicdn.com/bao/uploaded/i3/4169169639/O1CN01EB8QXG2L4ik5ZHuQp_!!4169169639.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D926436516645",
    linkUsfans: "https://usfans.com/product/2/jeRFkJjzvz1crpH4WgKiLrka7dUig52d2vT1D-XwiKc0l9ltt4QzIQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CARTI WLR T-SHIRT",
    category: "Tshirts",
    price: "$11.33",
    image: "https://img.alicdn.com/bao/uploaded/i1/2212643669335/O1CN01Ps8PHy2IpUEzjtIYL_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/x3sbe",
    linkUsfans: "https://usfans.com/product/2/UuLBPmgosrTQCNcuRCrgIg7fmViLS7XADaAhehE2ur2rq6hDTbk8GQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "AKIRA T-SHIRT",
    category: "Tshirts",
    price: "$11.4",
    image: "https://img.alicdn.com/bao/uploaded/i1/2212643669335/O1CN01QnSHXd2IpUHMH8zZ9_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/k8bhm",
    linkUsfans: "https://usfans.com/product/2/tOgXEwSO8fnUz6rWutjjXQHqHlVNiFZKVG5kHLg8HpwfzKQkdKnluQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "UNDERCOVER 10SS T-SHIRT",
    category: "Tshirts",
    price: "$15.36",
    image: "https://si.geilicdn.com/pcitem901965113164-7ddb00000197c01360500a20e284_2796_2796.jpg",
    linkKakobuy: "https://ikako.vip/ej45a",
    linkUsfans: "https://usfans.com/product/3/7500755236?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VUJADE T-SHIRT",
    category: "Tshirts",
    price: "$15.78",
    image: "https://img.alicdn.com/bao/uploaded/i4/3954478424/O1CN01UiQ4y52C6FGCRraDv_!!3954478424.jpg",
    linkKakobuy: "https://ikako.vip/bf8de",
    linkUsfans: "https://usfans.com/product/2/LLc5MpG-qvhy2q4Nvhmu1fdEHQhuiYtxMlR52pdSPy2VfBxF6LHeDw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "I'M FINE BLOOD STAIN SHIRT",
    category: "Tshirts",
    price: "$11.26",
    image: "https://img.alicdn.com/bao/uploaded/i1/2218252751209/O1CN019PGXtm1KnlrjXlurh_!!2218252751209.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D867615196966",
    linkUsfans: "https://usfans.com/product/2/Ljo-CirNy3uJRvuTfCZxB3EV-HY-hZHo9X2umfyInRPihXK4MoKZCg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME ARABIC SHIRT",
    category: "Tshirts",
    price: "$16",
    image: "https://si.geilicdn.com/open1624782517-1624782517-2b2300000198f1c6ba720aa043f9_1350_1350.jpg",
    linkKakobuy: "https://ikako.vip/zdj9p",
    linkUsfans: "https://usfans.com/product/3/7570371276?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "APHEX TWIN TEE",
    category: "Tshirts",
    price: "$11.36",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212643669335/O1CN01DD6m0g2IpUExmmB9h_!!2212643669335.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D809631048361&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/bEkqNyRBeBZ0kq14VlzdHP1rbxmPnPf24AxyKBqmlHwqbx_Vx1mhcw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "2HOLLIS TEE",
    category: "Tshirts",
    price: "$11.23",
    image: "https://img.alicdn.com/bao/uploaded/i2/2212643669335/O1CN01fOFFsO2IpUKN3AGJI_!!2212643669335.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D921199812955&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/etYSUSajmGUGE67bwWtO3Tw9mTNEQw2rj3NNxyaFRNT-VjWQ78rK-g?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "2HOLLIS TEE",
    category: "Tshirts",
    price: "$11.39",
    image: "https://img.alicdn.com/bao/uploaded/i2/2212643669335/O1CN01REr0ZU2IpUMpVaF3f_!!2212643669335.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D981183457748&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/me8LtoySNlVNPSE6swkLSdVp9gL82ojiQHWHBnOjPjBa9aN4Pp73QA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NUMBER NINE MICKEY TEE",
    category: "Tshirts",
    price: "$11.18",
    image: "https://img.alicdn.com/bao/uploaded/i1/2212643669335/O1CN01fRcB0T2IpUKCsPfL2_!!2212643669335.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D916936678572&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/bBRYszF2wLDd2DpQfm0f5j0YGd1uiHkvl9scDvAi742Sfgl66hqpSA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM OPIUM TEE",
    category: "Tshirts",
    price: "$12.88",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01FMzCwD2IpUHgIwuUr_!!2212643669335.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D808924265747&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/e64q9n86XY8WhTcMMIGD7q_ToYr5hqwM5o3KBzIHR_QQJQo5afJQbA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME THIRTS",
    category: "Tshirts",
    price: "$8.62",
    image: "https://si.geilicdn.com/wdseller1947147904-63130000019735ab59920a2315ef_1288_1288.jpg",
    linkKakobuy: "https://ikako.vip/bvck7",
    linkUsfans: "https://usfans.com/product/3/7484527107?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Derschutze Ariza Hoodie",
    category: "Hoodies",
    price: "$35.06",
    image: "https://img.alicdn.com/bao/uploaded/i4/1854157063/O1CN01hOdpUV222uVxtFpJC~hdr~_!!1854157063.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D992257028851",
    linkUsfans: "https://usfans.com/product/2/sSkIuOcbglEU7CLNSnYnxJwF6LJhnh1iFYQ2Db-fRCWPc5nzZ-cx9g?ref=TX9V9N",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "Derschutze Gallery Hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$38",
    image: "https://img.alicdn.com/bao/uploaded/i1/1854157063/O1CN01QyqjQx222uUMVbfRC_!!1854157063.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7513541026",
    linkUsfans: "https://usfans.com/product/2/4VMpfH0IaGB_42wUonjJlGC0tMgWVZA1b1bFLViwLKs4qdbeKuqx5w?ref=TX9V9N",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "Derschutze awakening V2 BLOSSOM Hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$33",
    image: "https://img.alicdn.com/bao/uploaded/i1/1854157063/O1CN01w8zgPc222uSmzxiKS_!!1854157063.jpg",
    linkKakobuy: "https://ikako.vip/jadt8",
    linkUsfans: "https://usfans.com/product/2/gm4AtS-qEmEOaYrLYfS4dgB3hD7f1fvL1GZN0mjwZm1liwfkM-wYOw?ref=TX9V9N",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "CDG HOODIE BIG HEART",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$42",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202511/28/01c50d2925f56d4836c9bd496afc6501.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D975518273866&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/HvDljn5Plh7veC9zjz7Oo1lTiFO7wz0iKhZjwnShdrZqcGCOvZv6Bg?ref=TX9V9N",
    tag: "REPBROS / BEST",
    rating: 5
  },
  {
    name: "CDG HOODIE",
    category: "Hoodies",
    price: "$39",
    image: "./items/cdghoodie.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D974299403094&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/82NJkHxSAoUB1AW-IUE4Xm4p6865LdgwfrhhxGhmJ3w54lDqQhk2jQ?ref=TX9V9N",
    tag: "REPBROS / BEST",
    rating: 5
  },
  {
    name: "CDG ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$40",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202601/20/08e16a9401ebe00c2643f5d1e4150eff.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D975522325315&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/zYwZrcxEswIX0bUjy0YyraFg_axOXgfHt362IHequhyaOWBC4FzpPQ?ref=TX9V9N",
    tag: "REPBROS / BEST",
    rating: 5
  },
  {
    name: "CDG PLAY ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$42",
    image: "./items/cdgplayzipup.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D974788342665&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/c5ZfooOLwKlPlGXfS4EAEzG2UgsMqOaeKbIsAVGEtmpmmzF9af1xBg?ref=TX9V9N",
    tag: "REPBROS / BEST",
    rating: 5
  },
  {
    name: "PAIKI FUR ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$41",
    image: "https://img.alicdn.com/bao/uploaded/i3/2217229488319/O1CN01aVZICMJkXiF65evo_!!2217229488319.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D841606251822&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/Lgx9uX5UtnRZQYoI_5L0n_GHbrwRtSKILMpA9JFeX_ZT5tTWf1SXNA?ref=TX9V9N",
    tag: "PAIKI",
    rating: 5
  },
  {
    name: "PLAYBOI CARTI CAT HOODIE",
    category: "Hoodies",
    price: "$25.19",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01VhYQHf2IpUFI208vJ_!!2212643669335.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D817686026285&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/CfPA3nokWYMWSH1uL2cpwXzZAXxgss-fVnfBg9AFbOCr_CoHTwGpFA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "ARTIEMASTER BLANK HOODIE'S (A LOT OF CW)",
    category: "Hoodies",
    price: "$11.45",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01GD1BYr1rFljOsRngl_!!2631375602-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/4hpr6",
    linkUsfans: "https://usfans.com/product/1/724736914040?ref=TX9V9N",
    tag: "ARTIEMASTER",
    rating: 5
  },
  {
    name: "YEEZY X GOSHA RUBCHINSKIYE",
    category: "Hoodies",
    price: "$25",
    image: "https://si.geilicdn.com/pcitem1375395368-115e000001913862f2820a8133cc_845_845.jpg",
    linkKakobuy: "https://ikako.vip/4b9av",
    linkUsfans: "https://usfans.com/product/3/7258395815?ref=TX9V9N",
    tag: "CCHAOS",
    rating: 4
  },
  {
    name: "UNDERCOVER 06SS HOODIE",
    category: "Hoodies",
    price: "$16",
    image: "https://img.alicdn.com/bao/uploaded/i1/2217964616975/O1CN01c4f4jN21ObaS8Vpwo_!!2217964616975.jpg",
    linkKakobuy: "https://ikako.vip/dng5f3",
    linkUsfans: "https://usfans.com/product/2/jMC77I5VnhoqXy_QLTa0arfZsC5610QghIQoccdl2eh0GsSZLjrgVQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "SAINT ALEXANDER HOODIE",
    category: "Hoodies",
    price: "$26.35",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01Mda06N1riAKvT3HfO_!!2217847465664-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/8zmvb",
    linkUsfans: "https://usfans.com/product/1/862852791296?ref=TX9V9N",
    tag: "RANDOM (BUDGET)",
    rating: 3
  },
  {
    name: "PLAYBOI CARTI WLR HOODIE",
    category: "Hoodies",
    price: "$25.50",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01X2kFIu2IpUFUNdM2m_!!2212643669335.png",
    linkKakobuy: "https://ikako.vip/gweh5",
    linkUsfans: "https://usfans.com/product/2/FnCIceteL_94AZb6pzuTQchFZZ5cZyfkKF44Ys-ugqSE0xLPHHMx2A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "LOEWE ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$17.57",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01NLBNhc1WvLg0B31CC_!!2216716812850-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/7mu8w",
    linkUsfans: "https://usfans.com/product/1/744492467426?ref=TX9V9N",
    tag: "RANDOM",
    rating: 3
  },
  {
    name: "6PM HOODIE",
    category: "Hoodies",
    price: "$36",
    image: "https://si.geilicdn.com/open1621342910-1234478995-1687000001941e3c6a1c0a232357_1284_1284.jpg",
    linkKakobuy: "https://ikako.vip/zjqxk",
    linkUsfans: "https://usfans.com/product/3/7341580621?ref=TX9V9N",
    tag: "HOTDOG / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR PATRIOT HOODIE",
    category: "Hoodies",
    price: "$32.17",
    image: "https://img.alicdn.com/bao/uploaded/i4/2687803572/O1CN01FhgslU1cG1sGFeTNn_!!2687803572.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7624819348",
    linkUsfans: "https://usfans.com/product/2/El6e0PriPjBkdgw7tCUnpnkoH6yrEKjBhcfQ3P9eJMMpMjtez-QUzPs?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR YIN YANG HOODIE",
    category: "Hoodies",
    price: "$31.21",
    image: "https://si.geilicdn.com/wdseller1995625455-75300000019ada5206720a2102b1_1290_1720.jpg",
    linkKakobuy: "https://ikako.vip/ap9c4",
    linkUsfans: "https://usfans.com/product/3/7621923643?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR HOODIE",
    category: "Hoodies",
    price: "$32.79",
    image: "https://si.geilicdn.com/wdseller1995625455-37e50000019b21f71ac80a2395e9_1290_1720.jpg",
    linkKakobuy: "https://ikako.vip/xtndr",
    linkUsfans: "https://usfans.com/product/3/7633091801?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR SOLIDER HOODIE",
    category: "Hoodies",
    price: "$33.5",
    image: "https://img.alicdn.com/bao/uploaded/i2/2687803572/O1CN014myot71cG1sFmRZBR_!!2687803572.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7650756049",
    linkUsfans: "https://usfans.com/product/2/ydBljn5cvxKYWdJLI9fa38tYIBNpv7Jzm9TlbVCe6yTxcCdMIlvAUo8?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR EU T-SHIRT",
    category: "Tshirts",
    price: "$13.4",
    image: "https://si.geilicdn.com/wdseller1995625455-6b190000019d1a09ad3d0a23c286_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/7mmaw",
    linkUsfans: "https://usfans.com/product/3/7717974314?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR NATIONAL FLAG T-SHIRT",
    category: "Tshirts",
    price: "$13.4",
    image: "https://si.geilicdn.com/wdseller1995625455-3f300000019d19ee36ce0a23c1e0_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/gekdf",
    linkUsfans: "https://usfans.com/product/3/7718010924?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR ANTI-WAR SKULL TSHIRT",
    category: "Tshirts",
    price: "$13.4",
    image: "https://si.geilicdn.com/wdseller1995625455-53a30000019d19e9c52e0a239839_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/qnk8t",
    linkUsfans: "https://usfans.com/product/3/7715026173?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR COLLABORATION SKULL",
    category: "Tshirts",
    price: "$13.4",
    image: "https://si.geilicdn.com/wdseller1995625455-196b0000019d24d6ddee0a20e672_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/q62s7",
    linkUsfans: "https://usfans.com/product/3/7717371961?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR BATTLEFIELD PHOTO",
    category: "Tshirts",
    price: "$13.4",
    image: "https://si.geilicdn.com/wdseller1995625455-7e7a0000019d245e199e0a239646_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/gwyqy",
    linkUsfans: "https://usfans.com/product/3/7716979189?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR CAMOUFLAGE SKULL ",
    category: "Tshirts",
    price: "$13.4",
    image: "https://si.geilicdn.com/wdseller1995625455-020a0000019d2458154e0a2303ea_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/fyhge",
    linkUsfans: "https://usfans.com/product/3/7717224681?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR BRAIDED NATIONAL FLAG",
    category: "Tshirts",
    price: "$13.4",
    image: "https://si.geilicdn.com/wdseller1995625455-07260000019d244eb7920a2305d8_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/u3tp2",
    linkUsfans: "https://usfans.com/product/3/7717242349?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR FEDERAL POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$21.28",
    image: "https://si.geilicdn.com/wdseller1995625455-02c30000019d244b12460a240147_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/q9j4k",
    linkUsfans: "https://usfans.com/product/3/7717228491?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR SKULL SWEATPANTS",
    category: "Pants",
    price: "$34.52",
    image: "https://si.geilicdn.com/wdseller1995625455-5ccb0000019b21edc7d70a23b5fa_1290_1720.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7635947538&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7635947538?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR SKULL SWEATPANTS",
    category: "Pants",
    price: "$36.1",
    image: "https://si.geilicdn.com/wdseller1995625455-7f440000019b0db144a60a2304a0_1290_1720.jpg",
    linkKakobuy: "https://ikako.vip/vukad",
    linkUsfans: "https://usfans.com/product/3/7630649741?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "PEACEINWAR EU SWEATPANTS",
    category: "Pants",
    price: "$34",
    image: "https://si.geilicdn.com/wdseller1995625455-1ad70000019b8d082bd60a230417_1290_1720.jpg",
    linkKakobuy: "https://ikako.vip/f6s9w",
    linkUsfans: "https://usfans.com/product/3/7653929908?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "CHROME HEARTS LONGSLEEVE",
    category: "Hoodies",
    price: "$26.64",
    image: "./items/chusals.webp",
    linkKakobuy: "https://ikako.vip/by29w",
    linkUsfans: "https://usfans.com/product/3/7570120561?ref=TX9V9N",
    tag: "TOPHOT / BEST",
    rating: 5
  },
  {
    name: "CDG LONGSLEEVE",
    category: "Hoodies",
    price: "$19",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202604/1/1f0873b020b72d07495626288df5e5d2.jpg",
    linkKakobuy: "https://ikako.vip/ubd6c",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "HYSTERIC GLAMOUR SUE RYNSKI LONGSLEEVE",
    category: "Hoodies",
    price: "$25",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN01gWT2HW1RR3afrvxpb_!!2126072107.jpg",
    linkKakobuy: "https://ikako.vip/65udt",
    linkUsfans: "https://usfans.com/product/2/eaqwjm9odEgyNErC4q7e7KSae58JG9gHIkZGvu8f6gMGMdkpbF-woA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "HYSTERIC GLAMOUR LONGSLEEVE",
    category: "Hoodies",
    price: "$17.5",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215143892248/O1CN014GrvjD1STdE4sXyhw_!!2215143892248.jpg",
    linkKakobuy: "https://ikako.vip/typeg",
    linkUsfans: "https://usfans.com/product/2/XCzUrhovyP869Z8vtr25pPBiZckHRWd05uLFVe632vq63QmzB6CQDw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "UNDERCOVER LONGSLEEVE",
    category: "Hoodies",
    price: "$20.78",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214916689299/O1CN014S01jV2IZ04zhEr6o_!!2214916689299.jpg",
    linkKakobuy: "https://ikako.vip/tt8hz",
    linkUsfans: "https://usfans.com/product/2/AoIMW08rMDQaQLDC2O7LpIEVDyjRw7WolMoZBOpyTJJI8u14J8DMiA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "ERD LONGSLEEVE",
    category: "Hoodies",
    price: "$40",
    image: "https://img.alicdn.com/bao/uploaded/i1/2216268737739/O1CN01nH3lzT272WDwXz7jx_!!2216268737739.jpg",
    linkKakobuy: "https://ikako.vip/yjb6t",
    linkUsfans: "https://usfans.com/product/2/Fr4389oSLSIT1BL7wKWG3jXAuSEOoPygQLZORo4-h3QnuYF686l8EA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ERD CREWNECK",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$17.42",
    image: "https://img.alicdn.com/bao/uploaded/i2/2075710764/O1CN01J9qQW51HVxdjUi5Yc_!!2075710764.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D906486784153&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/zQNcXnycjDueGvUlpgsP2JvOyx1d5Cs4yofcw1vZZz5OBqNXWV85ug?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "MM KNIT ZIP UP",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$22.38",
    image: "https://img.alicdn.com/bao/uploaded/i4/4151923581/O1CN018cFAPh1cK9DUrkk8n_!!4151923581.jpg",
    linkKakobuy: "https://ikako.vip/42939",
    linkUsfans: "https://usfans.com/product/2/Z0SuCSaweQeALLAFEkuTtXIL4ngh8xaMSZGxV-IJ954f17knHRoLmg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "MM KNIT",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$13.87",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01yYEy7j1OYtRQj0UZd_!!1004951718-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/5evbs",
    linkUsfans: "https://usfans.com/product/1/746801458197?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "UNDERCOVER CREWNECK",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$22.24",
    image: "https://img.alicdn.com/bao/uploaded/i2/2652892586/O1CN01DyyLAH1UyRFXDjG3D_!!2652892586.jpg",
    linkKakobuy: "https://ikako.vip/mzute",
    linkUsfans: "https://usfans.com/product/2/_Pc1NfEjyCOzZkA3crr18WDrvo1k_rcOIjPTB8zxFVIcrXd3weaANg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "UNDERCOVER GIZ SAWTOOTH CREWNECK",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$18.76",
    image: "http://img.alicdn.com/imgextra/i4/2217964616975/O1CN01KzYlGH21ObetuoSGL_!!2217964616975.jpg",
    linkKakobuy: "https://ikako.vip/65v9v",
    linkUsfans: "https://usfans.com/product/2/pYh4LVSUD2DITEoQBL1pajaFDfI6Lrw8_as2JrxWxy64Dmi8BrWSPw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NUMBER NINE BYE BYE GOOD NIGHT",
    category: "Tshirts",
    price: "$14.23",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202602/7/0e851edaa511445340d2cc680634c12d.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D910677881280&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/dLwS_zV1ZxfPlKap5umsoJi6uDaRp1vK2iXRObAgUKtzNrdTAz6gNQ?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "SUPREME X HYSTERIC GLAMOUR TEE",
    category: "Tshirts",
    price: "$14.27",
    image: "https://img.alicdn.com/bao/uploaded/i1/3421444534/O1CN01CRPV8S1jMcmmySngs_!!3421444534.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D871616414168&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/rvfYSM3LYbbO3al2Nzoy1CmxL1I_PYHRW0m7HC_RNrlX69U1n-WQig?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NUMBER NINE KICK YOUR ASS TEE",
    category: "Tshirts",
    price: "$14.31",
    image: "https://img.alicdn.com/bao/uploaded/i3/2943390456/O1CN01SSGrRX1FEtYp8DuZk_!!2943390456.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D793393698046&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/yPSQhzoHbrAUI4LjjqKh3J2H8jJXPWEefSP-Y_juk1BSDmt9yGwFdw?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "MASTERMIND RHINESTONE TEE",
    category: "Tshirts",
    price: "$16",
    image: "https://img.alicdn.com/bao/uploaded/i4/3483485472/O1CN01YJgxSZ1qIEAuPPmwl_!!3483485472.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D752233274681&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/tmrkLKCK0Tqr4QD3sYbOsko9iU-70dRutBVb7QWVrYIS7SkEI_2pZQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "WLNEXT ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$32.38",
    image: "https://img.alicdn.com/bao/uploaded/i1/1124265575/O1CN01VKw8FU1r3Oxp9z87d_!!1124265575.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D749224137219&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/UbQ5GUd4d5rbhoKmKiQWXDm9SSwkZkjox6SxFO6nU0rFLvy4x0MNYg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "UVU INSIGNA ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$31.44",
    image: "https://si.geilicdn.com/wdseller1940384309-11f4000001982dab0b4d0a22d58f_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7513593962&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7513593962?ref=TX9V9N",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "Survet Flared joggers",
    category: "Pants",
    price: "$12",
    image: "https://si.geilicdn.com/open1840466345-252808396-6c6b000001958de5f7e70a8115c2_800_1000.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7536809461&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7536809461?ref=TX9V9N",
    tag: "RANDOM",
    rating: 3
  },
  {
    name: "GOLDEN GOOSE SUPER STAR",
    category: "Shoes",
    price: "$59.82",
    image: "https://si.geilicdn.com/wdseller1505219366-1c1d00000198eceeca7b0a210139_1174_1566.jpg",
    linkKakobuy: "https://ikako.vip/cqubs",
    linkUsfans: "https://usfans.com/product/3/7564078351?ref=TX9V9N",
    tag: "WWTOP / BEST",
    rating: 5
  },
  {
    name: "(BUDGET) HELLSTAR SHORTS",
    category: "Shorts",
    price: "$20.58",
    image: "./items/img-1796863858791.webp",
    linkKakobuy: "https://ikako.vip/qka4w",
    linkUsfans: "https://usfans.com/product/2/TunyDTZvdDb1Jb4HjXpUDPSfv7izcTAfZmdzrFTyFHljoTKEJf9YyT8",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "HYSTERIC GLAMOUR LONGSLEEVE",
    category: "Hoodies",
    price: "$23.9",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01CfgW5P1FEtiXMb5Wz~crop,0,128,768,768~_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/dh5zs",
    linkUsfans: "https://usfans.com/product/2/4xA_HlpywrEHAif4zXPBTQkWCBDvDwoWxzo_NigDbUXjGW0a0I2PQQ?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "(BUDGET) CORTEIZ HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$21.73",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01gxXgq31riAK6IVGnJ_!!2217847465664-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/h9m3h",
    linkUsfans: "https://usfans.com/product/1/849048451034?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "(BUDGET) CORTEIZ SWEATPANTS",
    category: "Pants",
    price: "$17.32",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01f2JUcJ1riALCl70fW_!!2217847465664-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/h9m3h",
    linkUsfans: "https://usfans.com/product/1/849048451034?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DERSCHUTZE SHORTS",
    category: "Shorts",
    price: "$18.89",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/22/0a449d60950d93f378222cdb347052c7.jpg",
    linkKakobuy: "https://ikako.vip/ykm3x",
    linkUsfans: "https://usfans.com/product/1/1031401531331?ref=TX9V9N",
    tag: "RANDOM BATCH",
    rating: 5
  },
  {
    name: "DROLAND MILLER MISA TEE",
    category: "Tshirts",
    price: "$11.33",
    image: "https://img.alicdn.com/bao/uploaded/i1/2212643669335/O1CN01y9hoP42IpUIVFF2Tl_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/zsztp",
    linkUsfans: "https://usfans.com/product/2/o6BFskSG7IOPT0gFYcVc-YAnZYYxRRu0EFVVoMVG_ohj1FstorFKXg?ref=TX9V9N",
    tag: "RANDOM BATCH",
    rating: 4
  },
  {
    name: "RANDOM WASHED TEE",
    category: "Tshirts",
    price: "$11.18",
    image: "https://img.alicdn.com/bao/uploaded/i1/1857205236/O1CN01Vd2GjE1oY8bwXxAzq_!!1857205236.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D699698744900&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/6o2hByqGppZoGc6MtoknvTGFO35RHY1kBQMQQ2zFABkdHW-7o_0rOA?ref=TX9V9N",
    tag: "RANDOM BATCH",
    rating: 4
  },
  {
    name: "BALENCIAGA BRITNEY T-SHIRT",
    category: "Tshirts",
    price: "$14.17",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01Ht7hI628s6RXw5HYG_!!2215450777987-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/a4svt",
    linkUsfans: "https://usfans.com/product/1/939227571473?ref=TX9V9N",
    tag: "RANDOM BATCH",
    rating: 4
  },
  {
    name: "AJ1 X TRAVIS",
    category: "Shoes",
    price: "$63 - 72",
    image: "https://si.geilicdn.com/wdseller1505219366-0c5a00000198343b658f0a2396f4_960_961.jpg",
    linkKakobuy: "https://ikako.vip/zn5kr",
    linkUsfans: "https://usfans.com/product/3/7780606117?ref=TX9V9N",
    tag: "PK 4.0/LJR",
    rating: 5
  },
  {
    name: "VETEMENTS ZURICH",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$56.83",
    image: "https://img.alicdn.com/bao/uploaded/i4/2210299185015/O1CN01ZfxYcp1muvO3pGJrk_!!2210299185015.jpg",
    linkKakobuy: "https://ikako.vip/vuqaj",
    linkUsfans: "https://usfans.com/product/2/8D_kkGCsLwOWp0TwDBSStVS0pWEyCN_RPkERsuihbCNDLUNoq0VIHg?ref=TX9V9N",
    tag: "VOGUE / BEST",
    rating: 5
  },
  {
    name: "HOMIXIDE GANG TOUR TEE",
    category: "Tshirts",
    price: "$11.52",
    image: "https://img.alicdn.com/bao/uploaded/i1/2212643669335/O1CN01JsaxDn2IpUF05WMXl_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/ed8kr",
    linkUsfans: "https://usfans.com/product/2/X4fMpGEB30RTq1PI7lqU2vbgQoLmWT8DKOpZBpsxtcOYcnrwjhZTAw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 3
  },
  {
    name: "NO E MOSEN LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$32.19",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202509/30/58fb6d15c4033af0b330e43ab210efb8.jpg",
    linkKakobuy: "https://ikako.vip/xdmpq",
    linkUsfans: "https://usfans.com/product/2/-vY8TGwE5N-EU-xfcj2MUkaCLn7a0G0bMEnPFugP6VnPAprYYwXjsg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "Air Max Plus Tn",
    category: "Shoes",
    price: "$23.63 - 32",
    image: "https://si.geilicdn.com/weidian1744790155-524b0000018cdbccae590a231418_1536_2048.jpg",
    linkKakobuy: "https://ikako.vip/8fa4d",
    linkUsfans: "https://www.usfans.com/product/3/6565730165?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 3
  },
  {
    name: "BUDGET MAISON MARGIELA T-SHIRT",
    category: "Tshirts",
    price: "$15.31",
    image: "./items/img-1796863986379.webp",
    linkKakobuy: "https://ikako.vip/yxnu2",
    linkUsfans: "https://usfans.com/product/2/XCaXbPFXlXSRYxw_x-lHzrkcQ_7_vIz4Vj6lGnlb9PvfY59aPnLpiO4?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "CARHARTT JACKETS [A LOT OF CW]",
    category: "Jackets",
    price: "$31.73 - 41.27",
    image: "./items/crhrtjackt.webp",
    linkKakobuy: "https://ikako.vip/gr5ma",
    linkUsfans: "https://usfans.com/product/1/743062544600?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "WEST COAST CHOPPERS HOODIE",
    category: "Hoodies",
    price: "$24.72",
    image: "https://si.geilicdn.com/open1624782517-1624782517-40d1000001990f7b63140a231226_1280_1707.jpg",
    linkKakobuy: "https://ikako.vip/5tbt5",
    linkUsfans: "https://usfans.com/product/3/7542163380?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "WEST COAST CHOPPERS T-SHIRTS",
    category: "Tshirt",
    price: "$10.31 - 12.27",
    image: "https://img.alicdn.com/bao/uploaded/i2/2210749411287/O1CN01QbLK5c1LNUqryJwck_!!2210749411287.jpg",
    linkKakobuy: "https://ikako.vip/m489a",
    linkUsfans: "https://usfans.com/product/2/N94RIgTVawwkl-gdVG51-s4XAu2PffRIvwfFf0N-_ZCZEYptif5b6g?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "RICK OWENS BIAS BOOTCUT JEANS",
    category: "Shorts",
    price: "$27.89",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/29/99a5dfd17759aea546184e92b8b1fdf7.jpg",
    linkKakobuy: "https://ikako.vip/u94wn",
    linkUsfans: "https://usfans.com/product/2/jwTrkt58SdhQJq7pshNJNAJTfW5LyQEYAZ8N-hkT5S7PijCNN8-Jqg?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "UNDERCOVER 03 TEE",
    category: "Tshirts",
    price: "$16.24",
    image: "https://img.alicdn.com/bao/uploaded/i4/2652892586/O1CN01laq0eg1UyRHYWO6Ib_!!2652892586.jpg",
    linkKakobuy: "https://ikako.vip/p52x4",
    linkUsfans: "https://usfans.com/product/2/VrZxbGQeYynVYYV_zBQXLXFWMZWv_kbzIp4v2gqkO1-0fD31C-rg1w?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "UNDERCOVER 10SS TEE 'GRACE JOURNAL'",
    category: "Tshirts",
    price: "$11.16",
    image: "https://img.alicdn.com/bao/uploaded/i4/2652892586/O1CN016H5Gte1UyRGxJlwq7_!!2652892586.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D907865244699",
    linkUsfans: "https://usfans.com/product/2/iA68jUa7R9WOBT6oQS6PALvWBkp32_0wbsH6LVNqef68VS7741QQFg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "UNDERCOVER 10SS TEE",
    category: "Tshirts",
    price: "$12.91",
    image: "https://img.alicdn.com/bao/uploaded/i1/2652892586/O1CN01u9yYnP1UyRHDoVhtW_!!2652892586.jpg",
    linkKakobuy: "https://ikako.vip/8knn9",
    linkUsfans: "https://usfans.com/product/2/Ul9eCvIXVWhhN6e6BmIbwsb_LvOzuhpUcGeJNhxIYIBfnfn02CGhNw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "UNDERCOVER THE VESH-CHES TEE",
    category: "Tshirts",
    price: "$16.25",
    image: "https://img.alicdn.com/bao/uploaded/i1/2652892586/O1CN01k4BIlw1UyRIKCmCx1_!!2652892586.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D946392353863",
    linkUsfans: "https://usfans.com/product/2/2uZ1Crd--DhaoIx9Iw678UvvbxFrCRPLcLHVYWNBio88xCDJiTB1qA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NUMBER NINE GUITAR TEE",
    category: "Tshirts",
    price: "$23.93",
    image: "https://img.alicdn.com/bao/uploaded/i3/2943390456/O1CN01WijceZ1FEtRAGUuUY_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D713152360154",
    linkUsfans: "https://usfans.com/product/2/9EHiiq9bQl5VOku24dvkbnbCE32179PiTfJyUlk9s1qYenRKbbvTvA?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE TEE (LETTERS)",
    category: "Tshirts",
    price: "$14.38",
    image: "https://img.alicdn.com/bao/uploaded/i3/2943390456/O1CN01aQostt1FEtZm3P9Gg_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/8ja72",
    linkUsfans: "https://usfans.com/product/2/lhiaotaiLbAB9l2mlT3oHecgsygALbqQyzE3LJiHQCOzj3DXxEwj1Q?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE SOVC TEE",
    category: "Tshirts",
    price: "$14.64",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01QNMsQZ1FEtZfvbVku_!!2943390456.jpg",
    linkKakobuy: "https://item.taobao.com/item.htm?id=811533361881",
    linkUsfans: "https://usfans.com/product/2/YyqY0y1p7ER1XVC0W2z640UcD4gcJjbxWH9UkjR7XywdH-hrB99wEA?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NOCTA HOTSTEP 2",
    category: "Shoes",
    price: "$60.39",
    image: "https://si.geilicdn.com/wdseller1745861162-202a0000019ad93b99780a20e672_1179_884.jpg",
    linkKakobuy: "https://ikako.vip/8m2uur",
    linkUsfans: "https://usfans.com/product/3/7783042962?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "UNDERCOVER 10AW LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$24.63",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01X0CYbH1FEtWMvrjxb_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/jbrdq",
    linkUsfans: "https://usfans.com/product/2/g34xvafJfgiuK9d8_UaaClZhl1l0sHps9WFd38A10NpRgk9SKnVexg?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "RICK OWENS FLARED PANTS",
    category: "Pants",
    price: "$28.39",
    image: "https://img.alicdn.com/bao/uploaded/i3/2214514093/O1CN01Q8Rq121g6e8wZQQMe_!!2214514093.jpg",
    linkKakobuy: "https://ikako.vip/v9kge",
    linkUsfans: "https://usfans.com/product/2/908704092173?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "RANDOM SUPREME T-SHIRTS",
    category: "Tshirts",
    price: "$10.79",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202604/30/584b7969a6c1717942f2535f6e8e2cfa.jpg",
    linkKakobuy: "https://ikako.vip/mbdr3",
    linkUsfans: "https://usfans.com/product/1/944517412239?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "HYSTERIC GLAMOUR BOB DYLAN TSHIRT",
    category: "Tshirts",
    price: "$12.66",
    image: "https://img.alicdn.com/bao/uploaded/i1/3926619803/O1CN01DwSH112MHpkO87CMD_!!3926619803.jpg",
    linkKakobuy: "https://ikako.vip/v4myt",
    linkUsfans: "https://usfans.com/product/2/zH2LKzmApg_tt5JuSXqmPxrOBHT4GlS_Q05D8tOLvciaM71ZWRNLrg?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "XAVIERSOBASED ANIME T-SHIRT",
    category: "Tshirts",
    price: "$20.86",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202604/17/c9cfbcbfefa773cb12dfa40b852f158f.jpg",
    linkKakobuy: "https://ikako.vip/gpy3w",
    linkUsfans: "https://usfans.com/product/2/1rIwfSm8DZFcuoaE3C5Uuvd6qzX6de7P6TAV1z3LGTeC2u6IkbT8-zI?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "GOTH MONEY RECORD TEE",
    category: "Tshirts",
    price: "$19.34",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN015G4fNA1gquA1olip3_!!2215791284194.png",
    linkKakobuy: "https://ikako.vip/jqpje",
    linkUsfans: "https://usfans.com/product/2/jTUJzrWzfd7JyJNJTNmyN35l_Z_z7917Feb8Cz1GIFqZ0Fu7O0p9pA?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "SALEM X BLADEE SILKROAD T-SHIRT",
    category: "Tshirts",
    price: "$20.83",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215791284194/O1CN01r1Tptf1gqu7WVDzgP_!!2215791284194.png",
    linkKakobuy: "https://ikako.vip/u8suf",
    linkUsfans: "https://usfans.com/product/2/-xvIMklcCR7ka1B3QTMantQylFpznvXJG9Xoo7_A55FIN-z6aGUx2w?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "HAUNTED MOUND T-SHIRT",
    category: "Tshirts",
    price: "$21.03",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215791284194/O1CN01uKtX2J1gquAhsa2jk_!!2215791284194.png",
    linkKakobuy: "https://ikako.vip/jya2g",
    linkUsfans: "https://usfans.com/product/2/IT-9WA9TpXpjfScDuppnxwWonWRtdbt5nswzsFGHAvBovFnB-z-uwg?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "I LOVE HAUNTED MOUND T-SHIRT",
    category: "Tshirts",
    price: "$15.51",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN01koPi4m1gqu4Hv35xv_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D810238559904",
    linkUsfans: "https://usfans.com/product/2/uhu9k1sXwrfNYUpQOBPLikqdwzHb96BQUVx0-TU5Gzi_ea1GbwteCw?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "CPFFM X SAINT MICHAEL T-SHIRT",
    category: "Tshirts",
    price: "$12.37",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01iKK7G7206uZu9ZDam_!!2837346801-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/ssdam",
    linkUsfans: "https://usfans.com/product/1/774276403487?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "RICK OWENS SHORTS",
    category: "Shorts",
    price: "$23.33",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214514093/O1CN01WRTJl81g6e36HloDN_!!2214514093.jpg",
    linkKakobuy: "https://ikako.vip/wvhkv",
    linkUsfans: "https://usfans.com/product/2/dnav2SN_CO_xpS8RhwkI04a-nZYzFFtaaxktpGa1qnv3vxEFhEtR-g?ref=TX9V9N",
    tag: "BUDGET",
    rating: 3
  },
  {
    name: "DERSCHUTZE TEE JAZZ V2",
    category: "Tshirts",
    price: "$13.82",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202604/17/65e8557ede53771a13c56eafdd94174d.jpg",
    linkKakobuy: "https://ikako.vip/z54nm",
    linkUsfans: "https://usfans.com/product/2/HC66CLhe2ulhzrYiJjHIc6K_xUnzapsIPm-ayEx2GBBwoGtp9YGE7w?ref=TX9V9N",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "DERSCHUTZE AWAKENING V2 TEE",
    category: "Tshirts",
    price: "$15.54",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/12/7379b1fe924ad27dd63b71781b23a537.jpg",
    linkKakobuy: "https://ikako.vip/82xs9",
    linkUsfans: "https://usfans.com/product/2/pxF83CJ-sG75I2P33UC9qLQDR1uM4QimoC6L3wIyNzHU0Giqtq5_yg?ref=TX9V9N",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "THAT'S AWFUL COUGH SYRUP HOODIE",
    category: "Hoodies",
    price: "$41.79",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214138141153/O1CN01Zd7aLN1KO7frE6Zq6_!!2214138141153.jpg",
    linkKakobuy: "https://ikako.vip/k8b78",
    linkUsfans: "https://usfans.com/product/2/YgBKIVtgE0USTIgTN0BP6Ep7p8boPhZvSvUK7vMmn6fpgEGS6SwFdA?ref=TX9V9N",
    tag: "PIKA / BEST",
    rating: 5
  },
  {
    name: "THAT'S AWFUL COUGH SYRUP HOODIE",
    category: "Hoodies",
    price: "$41.64",
    image: "https://img.alicdn.com/bao/uploaded/i3/2214138141153/O1CN01dZSjyu1KO7ftRrtq2_!!2214138141153.jpg",
    linkKakobuy: "https://ikako.vip/wsk2y",
    linkUsfans: "https://usfans.com/product/2/KahhwWWZ_Hpg3KYRujpWnefv6ft09WEfAJBSyunEoXmTzLJT8JPwZw?ref=TX9V9N",
    tag: "PIKA / BEST",
    rating: 5
  },
  {
    name: "VETE BRO ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$47.25",
    image: "https://img.alicdn.com/bao/uploaded/i2/2210299185015/O1CN01BGpy2z1muvO3peHpG~crop,62,0,1875,2500~_!!2210299185015.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D844916341750",
    linkUsfans: "https://usfans.com/product/2/Fd1c8ugdUYJdOqfVJKrDbTpXnCA_WHR7Odv5BjmYJ06sl9NJQL2LEw?ref=TX9V9N",
    tag: "VOGUE",
    rating: 5
  },
  {
    name: "NUMBER NINE SHIELD CREWNECK",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$40.24",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01WeIBlN1CUykcsqbG9_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D968237571225",
    linkUsfans: "https://usfans.com/product/2/y17tXzUKK2pGEr587rgLfpNNLumgGW_JaF1JzVqA6OUkEZpl_uha1A?ref=TX9V9N",
    tag: "(RANDOM) HONGSHENG",
    rating: 4
  },
  {
    name: "NUMBER NINE SOLOIST TEE",
    category: "Tshirts",
    price: "$24",
    image: "https://img.alicdn.com/bao/uploaded/i4/2943390456/O1CN01ZhvM7O1FEtREVOl4E_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D713153724831",
    linkUsfans: "https://usfans.com/product/2/QRRrVE2-YPT52PmOMT0zCn0hhhMV2R3zx1H9jwVO3cKa0t-fXql5ew?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE I LOVE GOTHAM TEE",
    category: "Tshirts",
    price: "$20.71",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01Mh3Dpd1FEtc2vVoCn_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/ju4bd",
    linkUsfans: "https://usfans.com/product/2/66I3_AArgAl39_xL3kIz__HVOEQljFV5XMg0-9H_XiZE4Cr6pHbGKw?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "UNDERCOVER EVA ELYSION TEE",
    category: "Tshirts",
    price: "$14.34",
    image: "https://img.alicdn.com/bao/uploaded/i3/2943390456/O1CN01hDRBHZ1FEtb1RQkUJ_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D834426605166",
    linkUsfans: "https://usfans.com/product/2/-0eBuqx3PbOZta7u7Yd9lHntISmEUreW8R_axBOX_pWsCaYgXhTKqQ?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "BALENCIAGA 3XL (BEST)",
    category: "Shoes",
    price: "$72",
    image: "https://si.geilicdn.com/pcitem1268847658-3d7e0000019515e5c1fb0a2303ee_1290_1290.jpg",
    linkKakobuy: "https://ikako.vip/fprtr",
    linkUsfans: "https://usfans.com/product/3/6229036205?ref=TX9V9N",
    tag: "ZC = BEST",
    rating: 5
  },
  {
    name: "DERSCHUTZE DENIM SHORTS",
    category: "Shorts",
    price: "$19.04",
    image: "https://kako-alosshk-pic.kakobuy.com/whg/202603/22/0a449d60950d93f378222cdb347052c7.jpg",
    linkKakobuy: "https://ikako.vip/ykm3x",
    linkUsfans: "https://usfans.com/product/1/1031401531331?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SMOKING BOY HOODIE",
    category: "Hoodies",
    price: "$31.71",
    image: "https://si.geilicdn.com/wdseller1995625455-41b00000019d24da6ee70a23047e_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/w695t",
    linkUsfans: "https://usfans.com/product/3/7717334619?ref=TX9V9N",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "BALENCIAGA TAPE T-SHIRT",
    category: "Tshirts",
    price: "$13",
    image: "https://si.geilicdn.com/wdseller1730445636-502f00000186ef745c1f0a22d246_1284_1503.jpg",
    linkKakobuy: "https://ikako.vip/j9du3",
    linkUsfans: "https://usfans.com/product/3/6149020617?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "BALENCIAGA STRIKE BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$84",
    image: "https://si.geilicdn.com/wdseller1268847658-362000000195e2bc23a10a2396f4_1290_1290.jpg",
    linkKakobuy: "https://ikako.vip/6vdc3",
    linkUsfans: "https://usfans.com/product/3/7435510687?ref=TX9V9N",
    tag: "GZ / EVGA",
    rating: 4
  },
  {
    name: "BALENCIAGA MICKEY SHOES",
    category: "Shoes",
    price: "$77",
    image: "https://si.geilicdn.com/wdseller1268847658-38c400000195e2c291610a2304a0_1080_1080.jpg",
    linkKakobuy: "https://ikako.vip/6vdc3",
    linkUsfans: "https://usfans.com/product/3/7435510687?ref=TX9V9N",
    tag: "GZ / EVGA",
    rating: 4
  },
  {
    name: "BALENCIAGA LAMBORGHINI LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$27.45",
    image: "https://img.alicdn.com/bao/uploaded/i4/3550899246/O1CN01RRhMbA2IAj5VkWYgV_!!3550899246.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D938199594257",
    linkUsfans: "https://usfans.com/product/2/ZeYc0S4kMzBuI6L74ns2N2SPAvwyTEjyhFasQuWYZq2LrmoZjQlCMQ?ref=TX9V9N",
    tag: "APEXMADE",
    rating: 5
  },
  {
    name: "MOWALOLA TANK TOP",
    category: "Tshirts",
    subcategory: "tank-tops",
    price: "$13",
    image: "https://img.alicdn.com/bao/uploaded/i3/2342244629/O1CN01YTPzYL1k48RSzXtM9_!!2342244629.jpg",
    linkKakobuy: "https://ikako.vip/37c9n",
    linkUsfans: "https://usfans.com/product/2/8oJtum0kjUlxrGeg5yfv0YyPxJ7DVVKG-Qpke1VVtiGex3MWEFZssw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "COINBASE LARP T-SHIRT",
    category: "Tshirts",
    price: "$16",
    image: "https://si.geilicdn.com/open1831483949-1831483949-1f110000019be4a161fe0a8115c2_3024_4032.jpg",
    linkKakobuy: "https://ikako.vip/xpf32",
    linkUsfans: "https://usfans.com/product/3/7659907941?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "KEN CARSON GREAT CHAOS TEE",
    category: "Tshirts",
    price: "$12",
    image: "https://img.alicdn.com/bao/uploaded/i2/2212643669335/O1CN01NJWVhz2IpUFxQXabh_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/ws4vd",
    linkUsfans: "https://usfans.com/product/2/q4qQFOODchmoacv1m7DiezDWR848jOctltGGc_g7md5nF4GxQQtjCw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "VETEMENTS INTERPOL TEE",
    category: "Tshirts",
    price: "$17",
    image: "https://img.alicdn.com/bao/uploaded/i2/2217868191481/O1CN014Aglbz1MoLdSpv9RA_!!2217868191481.jpg",
    linkKakobuy: "https://ikako.vip/ttknj",
    linkUsfans: "https://usfans.com/product/2/jsoLYX9nNlAodFkzmWJEN3lQaVuH__Xw86AURTAPVE_4R7lVHUxPdA?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 4
  },
  {
    name: "STUSSY X RICK OWENS T-SHIRT",
    category: "Tshirts",
    price: "$15",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01cP9Nnc1FEtI45h4pd_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/d54sn",
    linkUsfans: "https://usfans.com/product/2/Y14iwCWRz_fNsXDRl-XD9fdaepqqVvZuRjke9JiWeDJ-zq2eNjSO9A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "BUDGET CORTEIZ SHORTS",
    category: "Shorts",
    price: "$11.49",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01QOsDRi1zbJBZoe0vM_!!2215823446732-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/v6wsg",
    linkUsfans: "https://usfans.com/product/1/735102637544?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "BUDGET RHUDE SHORTS",
    category: "Shorts",
    price: "$17.93",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215032114223/O1CN01pQuK1h1h4BYVhoPD4_!!2215032114223.jpg",
    linkKakobuy: "https://ikako.vip/ktb6p",
    linkUsfans: "https://usfans.com/product/2/Zxtft2A94OjX2RjL1MhglF1JTahTBRGJAmviQkK0H7cl2wjGgYp70A?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "UP IN FLAMES SHORTS",
    category: "Shorts",
    price: "$14.53",
    image: "https://kk-oss-wh-sz.oss-cn-shenzhen.aliyuncs.com/whg/202605/12/3945f2d3ab1de19f8baf9cc439ceab15.jpg",
    linkKakobuy: "https://ikako.vip/gh5b9",
    linkUsfans: "https://usfans.com/product/2/PcSS78OIM6cReuXcMwsH4u2fPbt_AxmbFCArKl79JMQE9dclhkWeAGU?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "NEBRASKA LICENSE ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$28.20",
    image: "https://img.alicdn.com/bao/uploaded/i1/346392213/O1CN01y79YDM1SDbaEjDsf1_!!346392213.jpg",
    linkKakobuy: "https://ikako.vip/hmwac",
    linkUsfans: "https://usfans.com/product/2/UBsDSdT1TpBQTHdBylOGrSe96lq4qkJKy9s2jkEl4_6sQUtJad427A?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "NUMBER NINE ZIP UP HOODIE (LMYER)",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$40",
    image: "https://media.usfans.com/images/qc/20250806/2138c20a30e8452f9412aff29b1e7840.png",
    linkKakobuy: "https://ikako.vip/uxf3j",
    linkUsfans: "https://usfans.com/product/2/4AjtRshm9Vl-Y7G77a1FpSDEJeU9DTbLLtkpic65gGNqOgHSMWLYvQ?ref=TX9V9N",
    tag: "LMYER (BUDGET)",
    rating: 4
  },
  {
    name: "NUMBER NINE SHIELD HOODIE (BLUE)",
    category: "Hoodies",
    price: "$41.3",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN013eXWen1FEtiXWjEzR_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/t9by3",
    linkUsfans: "https://usfans.com/product/2/M68_j82DYoMBAJcKMH1EnSqvgQ27ZM_tz4qRz33XczL3qcurkYaLcJA?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE SHIELD GREEN CREWNECK",
    category: "Hoodies",
    price: "$39.70",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01lljFWz1FEti0CWjky_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/d7esy",
    linkUsfans: "https://usfans.com/product/2/ZpzCLwY9lEKc80JohcSnF9QK4JNPdvYbUu8ONJ_Mr2Ck1LfdkyPdSw?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "UNDERCOVER LUNAR T-SHIRT",
    category: "Tshirts",
    price: "$16.21",
    image: "https://img.alicdn.com/bao/uploaded/i3/2943390456/O1CN01kuwrP31FEtVsFRf8A_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/xh3eg",
    linkUsfans: "https://usfans.com/product/2/VO03UMoZTycua-tW0egQhy49a-G9BxTR8PW3keKTzP83-tNxzLqQow?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "UNDERCOVER CANDLE T-SHIRT",
    category: "Tshirts",
    price: "$10",
    image: "https://img.alicdn.com/bao/uploaded/i4/2219806430381/O1CN01nQMGqB1EgY1mRJmd9_!!2219806430381.heic",
    linkKakobuy: "https://ikako.vip/7y5dt",
    linkUsfans: "https://usfans.com/product/2/wSJFxg607RZCo6yI0SlcR1Dde6ACYsnB8LdXha6Ruyq6SOxVuOEH9qs?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NUMBERNINE HOODIE",
    category: "Hoodies",
    price: "$42",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01k7uYHE1CUymOrdtsb_!!2025450085.jpg",
    linkKakobuy: "https://ikako.vip/bpu4z",
    linkUsfans: "https://usfans.com/product/2/XV7z5iKwlW5i42pTr3sHMV0SA960DnCHWd0U-SEVPqh5WE933KlVeQU?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "GRAILZ MARINES  HOODIE",
    category: "Hoodies",
    price: "$29.30",
    image: "https://img.alicdn.com/bao/uploaded/i1/2201204187410/O1CN019cbovH24bpvivIIMI_!!2201204187410.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D963949247487",
    linkUsfans: "https://usfans.com/product/2/_LLqQ6XcSbS_83eCssBmoHf-rd682uSpdtK1t-JJMvfimjd4bKWjvg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NEW BALANCE 1906",
    category: "Shoes",
    price: "$36",
    image: "https://si.geilicdn.com/pcitem901870080011-588f00000198a566d6d80a239646_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/tgpcc",
    linkUsfans: "https://usfans.com/product/3/7611429333?ref=TX9V9N",
    tag: "M",
    rating: 4
  },
  {
    name: "NUMBER NINE HOODIE WHITE",
    category: "Hoodies",
    price: "$45",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01DGYwMU1CUymk76PsQ_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1015301702523",
    linkUsfans: "https://usfans.com/product/2/H3iMnCejHNJBnfllgoL4tLBdDeO8M6FnwcyTF7_RT4_3O8_1NquWu7Q?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "AIME LEON DORE HOODIE",
    category: "Hoodies",
    price: "$33.40",
    image: "./items/img-1796863264792.webp",
    linkKakobuy: "https://ikako.vip/qn8cw",
    linkUsfans: "https://usfans.com/product/2/oyIFJ3FKG7wUuEWiXAZg-qDJ7XL0SsOYBUHXvifHr3JeMR7sBmdVKg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "ANONYMOUS CLUB SWEATPANTS",
    category: "Pants",
    price: "$45",
    image: "https://img.alicdn.com/bao/uploaded/i4/2210299185015/O1CN01fXkrdQ1muvITGPzeE_!!2210299185015.png",
    linkKakobuy: "https://ikako.vip/uhdza",
    linkUsfans: "https://usfans.com/product/2/828582071498?ref=TX9V9N",
    tag: "VOGUE",
    rating: 4
  },
  {
    name: "ALICE HOLLYWOOD TEE",
    category: "Tshirts",
    price: "$16.5",
    image: "https://img.alicdn.com/imgextra/i3/2214656006513/O1CN01D8rdMg1xz0eRN4DC8_!!2214656006513.jpg",
    linkKakobuy: "https://ikako.vip/mm8se",
    linkUsfans: "https://usfans.com/product/2/Z4rcPKkpNqJeNNXtgrAsDg7awnQ-92qntYmQfDbdsE-A6v9W-Iihog?ref=TX9V9N",
    tag: "K8",
    rating: 4
  },
  {
    name: "VIVIENNE WESTWOOD TEE",
    category: "Tshirts",
    price: "$31.40",
    image: "https://img.alicdn.com/bao/uploaded/i3/1114566/O1CN01Sthit71jbHUqqB8Je_!!1114566.jpg",
    linkKakobuy: "https://ikako.vip/2hppg",
    linkUsfans: "https://usfans.com/product/2/BcyZ6m5Dco6wDYttubAj0OhRi3eHnxlIu6I8mmwCewaePrhPsHS4Lg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ERD TEE",
    category: "Tshirts",
    price: "$26.68",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215800851954/O1CN013RGc5P1QIys5jpc6g_!!2215800851954.jpg",
    linkKakobuy: "https://ikako.vip/ehz5z",
    linkUsfans: "https://usfans.com/product/2/iw_K1f9LiQ8FZ0__8Q3lT6yEbmNX-ciR3IvYoWOCyTySVgPqvvCt0g?ref=TX9V9N",
    tag: "暗号made",
    rating: 5
  },
  {
    name: "POLIZEI TEE",
    category: "Tshirts",
    price: "$26.68",
    image: "https://img.alicdn.com/bao/uploaded/i1/2909580396/O1CN01CcCY2i1EnPhFzbBaX_!!2909580396.jpg",
    linkKakobuy: "https://ikako.vip/43cjf",
    linkUsfans: "https://usfans.com/product/2/uoTTGnOyXZipoAIgNuSKhhuGLbyay_uutSYPp64rg3MkOc8hC8RZVQ?ref=TX9V9N",
    tag: "BOUND2",
    rating: 5
  },
  {
    name: "NETTSPEND HOODIE",
    category: "Hoodies",
    price: "$39.80",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN01AGOZZK1gquAThWfPH_!!2215791284194.png",
    linkKakobuy: "https://ikako.vip/2xrf5",
    linkUsfans: "https://usfans.com/product/2/XKrSQqMgK60C3IAyzs9M-mXhDJuywRGQhy-mGphkzq9woem9cSf9zA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 3
  },
  {
    name: "I WANNA BE FAMOUS HOODIE",
    category: "Hoodies",
    price: "$15",
    image: "https://img.alicdn.com/bao/uploaded/i3/2143400835/O1CN01beGPqa1I2TnO0gceR~crop,0,180,1440,1440~_!!2143400835.jpg",
    linkKakobuy: "https://ikako.vip/753yw",
    linkUsfans: "https://usfans.com/product/2/QJ1Iy4YEzVd2LF-mEbd0-EXqa_JjXl8KfwM69h5tf53HHvNDbeU1uA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 3
  },
  {
    name: "HYSTERIC GLAMOUR BEAR TEE",
    category: "Tshirts",
    price: "$23",
    image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01kyNpZL1RR3eC5PGdI_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1046418982983",
    linkUsfans: "https://usfans.com/product/2/8RcdSn8Ti-LojhgfnenjwMZfZ_GEjzQNejLg6GDxTpzIIbeVJSMGuts?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "CSONLINE TEE",
    category: "Tshirts",
    price: "$31.50",
    image: "https://img.alicdn.com/bao/uploaded/i3/728515915/O1CN01MnuhUH1tZ7mOR2vfv_!!728515915.jpg",
    linkKakobuy: "https://ikako.vip/swerj",
    linkUsfans: "https://usfans.com/product/2/58CEeDsL-C4uUzbJ14FIZV55DarEpZCwZIKl4Ma8oqPrz2VChzTVEA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CB SHORTS",
    category: "Shorts",
    price: "$25.3",
    image: "https://media.usfans.com/2026/05/23/142933/b6d48b2d-de94-404f-a609-acc5b198c793.jpg",
    linkKakobuy: "https://ikako.vip/pzu29",
    linkUsfans: "https://usfans.com/product/2/PM6tiDfbG87SJAwG8ep260ftZsUfuPGU-oh2dp5CdlSE4GHW00L38mE?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "GARMS SHORTS",
    category: "Shorts",
    price: "$27",
    image: "https://media.usfans.com/2026/05/28/140344/a39cd1f4-9137-4d93-be2a-6dc1bc4e89fd.jpg",
    linkKakobuy: "https://ikako.vip/squp3",
    linkUsfans: "https://usfans.com/product/2/HbJnHVw4KIKSd9lNuiSox5_9IWnjSFeYodkPzjBqTCniJdgh-AuwFQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NIKE TECH SHORTS (BUDGET)",
    category: "Shorts",
    price: "$10.6",
    image: "https://kk-oss-wh-hk.kakobuy.com/whg/202605/29/911872b95df894af5101bebb58d994bb.jpg",
    linkKakobuy: "https://ikako.vip/6z86s",
    linkUsfans: "https://usfans.com/product/1/798929144098?ref=TX9V9N",
    tag: "BUDGET",
    rating: 3
  },
  {
    name: "MUAY THAI SHORTS",
    category: "Shorts",
    price: "$9.56",
    image: "https://media.usfans.com/2026/05/26/110339/9151d7b7-0ff3-47bd-98f7-6f5d9f2284eb.jpg",
    linkKakobuy: "https://ikako.vip/x7bnh",
    linkUsfans: "https://usfans.com/product/2/603053819761?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "MERTRA SHORTS",
    category: "Shorts",
    price: "$22.01",
    image: "https://media.usfans.com/2026/05/29/170442/f3b051b5-ec0c-4cd3-91ab-a89dab3499f9.jpg",
    linkKakobuy: "https://ikako.vip/rghrs",
    linkUsfans: "https://usfans.com/product/3/7757011512?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA SHORTS",
    category: "Shorts",
    price: "$22.01",
    image: "https://media.usfans.com/2026/05/26/111355/d3f7ea55-e960-40a9-9f27-35c4bf22c674.jpg",
    linkKakobuy: "https://ikako.vip/gjvqt",
    linkUsfans: "https://usfans.com/product/3/7542377914?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA SHORTS",
    category: "Shorts",
    price: "$24.50",
    image: "https://media.usfans.com/2026/05/21/143548/7dda9e05-7d59-42b4-b741-7be9d8854528.jpg",
    linkKakobuy: "https://ikako.vip/xqgrw",
    linkUsfans: "https://usfans.com/product/3/7542377914?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA SHORTS",
    category: "Shorts",
    price: "$22.01",
    image: "https://media.usfans.com/2026/05/24/201343/865e80a3-7c53-400e-82d0-abbedf37093e.jpg",
    linkKakobuy: "https://ikako.vip/qhjx7",
    linkUsfans: "https://usfans.com/product/3/7477715896?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA SHORTS",
    category: "Shorts",
    price: "$22.01",
    image: "https://media.usfans.com/2026/05/26/133532/b5a294f4-c28c-42f6-9e3a-0c64aa2c262a.jpg",
    linkKakobuy: "https://ikako.vip/6kdev",
    linkUsfans: "https://usfans.com/product/3/7436855327?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "PEACEINWAR CHAOS HOODIE",
    category: "Hoodies",
    price: "$33.91",
    image: "https://si.geilicdn.com/wdseller1995625455-0a2c0000019d4e14672d0a239839_2560_3413.jpg",
    linkKakobuy: "https://ikako.vip/3p6ccu",
    linkUsfans: "https://usfans.com/product/3/7724592269?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PEACEINWAR EU HOODIE",
    category: "Hoodies",
    price: "$34.10",
    image: "https://si.geilicdn.com/wdseller1995625455-69720000019e301bed8a0a23b4f4_3025_3026.jpg",
    linkKakobuy: "https://ikako.vip/pnzu3",
    linkUsfans: "https://usfans.com/product/3/7768749330?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PEACEINWAR AIRBONE ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$45.48",
    image: "https://si.geilicdn.com/wdseller1995625455-7eec0000019dd830c1ff0a23c191_3025_3026.jpg",
    linkKakobuy: "https://ikako.vip/x9axd",
    linkUsfans: "https://usfans.com/product/3/7752775014?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PEACEINWAR RED STAR EMBRO HOODIE",
    category: "Hoodies",
    price: "$37.40",
    image: "https://si.geilicdn.com/wdseller1995625455-525c0000019daa24ef4d0a210247_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/qtkuf",
    linkUsfans: "https://usfans.com/product/3/7740280121?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "420 GSM SHORTS",
    category: "Shorts",
    price: "$18.17",
    image: "https://img.alicdn.com/imgextra/i4/808386976/O1CN01a1OAnh21P42TPyWAS_!!808386976.jpg",
    linkKakobuy: "https://ikako.vip/utghb",
    linkUsfans: "https://usfans.com/product/2/95Gr89py7T-zbc1gCOqeqf2P7M1IflH-jzDEmw9dOtGlfhCBaxwZhQ?ref=TX9V9N",
    tag: "UNIONKINGDOM",
    rating: 5
  },
  {
    name: "360 GSM SHORTS",
    category: "Shorts",
    price: "$16.80",
    image: "https://img.alicdn.com/bao/uploaded/i1/808386976/O1CN01J2lQZG21P3zB4jXlI_!!808386976.jpg",
    linkKakobuy: "https://ikako.vip/jrpkn",
    linkUsfans: "https://usfans.com/product/2/-7bVm2zG9qqtas2gP5SYtEoOc5n4Ua0dtAUDvEAlKMqoYE-l4btvUQ?ref=TX9V9N",
    tag: "UNIONKINGDOM",
    rating: 5
  },
  {
    name: "UNDERCOVER 03 TEE",
    category: "Tshirts",
    price: "$24",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01VND1991FEtVykLiFZ_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/g2869",
    linkUsfans: "https://usfans.com/product/2/uIHLOwpGaVNpLJD6JAzQyfFf516glhgWfeZ6tRJ1sBswOqnLXVzaTQ?ref=TX9V9N",
    tag: "LMYER",
    rating: 5
  },
  {
    name: "PEACEINWAR SHORTS",
    category: "Shorts",
    price: "$15.90",
    image: "https://si.geilicdn.com/wdseller1995625455-5f070000019d19f23cb90a240147_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/f5vz5q",
    linkUsfans: "https://usfans.com/product/3/7715097759?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "BULLETPROOF TEE",
    category: "Tshirts",
    price: "$15.90",
    image: "https://si.geilicdn.com/wdseller1995625455-66390000019d6c1d93a90a230449_3025_3026.jpg",
    linkKakobuy: "https://ikako.vip/e8uv8",
    linkUsfans: "https://usfans.com/product/3/7731863590?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR PARTY TEE",
    category: "Tshirts",
    price: "$23.01",
    image: "https://img.alicdn.com/bao/uploaded/i3/2126072107/O1CN01dsprjO1RR3dkOld5A_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1034814361803",
    linkUsfans: "https://usfans.com/product/2/cjewHLtz4yGZOc0Jag12acNmrZ47JloAraZISSgwFIrb7hkgOv0oV2A?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "IDLT BLANK TEE",
    category: "Tshirts",
    price: "$4.80",
    image: "https://img.alicdn.com/bao/uploaded/i4/1566784/O1CN01LvFB0m1zz7ylH08Jw_!!1566784.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D615825547877",
    linkUsfans: "https://usfans.com/product/2/h2YWAucSNCtJarnPuRkRQ7LFBgADy1y5p4aDGx8ruwkXlMXuuDECQg?ref=TX9V9N",
    tag: "IDLT",
    rating: 5
  },
  {
    name: "NUMBERNINE MIRROR TEE",
    category: "Tshirts",
    price: "$27.28",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01LZz4BU1CUyiTEb4FT_!!2025450085.jpg",
    linkKakobuy: "https://ikako.vip/yrp7d",
    linkUsfans: "https://usfans.com/product/2/-hy-xUU8F9t5LAeTHS7oSwWDFmJNVvu31o431eahvGPOcgEoXCqL8g?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "RYE PORNSTAR TEE",
    category: "Tshirts",
    price: "$23",
    image: "https://img.alicdn.com/bao/uploaded/i3/1955315533/O1CN01zDFQhD1qkATW1vkjR_!!1955315533.jpg",
    linkKakobuy: "https://ikako.vip/j25mc",
    linkUsfans: "https://usfans.com/product/2/WlDiCvO0Wz5X3bv7HYSbDd0IBGvpNknlEZovNHFUBC7cXDDu_KPpSA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NETTSPEND T-SHIRT",
    category: "Tshirts",
    price: "$22.5",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215791284194/O1CN01tqWTPp1gquAIKTwWo_!!2215791284194.png",
    linkKakobuy: "https://ikako.vip/ae52z",
    linkUsfans: "https://usfans.com/product/2/-QScCpLXwsU3vlFeSnJR_FU__09DCzBs3veVA4YwY3nHM5lgwSZVSg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "RANDOM CAMO SHORTS",
    category: "Shorts",
    price: "$9.03",
    image: "https://img.alicdn.com/bao/uploaded/i4/2730747287/O1CN01ctcimt23hV6YwB1Qo_!!2730747287.jpg",
    linkKakobuy: "https://ikako.vip/ngnws",
    linkUsfans: "https://usfans.com/product/2/Fp-ZLYIPTAh8mdX5ezq9cgx2SW-6WWiGsQJeF3rZfAgsdMlmCo_Avw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "BAPE X CHROME HEARTS TEE",
    category: "Tshirts",
    price: "$9.3",
    image: "https://si.geilicdn.com/open1831483949-1831483949-25ea0000019c1339d3670a231226_800_800.jpg",
    linkKakobuy: "https://ikako.vip/7ssk9",
    linkUsfans: "https://usfans.com/product/3/7684853494?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "NUMBER NINE T-SHIRT",
    category: "Tshirts",
    price: "$14.67",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01Ouqaas1FEtbvGWPN4_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/c3bk6",
    linkUsfans: "https://usfans.com/product/2/OsPphev-_aJgQVSLnwdXijQH5MLGmVW1Xj9veqwY78Xkv3uZs0Atyw?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE SHIELD T-SHIRT",
    category: "Tshirts",
    price: "$21.01",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01NOrj7B1FEtck373Gt_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/gvwbh",
    linkUsfans: "https://usfans.com/product/2/oYuHWLNHn0Ik-MZguKo27OpWHOLyGT87ksSk-1CSD78LVIyS2GF4-A?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "NUMBER NINE ROLLING STONES T-SHIRT",
    category: "Tshirts",
    price: "$21.26",
    image: "https://img.alicdn.com/bao/uploaded/i4/2943390456/O1CN0177SLaG1FEtg0TnRuv_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/h58xb",
    linkUsfans: "https://usfans.com/product/2/zFqkuFfdKR5CWnNao8jSjzJr0vw0z21V5_OqR9bgJbttxaBWezHuvQ?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "PHILIP PLEIN T-SHIRTS",
    category: "Tshirts",
    price: "$11.23",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01qRRMZ11vhUFxbZOcA_!!4089116204-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/puaj3",
    linkUsfans: "https://usfans.com/product/1/709550858740?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "SUPREME T-SHIRT",
    category: "Tshirts",
    price: "$16.47",
    image: "https://media.usfans.com/PDA/b64881bb-ba2c-4aa2-a3d2-20f6e8d89dda.jpg",
    linkKakobuy: "https://ikako.vip/n2gsv",
    linkUsfans: "https://usfans.com/product/2/Rw6Gz0FBzKyJ5MxZu2mxref-NNNMloCfHOx-oE1nzEj98-oy-HU-mg?ref=TX9V9N",
    tag: "BEST/TEENAGECLUB",
    rating: 4
  },
  {
    name: "REVENGE T-SHIRTS",
    category: "Tshirts",
    price: "$11",
    image: "https://img.alicdn.com/bao/uploaded/i4/2196894558/O1CN01w1NYPY1jXbzpSi1vv_!!2196894558.jpg",
    linkKakobuy: "https://ikako.vip/u27xb",
    linkUsfans: "https://usfans.com/product/2/2VKqEnd-QJZ_ohZRi1Q898i4mlXn9ISBdMSsUJetxhlVg19oP4-fsA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "BAPE T-SHIRTS",
    category: "Tshirts",
    price: "$8",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01KSTgYG24yjjaG6mlO_!!2220333237460-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/cvutw",
    linkUsfans: "https://usfans.com/product/1/965138963696?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "MARLBORO T-SHIRT",
    category: "Tshirts",
    price: "$7.90",
    image: "https://si.geilicdn.com/open1624782517-1624782517-5bf8000001976e158b7a0aa043be_800_800.jpg",
    linkKakobuy: "https://ikako.vip/9uqhq",
    linkUsfans: "https://usfans.com/product/3/7491104385?ref=TX9V9N",
    tag: "BUDGET",
    rating: 2
  },
  {
    name: "CDG BULLETPROOF T-SHIRT",
    category: "Tshirts",
    price: "$16.80",
    image: "./items/cdgbulletproof.webp",
    linkKakobuy: "https://ikako.vip/r9kfx",
    linkUsfans: "https://usfans.com/product/2/L0ywc7taH-UE5Nkn3yAWjwCWNK3bVspAJ8kGLly8pv9HdjrVKNmyNfM?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "MERTRA T-SHIRT",
    category: "Tshirts",
    price: "$15.23",
    image: "./items/mertrat-shirt.webp",
    linkKakobuy: "https://ikako.vip/rdsvm",
    linkUsfans: "https://usfans.com/product/3/7731952360?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA SCORPION T-SHIRT",
    category: "Tshirts",
    price: "$15.23",
    image: "https://si.geilicdn.com/wdseller1940384309-77ea0000019dc7168c660a20e273_1320_1320.jpg",
    linkKakobuy: "https://ikako.vip/jg4df",
    linkUsfans: "https://usfans.com/product/3/7748825466?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA T-SHIRT",
    category: "Tshirts",
    price: "$17.40",
    image: "https://si.geilicdn.com/wdseller1940384309-332d0000019d951f63080a239846_1320_1320.jpg",
    linkKakobuy: "https://ikako.vip/2expg",
    linkUsfans: "https://usfans.com/product/3/7740052070?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA X UMBRO T-SHIRT",
    category: "Tshirts",
    price: "$15.71",
    image: "https://media.usfans.com/2026/06/11/145439/30ce2dd2-c77a-491a-abbc-1568a73490d7.jpg",
    linkKakobuy: "https://ikako.vip/2jquc",
    linkUsfans: "https://usfans.com/product/3/7626287656?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "MERTRA T-SHIRT",
    category: "Tshirts",
    price: "$12.67",
    image: "https://media.usfans.com/2026/06/15/221937/73845d10-aa7d-4898-a799-d95d0152022e.jpg",
    linkKakobuy: "https://ikako.vip/qztgh6",
    linkUsfans: "https://usfans.com/product/3/7450387265?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "SUPREME X MM6 MONEY T-SHIRT",
    category: "Tshirts",
    price: "$14.3",
    image: "https://cdn.doppel.fit/JTwGxTuF9plYmjYwFoMCQutFGmR2vYa1nETDr2bgeBg/rs:fill:1920/q:85/f:webp/VEFPQkFPLzEwNTQ5NzQzNDY1NTAva2Frb2J1eV8xNDRmbGJ5cHkwZWtwc3J5NmduYzVvL3dhdGVybWFya2VkL2E5YzY2MDA5MzE2MmRlNDkxNmQ2ZTg0OWUzNWIzOWEzLndlYnA",
    linkKakobuy: "https://ikako.vip/6dazr",
    linkUsfans: "https://usfans.com/product/2/YjOzYTCDKMMp9G0G8BSTPgj9vnsqRPQ6dUgdzMe4bNAi-rcxCha7RZ0?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NETTSPEND EARLY LIFE CRISIS T-SHIRT",
    category: "Tshirts",
    price: "$11.80",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01MNIfUF2IpULm5h0tt_!!2212643669335.jpg",
    linkKakobuy: "https://item.taobao.com/item.htm?id=956865408575",
    linkUsfans: "https://usfans.com/product/2/1Za8eutEfgroYoFzGm-PVgR4MT3otBMlB8kjtPsdvsHNqVoge6DxWQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "PESO SLIM FIT T-SHIRT",
    category: "Tshirts",
    price: "$13",
    image: "https://img.alicdn.com/bao/uploaded/i4/2217868191481/O1CN01QSdbsV1MoLeBkuLAA_!!2217868191481.jpg",
    linkKakobuy: "https://ikako.vip/thduq",
    linkUsfans: "https://usfans.com/product/2/GzYrCW3B9V7vunZY_MK33djt88FtLS8aCp5z0t62T6CH5FFYK-C5sA?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 4
  },
  {
    name: "GALLERY DEPT T-SHIRTS",
    category: "Tshirts",
    price: "$16.45",
    image: "https://img.alicdn.com/bao/uploaded/i3/727551888/O1CN012c6ogw1PokrA7yscq_!!727551888.png",
    linkKakobuy: "https://ikako.vip/tdnha",
    linkUsfans: "https://usfans.com/product/2/wSj982vN99_iC65ZkbuxiczGvpwMOtRFjHpMw0MyhSBcTx3HsO-iyg?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 4
  },
  {
    name: "BILLIONAIRE STUDIOS T-SHIRTS",
    category: "Tshirts",
    price: "$12.85",
    image: "https://img.alicdn.com/bao/uploaded/i4/2217868191481/O1CN01IoUrmD1MoLZro24mz_!!2217868191481.jpg",
    linkKakobuy: "https://ikako.vip/8ubbd",
    linkUsfans: "https://usfans.com/product/2/q5kqpnwGOvUcAE7EGbR0DTDi84710NVDA8UG7iAJFAoXmmEmWuiZPg?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 4
  },
  {
    name: "ESSENTIALS NBA T-SHIRTS",
    category: "Tshirts",
    price: "$13.15",
    image: "https://media.usfans.com/2026/06/08/094450/67846d31-f0f9-45c3-afa2-377a09854dc5.jpg",
    linkKakobuy: "https://ikako.vip/9dp3d",
    linkUsfans: "https://usfans.com/product/1/983510390062?ref=TX9V9N",
    tag: "YISHAN",
    rating: 4
  },
  {
    name: "WARREN LOTAS T-SHIRTS",
    category: "Tshirts",
    price: "$12.95",
    image: "https://media.usfans.com/PDA/4117ce5c-7e2a-4e38-8738-6c5f2023b551.jpg",
    linkKakobuy: "https://ikako.vip/6suem",
    linkUsfans: "https://usfans.com/product/2/xpAZ20RZnP-MsvdPcMDDY_lGDajfGdPstPpQoE6w0GFzm7YZdtmKgA?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 4
  },
  {
    name: "JADED LONDON JORTS",
    category: "Shorts",
    price: "$27.70",
    image: "https://img.alicdn.com/bao/uploaded/i1/3482427204/O1CN010PlDE7235UJl6dmGB_!!3482427204.jpg",
    linkKakobuy: "https://ikako.vip/zf5mv",
    linkUsfans: "https://usfans.com/product/2/nZsLXHsHwm0uMBjAgJ2q_HQcZL5Jo7ITxuIRm6SZHw5w0L99ozNzZg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "WARREN LOTAS CARD SHORTS",
    category: "Shorts",
    price: "$32.80",
    image: "https://media.usfans.com/PDA/d6ca78ea-753c-4dff-ab45-fcf8db5bfc81.jpg",
    linkKakobuy: "https://ikako.vip/zwgu9",
    linkUsfans: "https://usfans.com/product/2/vNxnSmtAtIymfaUIvTyWS5oEGJURhdF8UKy89Y_syrp9ekh7a6sOBw?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 4
  },
  {
    name: "PEACEINWAR BURGUNDY HOODIE",
    category: "Hoodies",
    price: "$31.74",
    image: "https://si.geilicdn.com/wdseller1995625455-41c60000019e982431ef0a23138d_3025_3025.jpg",
    linkKakobuy: "https://ikako.vip/58nuwv",
    linkUsfans: "https://usfans.com/product/3/7783542378?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "UPINFLAMES ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$32",
    image: "https://si.geilicdn.com/wdseller1940384309-64120000019ab6e9e9b50a239839_1320_1320.jpg",
    linkKakobuy: "https://ikako.vip/bk6p6",
    linkUsfans: "https://usfans.com/product/3/7618089240?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "DERSCHUTZE CREWNECK",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$26.5",
    image: "https://si.geilicdn.com/wdseller1940384309-4ecb0000019b0944df710a23c191_1320_1320.jpg",
    linkKakobuy: "https://ikako.vip/7r6mf",
    linkUsfans: "https://usfans.com/product/3/7632920062?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "GENESIS HOODIE",
    category: "Hoodies",
    price: "$37.7",
    image: "https://si.geilicdn.com/wdseller1995625455-0ab20000019bd51822e60a23b4f4_1290_1720.jpg",
    linkKakobuy: "https://ikako.vip/r74qz5",
    linkUsfans: "https://usfans.com/product/3/7668640086?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "DERSCHUTZE BLOSSOM HOODIE",
    category: "Hoodies",
    price: "$32",
    image: "https://si.geilicdn.com/wdseller1940384309-0b7a0000019b4fabdf8b0a23c191_1320_1320.jpg",
    linkKakobuy: "https://ikako.vip/m67qn",
    linkUsfans: "https://usfans.com/product/3/7644873700?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "NUMBER NINE HOODIE (WHITE BLACK)",
    category: "Hoodies",
    price: "$41.16",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01QzFRW91CUyld1P1FC_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D990513962818",
    linkUsfans: "https://usfans.com/product/2/9r-4ifn_oLET5l6zKE2muucVHAqEk2ChwrgLdN_sHuiu69tbND-cig?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "PROTOCOL + HOODIE",
    category: "Hoodies",
    price: "$26.4",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN0153cBRt1TjUoIXq57p_!!2208944992418-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/r8wjw",
    linkUsfans: "https://usfans.com/product/1/1020996583796?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "HOMIXIDE GANG TEE",
    category: "Tshirts",
    price: "$11.6",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01rkgduE2IpUJ7EjSu2_!!2212643669335.png",
    linkKakobuy: "https://ikako.vip/arq76",
    linkUsfans: "https://usfans.com/product/2/c-hNpPBxfolGMXU87HdMkOGhU5gDEnZW4OMaHNLbCurD-LX7mNIvUQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NUMBER NINE  CRYING SKULL TEE",
    category: "Tshirts",
    price: "$25.88",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01t7k9DU1CUyjEInDlP_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D935965063489",
    linkUsfans: "https://usfans.com/product/2/5xNC9MsxSNmCon5VMhaLKvEMPCqT8FqP2IqpUPhWNDeNACzSZU6QYA?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "NUMBER NINE NECKLACE TEE (HONGSHENG)",
    category: "Tshirts",
    price: "$25.84",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01EEQEuf1CUyhur8OOy_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D900724060340",
    linkUsfans: "https://usfans.com/product/2/Z0QVFrrB_6qzYozUkeXyEHztJSxtBajs6ieBaQmnEZtKaylN44CVCQ?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "UNDERCOVER DRACULA TEE",
    category: "Tshirts",
    price: "$31",
    image: "https://img.alicdn.com/bao/uploaded/i3/2210534265651/O1CN01OeElo41rcDE6LbnZ5_!!2210534265651.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D928509582358",
    linkUsfans: "https://usfans.com/product/2/UtQFmuvdtgIzBpc9GEioN1Xp3u30Do6yYT06E70LNy7jjasRXlV7tA?ref=TX9V9N",
    tag: "SLEEPBOY",
    rating: 4
  },
  {
    name: "TRAVIS SCOTT TSHIRTS",
    category: "Tshirts",
    price: "$7.99",
    image: "https://img.alicdn.com/bao/uploaded/i3/1034922469/O1CN01tTFbJQ1U6qi6Akw6Q_!!1034922469.jpg",
    linkKakobuy: "https://ikako.vip/3hkhy",
    linkUsfans: "https://usfans.com/product/2/0J7-pnT49WNX0_3-iDkfxXThiCi8VBnNwUk8rjqzk-dz1YpkajRiwA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "NIKE X NOCTA TSHIRTS",
    category: "Tshirts",
    price: "$7.99",
    image: "https://media.usfans.com/2026/07/04/131643/8d6319c3-e7de-4536-8b04-774a9868f8de.jpg",
    linkKakobuy: "https://ikako.vip/rbfng",
    linkUsfans: "https://usfans.com/product/1/934169404988?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "CDG LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$9.30",
    image: "https://cbu01.alicdn.com/img/ibank/20215983421_702400057.jpg",
    linkKakobuy: "https://ikako.vip/scscx",
    linkUsfans: "https://usfans.com/product/1/776834980271?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "NETTSPEND T-SHIRT",
    category: "Tshirts",
    price: "$11.38",
    image: "https://img.alicdn.com/bao/uploaded/i1/2212643669335/O1CN016NFbEe2IpULGTpUtK_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/htnuq",
    linkUsfans: "https://usfans.com/product/2/pp-TUY48_sAbUtynVamp5i0W0rjUw4wfZzaXOQzDF8jY6VDmXnhkwA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "DESTROY LONELY TEE",
    category: "Tshirts",
    price: "$11.50",
    image: "https://img.alicdn.com/bao/uploaded/i2/2212643669335/O1CN01uT7Jr12IpUO0bx4W2_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/e9fsu",
    linkUsfans: "https://usfans.com/product/2/fOzNkv4-l038d623vKUaE863RRveHN-bd89x-tKQunL1LzeC0J-wItc?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NETTSPEND SILENCE TEE",
    category: "Tshirts",
    price: "$20.85",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215791284194/O1CN01JNRfFV1gquCVBXXv9_!!2215791284194.png",
    linkKakobuy: "https://ikako.vip/5cuq6",
    linkUsfans: "https://usfans.com/product/2/xxkFFuMKSYmufkf6Im9udb2AdYHHIGeGoJ20PCzwknBQECXSSyppIA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "YEAT 2ALIVE TEE",
    category: "Tshirts",
    price: "$11.4",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212643669335/O1CN01CMlxDH2IpUPNyAZrJ_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/nccsbv",
    linkUsfans: "https://usfans.com/product/2/mOV2Hn_yyuGLvC3S9lTIWo-NeJdGuJ2dovpggpvO0JaZpsy7WhpcakY?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "VETEMENTS BRO TEE",
    category: "Tshirts",
    price: "$27.59",
    image: "https://img.alicdn.com/bao/uploaded/i2/3822597683/O1CN01GUSaPu26cs3NWG2De~crop,714,0,4284,4284~_!!3822597683.jpg",
    linkKakobuy: "https://ikako.vip/37yfu",
    linkUsfans: "https://usfans.com/product/2/mikkp-wl4B1jvOEHOsJkyrq99a7ZN0aOy-McWpy_lq2Q10Kgi6KmFQ?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS RAMMSTEIN TEE",
    category: "Tshirts",
    price: "$27.42",
    image: "https://img.alicdn.com/bao/uploaded/i4/3822597683/O1CN01PmKBRn26cs1VH2VRe_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D914754964898",
    linkUsfans: "https://usfans.com/product/2/vNuQAvMYV902O3rFn4ZPWgPJ7EaT-hasBJKZD4vb3dKq2tdW_PZVhg?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "NUMBER NINE WINGS HOODIE",
    category: "Hoodies",
    price: "$46.14",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01SKlsef1CUyn2WjGIx_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1024404254449",
    linkUsfans: "https://usfans.com/product/2/GTv2rVoXrzAH1l9TOiiygVS8PvLG1plR5TDCZJmEJu6Yd1b0sKtgK6A?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "NUMBER NINE HOODIE RED",
    category: "Hoodies",
    price: "$40.83",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01k7uYHE1CUymOrdtsb_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1008505432114",
    linkUsfans: "https://usfans.com/product/2/1NbxIIwe1wxHmQY_a7X6sKELO2i_WPHAhplPonLz049YSHBT9C8z1jg?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "NUMBER NINE LAMBRETTA TEE",
    category: "Tshirts",
    price: "$21.1",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01Y5EDWB1CUynEf18Yz_!!2025450085.jpg",
    linkKakobuy: "https://ikako.vip/zuch6",
    linkUsfans: "https://usfans.com/product/2/Iib9a-aAxjgfp13CfOMRjGEbdE2xarhaaVwfpUKufp8bE_Cux3bV1fc?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "RAF SIMONS TEE",
    category: "Tshirts",
    price: "$25.75",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01QtjxvW1CUyoAHgBf9_!!2025450085.jpg",
    linkKakobuy: "https://ikako.vip/439nn",
    linkUsfans: "https://usfans.com/product/2/caPocD4BZVjTCRqY776OLsv6R7q3KUYBe4Z-7BKU1qC4MEXt6HDtY9I?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 4
  },
  {
    name: "BALENCIAGA SWEATPANTS",
    category: "Pants",
    price: "$31.75",
    image: "https://si.geilicdn.com/wdseller1258568610-519000000199d30822420a210139_1170_1462.jpg",
    linkKakobuy: "https://ikako.vip/sdrfan",
    linkUsfans: "https://usfans.com/product/3/7571419818?ref=TX9V9N",
    tag: "SATANMADE",
    rating: 4
  },
  {
    name: "SUPREME X MARTIN ROSE HOODIE",
    category: "Hoodies",
    price: "$42.78",
    image: "https://media.usfans.com/2026/06/26/173550/8319b899-4f16-4249-b16c-52b4fc83cc9c.jpg",
    linkKakobuy: "https://ikako.vip/xj6zj",
    linkUsfans: "https://usfans.com/product/2/tGPRwrnJqwHp_21sNtO6GL09HP8C-ndZqDLqG09RuGFHx37409VBDg?ref=TX9V9N",
    tag: "MADMAN",
    rating: 4
  },
  {
    name: "GIVENCHY TANK TOP",
    category: "Tshirts",
    subcategory: "tank-tops",
    price: "$15.65",
    image: "https://img.alicdn.com/bao/uploaded/i1/2220863143615/O1CN01gd5ZZR1cZiuW2dAMz_!!2220863143615.jpg",
    linkKakobuy: "https://ikako.vip/aw8vj",
    linkUsfans: "https://usfans.com/product/2/HiTEwtUXTUw6x7bERiIsrU-JhClXx7bLC5uVQook1Io7_dcSbwRXplQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "HYSTERIC GLAMOUR LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$23.65",
    image: "https://img.alicdn.com/bao/uploaded/i3/2943390456/O1CN01wE1go41FEtiXfq8dK_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/d94uc",
    linkUsfans: "https://usfans.com/product/2/dD5d_xrSIiERRhOU5chdASP5ktVFu_3y5rjGI7zt7KiJ6vScuIJYaZc?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "AF1",
    category: "Shoes",
    price: "$22.32",
    image: "https://si.geilicdn.com/wdseller1745861162-40b50000019ac0376d200a239846_1280_1296.jpg",
    linkKakobuy: "https://ikako.vip/2xndf",
    linkUsfans: "https://usfans.com/product/3/7780635847?ref=TX9V9N",
    tag: "G",
    rating: 4
  },
  {
    name: "BALENCIAGA DEFENDER",
    category: "Shoes",
    price: "$68.55",
    image: "https://si.geilicdn.com/wdseller1268847658-5b6c00000187c5cc353f0a231447-unadjust_1170_1170.gif",
    linkKakobuy: "https://ikako.vip/j8fr4",
    linkUsfans: "https://usfans.com/product/3/6229942918?ref=TX9V9N",
    tag: "XA",
    rating: 5
  },
  {
    name: "HELLSTAR T-SHIRTS",
    category: "Tshirts",
    price: "$15.63",
    image: "https://img.alicdn.com/bao/uploaded/i1/574102188/O1CN01rUCVnI1S29fWfzLM0_!!574102188.jpg",
    linkKakobuy: "https://ikako.vip/ngp9z",
    linkUsfans: "https://usfans.com/product/2/gBxLHeWXolaDISMCpt68DYbchnfn37VbEfpZK5d_D_nmDOU0p8STYA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "HELLSTAR T-SHIRTS",
    category: "Tshirts",
    price: "$14.19",
    image: "https://img.alicdn.com/imgextra/i1/2911353512/O1CN01qMfRsp1boXvg7dHy1_!!2911353512.jpg",
    linkKakobuy: "https://ikako.vip/td56d",
    linkUsfans: "https://usfans.com/product/2/MuRTihOTUxCSOQH7ihSPkPDDWqJHaoFUnSKQjPvPdoXtGo6pFkKd_g?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "YVL POLO SHIRT",
    category: "Tshirts",
    subcategory: "polo",
    price: "$14.17",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212643669335/O1CN01bKkLin2IpUJnpXyYL_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/qpu9av",
    linkUsfans: "https://usfans.com/product/2/cpddZLJ_Q5gzpn8G5TRITypJ_9xt0JP_FZU7TwjPSuisySH2E8IG4g?ref=TX9V9N",
    tag: "BUDGET",
    rating: 3
  },
  {
    name: "ADIDAS SUPERSTAR",
    category: "Shoes",
    price: "$25.51",
    image: "https://si.geilicdn.com/open1733523732-1234478995-7a130000019374833ccb0a232357_1080_818.jpg",
    linkKakobuy: "https://ikako.vip/p4grs",
    linkUsfans: "https://usfans.com/product/3/7780551213?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "NIKE MIND 001",
    category: "Shoes",
    subcategory: "slides",
    price: "$33.48",
    image: "https://si.geilicdn.com/wdseller1745861162-185a0000019cd46b18290a2315ef_1206_1608.jpg",
    linkKakobuy: "https://ikako.vip/8r9r78",
    linkUsfans: "https://usfans.com/product/3/7783613742?ref=TX9V9N",
    tag: "GX = BEST",
    rating: 5
  },
  {
    name: "RANDOM PLAID SHORTS",
    category: "Shorts",
    price: "$15.79",
    image: "https://img.alicdn.com/bao/uploaded/i2/2687803572/O1CN01OR3uLL1cG1ssuR0cX_!!2687803572.jpg",
    linkKakobuy: "https://ikako.vip/35qdm",
    linkUsfans: "https://usfans.com/product/2/x5z5ZfHodxJu37TeWjRxlBFe3xOAe52qWl84aYyMrLA1oSTnh_Yl3W8?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "IHS LOGO TEE",
    category: "Tshirts",
    price: "$11.96",
    image: "https://img.alicdn.com/bao/uploaded/i4/2687803572/O1CN01XVY45Y1cG1t1qGXQf_!!2687803572.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7763313954",
    linkUsfans: "https://usfans.com/product/2/7lJO5AOE5lehiTf0Z6R-1I_YLPXcQGj5ZZTN3NEAbUlMxZNCvi2quvk?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 4
  },
  {
    name: "TORN STARS TEE",
    category: "Tshirts",
    price: "$13.55",
    image: "https://img.alicdn.com/bao/uploaded/i2/2687803572/O1CN01I66eNJ1cG1tdyvwU7_!!2687803572.jpg",
    linkKakobuy: "https://ikako.vip/5cgmu",
    linkUsfans: "https://usfans.com/product/2/SlCHu3y4EIRKlGH-DB0pkyU_5Z0thV8evhoApkLqQBb9S2gRdNIgkI0?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 4
  },
  {
    name: "ONE CHANCE TEE",
    category: "Tshirts",
    price: "$17.40",
    image: "https://si.geilicdn.com/wdseller1995625455-3e010000019ef3e29db80a23b54f_3025_3026.jpg",
    linkKakobuy: "https://ikako.vip/u79ud",
    linkUsfans: "https://usfans.com/product/3/7790607003?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 4
  },
  {
    name: "IHS JEANS",
    category: "Pants",
    price: "$36.60",
    image: "https://si.geilicdn.com/wdseller1995625455-36930000019daa2bbe990a230246_3019_3021.jpg",
    linkKakobuy: "https://ikako.vip/esazz",
    linkUsfans: "https://usfans.com/product/3/7743253230?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 4
  },
  {
    name: "DRAMA SHORTS",
    category: "Shorts",
    price: "$14.21",
    image: "https://media.usfans.com/2026/06/25/111344/1bc574e4-6556-4128-bd5d-4862c98d3015.jpg",
    linkKakobuy: "https://ikako.vip/u67cg",
    linkUsfans: "https://usfans.com/product/3/7475785394?ref=TX9V9N",
    tag: "HOTDOG",
    rating: 4
  },
  {
    name: "HYSTERIC GLAMOUR LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$23.63",
    image: "https://img.alicdn.com/bao/uploaded/i2/2943390456/O1CN01wpCRZ71FEti7cu5DQ_!!2943390456.jpg",
    linkKakobuy: "https://ikako.vip/83ra9",
    linkUsfans: "https://usfans.com/product/2/N_H0mymUKEHGZPyvH5gXNTJzTs47FFaQ1OInr5pYEf6s05s1ReGefQ?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "CHROME HEARTS TEE",
    category: "Tshirts",
    price: "$6.71",
    image: "https://si.geilicdn.com/wdseller343709482-78920000016ae2bd57b80a20b7b9_1124_1124.jpg",
    linkKakobuy: "https://ikako.vip/7m9du",
    linkUsfans: "https://usfans.com/product/3/2786979731?ref=TX9V9N",
    tag: "BUDGET",
    rating: 3
  },
  {
    name: "AF1 CH X NOCTA",
    category: "Shoes",
    price: "$44.69",
    image: "https://si.geilicdn.com/wdseller2075148751-39780000019eacd96add0a23b6ac_3025_3029.jpg",
    linkKakobuy: "https://ikako.vip/mug7s",
    linkUsfans: "https://usfans.com/product/3/7783109456?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "AJ1 X TRAVIS",
    category: "Shoes",
    price: "$63",
    image: "https://si.geilicdn.com/wdseller1924290571-2cc30000019eacb42f850a2301af_3025_3029.jpg",
    linkKakobuy: "https://ikako.vip/g6ex5",
    linkUsfans: "https://usfans.com/product/3/7783519222?ref=TX9V9N",
    tag: "GX",
    rating: 5
  },
  {
    name: "BAPE SOCKS",
    category: "Underwear",
    price: "$3.04",
    image: "https://si.geilicdn.com/pcitem1944479080-5e680000019df2475e080a20e2c5_640_640.jpg",
    linkKakobuy: "https://ikako.vip/ray2b",
    linkUsfans: "https://usfans.com/product/3/7757117686?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "STUSSY SOCKS",
    category: "Underwear",
    price: "$2.88",
    image: "https://si.geilicdn.com/open1847561709-1234478995-5eee0000019639653c5d0a8133b0_1276_1276.jpg",
    linkKakobuy: "https://ikako.vip/zeunj",
    linkUsfans: "https://usfans.com/product/3/7594584360?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "NIKE BALACLAVA MASK",
    category: "Belts",
    price: "$5.91",
    image: "https://si.geilicdn.com/pcitem1234071531-67a900000196ce8609650a2303ee_3024_4032.jpg",
    linkKakobuy: "https://ikako.vip/kphat",
    linkUsfans: "https://usfans.com/product/3/7469216286?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "CH BOXERS",
    category: "Underwear",
    price: "$8.78",
    image: "https://si.geilicdn.com/pcitem1234071531-2fc50000019abb2cd8460a23057e-unadjust_1183_1090.png",
    linkKakobuy: "https://ikako.vip/yjccvj",
    linkUsfans: "https://usfans.com/product/3/7619095180?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "ESSENTIALS BASIC TEE",
    category: "Tshirts",
    price: "$8.78",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01vFcN1H1qHJXs5FkhP_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/jsxej",
    linkUsfans: "https://usfans.com/product/1/941480275348?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS 1977 TEE",
    category: "Tshirts",
    price: "$10.39",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01PY2J1h1qHJYzyqmiZ_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/p8v3f",
    linkUsfans: "https://usfans.com/product/1/942421158058?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS 1977 SHORTS",
    category: "Shorts",
    price: "$11.98",
    image: "https://media.usfans.com/2026/06/26/140012/b3c435c8-5790-435e-8a82-7fa3f925a0ea.jpg",
    linkKakobuy: "https://ikako.vip/3au5g",
    linkUsfans: "https://usfans.com/product/1/945359112630?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS METALIC SHORTS",
    category: "Shorts",
    price: "$12.78",
    image: "https://media.usfans.com/2026/07/04/175234/e613655d-544c-4342-99b3-7f0319823fcf.jpg",
    linkKakobuy: "https://ikako.vip/7k4pqp",
    linkUsfans: "https://usfans.com/product/1/979674685920?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS 22SS SHORTS",
    category: "Shorts",
    price: "$11.66",
    image: "https://si.geilicdn.com/pcitem2077227601-113a0000019ea6ce7d670a22d1a4_800_800.jpg",
    linkKakobuy: "https://ikako.vip/97u7w",
    linkUsfans: "https://usfans.com/product/3/7784932792?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS FW23 SHORTS",
    category: "Shorts",
    price: "$12.78",
    image: "https://media.usfans.com/2026/05/30/095138/f2a5e65d-c0c1-4cd6-8a49-5281c271982f.jpg",
    linkKakobuy: "https://ikako.vip/2t9sb",
    linkUsfans: "https://usfans.com/product/1/944187286551?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS 1977 HOODIE",
    category: "Hoodies",
    price: "$20.77",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01h6khbf1qHJY0gTJYt_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/bpdqj",
    linkUsfans: "https://usfans.com/product/1/945366056278?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS 25AS HOODIE",
    category: "Hoodies",
    price: "$23.16",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01KMVyJc1qHJXnitImg_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/ut9d3e",
    linkUsfans: "https://usfans.com/product/1/941905898535?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS 25SP PANTS",
    category: "Pants",
    price: "$21.60",
    image: "https://media.usfans.com/2026/06/17/205733/d944fc74-1309-4b9d-9c1a-ee40d680aa3a.jpg",
    linkKakobuy: "https://ikako.vip/gez8d",
    linkUsfans: "https://usfans.com/product/1/989878322094?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "ESSENTIALS 22SS PANTS",
    category: "Pants",
    price: "$17.10",
    image: "https://si.geilicdn.com/pcitem2077227601-4d510000019ea6ce83120a210256-unadjust_800_800.png",
    linkKakobuy: "https://ikako.vip/23mfufd",
    linkUsfans: "https://usfans.com/product/3/7784894562?ref=TX9V9N",
    tag: "YISHAN",
    rating: 5
  },
  {
    name: "UNDERCOVER 13AW BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$63.77",
    image: "https://img.alicdn.com/bao/uploaded/i1/2702114446/O1CN01mrcgiR1iiJwfboOsB_!!2702114446.jpg",
    linkKakobuy: "https://ikako.vip/9zhag",
    linkUsfans: "https://usfans.com/product/2/rc-ZM3IvF86JpqxNJjr27A18EDCjDNksqv_YQ4r-_lExO1AT_PyUBw?ref=TX9V9N",
    tag: "LUFU",
    rating: 5
  },
  {
    name: "SUPREME LEOPARD BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$27.01",
    image: "https://media.usfans.com/2026/06/21/095541/20458839-19d8-4fb7-991a-77d6fa37dbdf.jpg",
    linkKakobuy: "https://ikako.vip/pecmm",
    linkUsfans: "https://usfans.com/product/2/HFOTg0uzbd-H9mtSSofdwKyxrStX2BymygYJe4JqEKOVbp1U7KE1Tg?ref=TX9V9N",
    tag: "LUFU",
    rating: 5
  },
  {
    name: "PRADA CUPS",
    category: "Shoes",
    price: "$55.93",
    image: "https://si.geilicdn.com/wdseller1845163825-7af30000019608ea51530a20e284_1080_1082.jpg",
    linkKakobuy: "https://ikako.vip/g35tw",
    linkUsfans: "https://usfans.com/product/3/7610013503?ref=TX9V9N",
    tag: "GZ / BUDGET",
    rating: 4
  },
  {
    name: "BOTTEGA VENETTA",
    category: "Shoes",
    price: "$49.60",
    image: "https://si.geilicdn.com/pcitem1845163825-2e780000019263f44a4b0a22d172_1080_1080.jpg",
    linkKakobuy: "https://ikako.vip/vebg3",
    linkUsfans: "https://usfans.com/product/3/7611429397?ref=TX9V9N",
    tag: "M",
    rating: 4
  },
  {
    name: "BIRKENSTOCK",
    category: "Shoes",
    price: "$27.20",
    image: "https://si.geilicdn.com/pcitem902046947791-725e0000019d54b43c0f0a231177_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/ra82v",
    linkUsfans: "https://usfans.com/product/3/7611437571?ref=TX9V9N",
    tag: "GX 2.0",
    rating: 4
  },
  {
    name: "SAUCONY PROGRID",
    category: "Shoes",
    price: "$35.16",
    image: "https://si.geilicdn.com/wdseller2074610362-4cb00000019ed1e2a5510a231177_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/syadc",
    linkUsfans: "https://usfans.com/product/3/7789738584?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "DIOR B30",
    category: "Shoes",
    price: "$49.60",
    image: "https://si.geilicdn.com/wdseller1845163825-62fa0000019479242a090a22d58f_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/9qunq",
    linkUsfans: "https://usfans.com/product/3/7617091609?ref=TX9V9N",
    tag: "ZC / BUDGET",
    rating: 4
  },
  {
    name: "DIOR B30",
    category: "Shoes",
    price: "$100.70",
    image: "https://images.stockx.com/360/Dior-B30-Black-Black/Images/Dior-B30-Black-Black/Lv2/img01.jpg?w=480&q=60&dpr=1&updated_at=1786478796&h=320",
    linkKakobuy: "https://ikako.vip/kc7js",
    linkUsfans: "https://usfans.com/product/2/86Q4FF6PICS0EAfeyqkSqboSNCCmN5wt9YtrdfLyOgciJ2A0k8WW9A?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "DIOR B22",
    category: "Shoes",
    price: "$136",
    image: "https://images.stockx.com/360/Dior-B22-Black-Silver/Images/Dior-B22-Black-Silver/Lv2/img01.jpg?w=480&q=60&dpr=1&updated_at=1784730054&h=320",
    linkKakobuy: "https://ikako.vip/xnudu",
    linkUsfans: "https://usfans.com/product/2/HY8KDuRfsTs1W0SnMpa_OTDR5ubGas90uqrAet_fdwEHEf9h1aQWEg?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "DIOR B9",
    category: "Shoes",
    price: "$95.60",
    image: "https://si.geilicdn.com/wdseller1747999085-779c0000019939c820930a23010f_3024_3029.jpg",
    linkKakobuy: "https://ikako.vip/gn99n",
    linkUsfans: "https://usfans.com/product/3/7263529034?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "DIOR B23",
    category: "Shoes",
    price: "$84.7",
    image: "https://si.geilicdn.com/wdseller500815599-4a4c0000019da9ec089d0a21146b_1170_1172.jpg",
    linkKakobuy: "https://ikako.vip/y7jk6",
    linkUsfans: "https://usfans.com/product/3/7743262410?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "SALOMON XT6",
    category: "Shoes",
    price: "$43.15",
    image: "https://si.geilicdn.com/pcitem1994488306-09d9000001a030d5ecc70a22d1a4_1280_1280.jpg",
    linkKakobuy: "https://ikako.vip/2n9kwh",
    linkUsfans: "https://usfans.com/product/3/7613212605?ref=TX9V9N",
    tag: "GX",
    rating: 5
  },
  {
    name: "RALPH LAUREN SHORTS",
    category: "Shorts",
    price: "$19.02",
    image: "https://media.usfans.com/2026/07/02/132200/9f0d4c6f-aa90-4177-b543-1263c48b8a8c.jpg",
    linkKakobuy: "https://ikako.vip/cbaq4",
    linkUsfans: "https://usfans.com/product/3/7717354619?ref=TX9V9N",
    tag: "NEWDP",
    rating: 4
  },
  {
    name: "RALPH LAUREN BEACH SHORTS",
    category: "Shorts",
    price: "$15.90",
    image: "https://media.usfans.com/2026/06/26/171829/00da2c2d-5aa0-4ae7-902a-7ab05e9efcb7.jpg",
    linkKakobuy: "https://ikako.vip/ft5gx",
    linkUsfans: "https://usfans.com/product/3/7684066645?ref=TX9V9N",
    tag: "NEWDP",
    rating: 4
  },
  {
    name: "RALPH LAUREN SHORTS",
    category: "Shorts",
    price: "$19.02",
    image: "https://media.usfans.com/2026/07/03/143715/0d69b9da-8377-43e8-9538-3409e8ab4453.jpg",
    linkKakobuy: "https://ikako.vip/fy4b4",
    linkUsfans: "https://usfans.com/product/3/7595172109?ref=TX9V9N",
    tag: "NEWDP",
    rating: 4
  },
  {
    name: "STUSSY SHORTS",
    category: "Shorts",
    price: "$12.63",
    image: "https://media.usfans.com/2026/06/13/115251/ca8e8f9c-1b76-4c1b-b4c6-84e5ffc17846.jpg",
    linkKakobuy: "https://ikako.vip/rpabw",
    linkUsfans: "https://usfans.com/product/3/7595162349?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "STUSSY HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$27.01",
    image: "https://media.usfans.com/2026/05/17/104231/a1c884a2-597d-473a-9d76-b58759716a53.jpg",
    linkKakobuy: "https://ikako.vip/qm6jw",
    linkUsfans: "https://usfans.com/product/3/7291972127?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "NEW BALANCE 2002",
    category: "Shoes",
    price: "$41.55",
    image: "https://si.geilicdn.com/pcitem1845163825-09610000019726e207370a8133cc_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/rzqp6",
    linkUsfans: "https://usfans.com/product/3/7614433356?ref=TX9V9N",
    tag: "ZC / BEST",
    rating: 4
  },
  {
    name: "NB 2002 LINK 1",
    category: "Shoes",
    price: "$35.16",
    image: "https://si.geilicdn.com/pcitem901870080011-1d01000001984d7ed7b50a231316_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/m64kg",
    linkUsfans: "https://usfans.com/product/3/7611477107?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "NB 2002 LINK 2",
    category: "Shoes",
    price: "$35.16",
    image: "https://si.geilicdn.com/pcitem901870080011-5b85000001923f5858ec0a23038e_1074_1074.jpg",
    linkKakobuy: "https://ikako.vip/4t8w5",
    linkUsfans: "https://usfans.com/product/3/7614453194?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "VETEMENTS BOMBER",
    category: "Jackets",
    price: "$109.95",
    image: "https://img.alicdn.com/bao/uploaded/i3/3822597683/O1CN01EC7ZOA26cs5MXT5CG_!!3822597683.jpg",
    linkKakobuy: "https://ikako.vip/yxq2t",
    linkUsfans: "https://usfans.com/product/2/LZ8aGhI-z9vpfl-f884WiLAeP6FGGYbcna7m-F7FtAELDFLb3Xu56Q?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS COKE HOODIE",
    category: "Hoodies",
    price: "$54.18",
    image: "https://img.alicdn.com/bao/uploaded/i3/3822597683/O1CN01YPkVdh26cs41QfXZV_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D976932161028",
    linkUsfans: "https://usfans.com/product/2/yyqjGR8H1gGTCEsdnaMZIGzKJXR9KSseyD4cY_JeZ8Vl_8vZY7kUig?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS VITKAC HOODIE",
    category: "Hoodies",
    price: "$58.65",
    image: "https://img.alicdn.com/bao/uploaded/i1/3822597683/O1CN010hjbvg26cs419JjXR_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D976943349689",
    linkUsfans: "https://usfans.com/product/2/WVs586X9Y58CYGBM_55MoFSrt8ilor1_DQzD0EzuGSjGVh236V-OAg?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS RAMMSTEIN HOODIE",
    category: "Hoodies",
    price: "$61.85",
    image: "https://img.alicdn.com/bao/uploaded/i1/3822597683/O1CN01nYyq1r26crzwyLtmP_!!3822597683.jpg",
    linkKakobuy: "https://ikako.vip/c4j4q",
    linkUsfans: "https://usfans.com/product/2/D6d9smEXBvDVO-Vjh8DaHPLCgmEKrrQGtVO_SIA08zKw909ZwBv4lQ?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS POLIZEI HOODIE",
    category: "Hoodies",
    price: "$54.18",
    image: "https://img.alicdn.com/bao/uploaded/i4/3822597683/O1CN01cUn2Qh26cs40qaXnm_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D981646426264",
    linkUsfans: "https://usfans.com/product/2/CtKNJZPTn-nmxd2SLQ_K9evv3C7FX7kd32XljWBadivrcf7wCNiT0g?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS HOODIE HOODIE",
    category: "Hoodies",
    price: "$63.77",
    image: "https://img.alicdn.com/bao/uploaded/i2/3822597683/O1CN01AJ6x5U26crzeZubBw_!!3822597683.jpg",
    linkKakobuy: "https://ikako.vip/52de8",
    linkUsfans: "https://usfans.com/product/2/dYoRa62aOEQInlPwtHQWvhO1a27EIZbifVwREIz_nVLLhNSORIiHzA?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "VETEMENTS TARGET TEE",
    category: "Tshirts",
    price: "$25",
    image: "https://img.alicdn.com/bao/uploaded/i1/3822597683/O1CN01B2HLKe26cs1sCmxok_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D924990005081",
    linkUsfans: "https://usfans.com/product/2/ONWb4XAsnqF1WPAfjTTvRfNPLnOcVAa0jCtfABmVibXxKCO-00mxnQ?ref=TX9V9N",
    tag: "KJMADE",
    rating: 5
  },
  {
    name: "AMIRI T-SHIRTS",
    category: "Tshirts",
    price: "$25",
    image: "https://img.alicdn.com/bao/uploaded/i1/2217139011106/O1CN01iIF3T01K2bBWTdRJp_!!2217139011106.jpg_400x400.jpg",
    linkKakobuy: "https://ikako.vip/are34",
    linkUsfans: "https://usfans.com/product/2/JAXIWiGHxFyHHSmOV-TCPitflMRJYyJHX_CtZOaGjTR_P0JvlMbaAQ?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "NUMBERNINE SKULL TEE",
    category: "Tshirts",
    price: "$14.07",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN018N6JOA2IpUKo1WJI6_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/47358",
    linkUsfans: "https://usfans.com/product/2/9uts_WYbPjKBWIhFQq7N8YOxEQi0a6C_CLVPH1Aiw9DJHyUZaL-GLw?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "NB 9060 LINK2",
    category: "Shoes",
    price: "$28.5",
    image: "https://si.geilicdn.com/pcitem901870080011-55f900000197d72db9a40a81347d_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/ebfnb",
    linkUsfans: "https://usfans.com/product/3/7611465313?ref=TX9V9N",
    tag: "BEST",
    rating: 4
  },
  {
    name: "NEW BALANCE 240",
    category: "Shoes",
    price: "$28.5",
    image: "https://si.geilicdn.com/pcitem901931162197-04500000019a7f8834af0a231177_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/bf4j2",
    linkUsfans: "https://usfans.com/product/3/7614589634?ref=TX9V9N",
    tag: "M",
    rating: 4
  },
  {
    name: "STUSSY T-SHIRTS",
    category: "Tshirts",
    price: "$7.80",
    image: "https://media.usfans.com/2026/08/08/131857/ec63aa36-3789-4a81-a5a4-b2d3c87fc7d5.jpg",
    linkKakobuy: "https://ikako.vip/t6m66",
    linkUsfans: "https://usfans.com/product/1/928703611496?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "LOVELAST TEE",
    category: "Tshirts",
    price: "$11.39",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01GqdGYY2IpUH9AlK85_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/sud3k",
    linkUsfans: "https://usfans.com/product/2/Myp3_7QAJc2c-C6y-DGXwQHtXu2ez20QhWy4DIZurl4GK3yAEe-y0A?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 4
  },
  {
    name: "MAYBACH SUNGLASSES",
    category: "Belts",
    subcategory: "glasses",
    price: "$5.29",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01xJq9xg1vHq2OL5LYV_!!2218760966148-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/frk2vk",
    linkUsfans: "https://usfans.com/product/1/870678623599?ref=TX9V9N",
    tag: "BUDGET",
    rating: 4
  },
  {
    name: "ALEXANDER WANG TEE",
    category: "Tshirts",
    price: "$25.76",
    image: "https://img.alicdn.com/bao/uploaded/i4/2380236052/O1CN01Q49LVu1uZs7R0ALE7_!!2380236052.jpg",
    linkKakobuy: "https://usfans.com/product/2/Tgijc9ANSfG1SRs7Tp0Wy4t6bKUepdTXVXxhpA1r9klwmICEtcpBN_Q?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/Tgijc9ANSfG1SRs7Tp0Wy4t6bKUepdTXVXxhpA1r9klwmICEtcpBN_Q?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "ALEXANDER WANG TEE",
    category: "Tshirts",
    price: "$25.76",
    image: "https://img.alicdn.com/bao/uploaded/i3/2380236052/O1CN01oxQh9y1uZs7lvtjDh_!!2380236052.jpg",
    linkKakobuy: "https://usfans.com/product/2/RvxSNVjCqoBRrBFE66ZZwx-dIRoLF3tnVU4tOBQcXKQCoEJVdhp0_pE?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/RvxSNVjCqoBRrBFE66ZZwx-dIRoLF3tnVU4tOBQcXKQCoEJVdhp0_pE?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "BALENCIAGA BEBE TEE",
    category: "Tshirts",
    price: "$21.03",
    image: "https://si.geilicdn.com/wdseller1846720803-034d00000198a3c3211b0a210256_1179_1959.jpg",
    linkKakobuy: "https://ikako.vip/vxzdb",
    linkUsfans: "https://usfans.com/product/3/7404452915?ref=TX9V9N",
    tag: "ASHMADE / BEST",
    rating: 4
  },
  {
    name: "RICK OWENS SHORTS",
    category: "Shorts",
    price: "$29.18",
    image: "https://si.geilicdn.com/wdseller1846720803-4641000001900536e4be0a23959c_640_640.jpg",
    linkKakobuy: "https://ikako.vip/smdud",
    linkUsfans: "https://usfans.com/product/3/7243654306?ref=TX9V9N",
    tag: "ASHMADE / BEST",
    rating: 4
  },
  {
    name: "VETEMENTS POLIZEI ZIP UP",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$48.74",
    image: "https://si.geilicdn.com/wdseller1846720803-114100000198a3cb0dfe0a81347d_1179_1959.jpg",
    linkKakobuy: "https://ikako.vip/6td55",
    linkUsfans: "https://usfans.com/product/3/7524607361?ref=TX9V9N",
    tag: "ASHMADE",
    rating: 4
  },
  {
    name: "RL SOCKS (3 PAIR)",
    category: "Underwear",
    price: "$5.71",
    image: "https://si.geilicdn.com/open1847561709-1234478995-63430000019639937a5e0a23b491_1280_1280.jpg",
    linkKakobuy: "https://ikako.vip/fyrwk",
    linkUsfans: "https://usfans.com/product/3/7449109988?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 4
  },
  {
    name: "PALACE SOCKS",
    category: "Underwear",
    price: "$1.96",
    image: "https://img.alicdn.com/bao/uploaded/i4/3548429741/O1CN018P1etH2LpQxQff7DG_!!3548429741.jpg",
    linkKakobuy: "https://usfans.com/product/2/d17SSF0QRHb2uNdiUFrNa9pB8nJ36_iCdkXbpamA9bj_IV5DvW9sWg?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/d17SSF0QRHb2uNdiUFrNa9pB8nJ36_iCdkXbpamA9bj_IV5DvW9sWg?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 4
  },
  {
    name: "HELLSTAR SOCKS",
    category: "Underwear",
    price: "$3.25",
    image: "https://img.alicdn.com/bao/uploaded/i3/65389438/O1CN013E0TrA2Jaf95kM4G5_!!65389438.jpg",
    linkUsfans: "https://usfans.com/product/2/PyFZ8q0-Nlr2izvuoYcBtYmS6B1B0ageQebsIZ8jdO-qm1N6eZmEZA?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 4
  },
  {
    name: "CHROME HEARTS SOCKS",
    category: "Underwear",
    price: "$4.88",
    image: "https://si.geilicdn.com/pcitem901541691039-6a5300000178cf24fbcd0a21c2a7_800_800.jpg",
    linkUsfans: "https://usfans.com/product/3/7615886986?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 4
  },
  {
    name: "RICK OWENS ABSTRACT",
    category: "Shoes",
    price: "$79.11",
    image: "https://img.alicdn.com/bao/uploaded/i4/2073165527/O1CN01A4XoJT1qhPxIMyFEf_!!2073165527.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D750496442528",
    linkUsfans: "https://usfans.com/product/2/vp2VgGgOgLWu-MNzlWlK5QGRkN7Ssl-NAIuaLSVpcxlvFtR3EUR9aQ?ref=TX9V9N",
    tag: "ROK / BEST",
    rating: 4
  },
  {
    name: "RICK OWENS VANS",
    category: "Shoes",
    price: "$56.89",
    image: "https://img.alicdn.com/bao/uploaded/i3/2073165527/O1CN01tc3z221qhPwJH7aLk_!!2073165527.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D742716692574",
    linkUsfans: "https://usfans.com/product/2/vyak_E-glKVaGmgCQySUZ79bs49WDuu8waSHlbm2pfXGkUi3bjIOVA?ref=TX9V9N",
    tag: "BEST",
    rating: 4
  },
  {
    name: "UNDERCOVER TEE",
    category: "Tshirts",
    price: "$11.25",
    image: "https://img.alicdn.com/bao/uploaded/i4/2652892586/O1CN017MSIGW1UyRMjfjrDX_!!2652892586.jpg",
    linkUsfans: "https://usfans.com/product/2/UShfJHH7oAK2rEIE41jM71Ts7Un9k8vwGBK9osv7cjlyWrY8HPYVPQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 4
  },
  {
    name: "HYSTERIC GLAMOUR GUITAR TEE",
    category: "Tshirts",
    price: "$26",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01lIZ3qs1RR3d7Me3XK~crop,160,0,960,1280~_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1014216575746",
    linkUsfans: "https://usfans.com/product/2/xpCHkdkav8FLvjubSasmezmROnuH30y3v62h6qGmizMfgQJfWQJZzvY?ref=TX9V9N",
    tag: "BDSS",
    rating: 4
  },
  {
    name: "VALLEY DREAMS HOODIES",
    category: "Hoodies",
    price: "$24.13",
    image: "https://img.alicdn.com/bao/uploaded/i3/2075710764/O1CN01eqUFCc1HVxgw5RfJz_!!2075710764.jpg",
    linkKakobuy: "https://ikako.vip/5nqwp",
    linkUsfans: "https://usfans.com/product/2/RWGhW_ulBR2_HEOTu7Mhh1bCA4dtODLZ61BiqBdLTvuLzNsBlPByuQ?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "KAPITEL SURF HOODIES",
    category: "Hoodies",
    price: "$48.75",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01AmRE3y1CUylvX2gwT_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D997841588094",
    linkUsfans: "https://usfans.com/product/2/3wB5k1nr8DDenvB_ewwpdw_TyKF5ies4kVL1wdLWBgshuOkumz3NVA?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE MICKEY HOODIE",
    category: "Hoodies",
    price: "$40.43",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01R6ASXf1CUykxlROaZ_!!2025450085.jpg",
    linkKakobuy: "https://ikako.vip/cpkex",
    linkUsfans: "https://usfans.com/product/2/iYcyMLG3POCMBidyqugVMtJAdKo-eHqbAWYGrPrtWuJBu-qfRk1u0A?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NE NET HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$20",
    image: "https://img.alicdn.com/bao/uploaded/i2/787254007/O1CN01RkRP2Y1fTFuWHMK2I_!!787254007.png",
    linkKakobuy: "https://ikako.vip/742mk",
    linkUsfans: "https://usfans.com/product/2/g5QimVpAX5nwPbUdTkj_JNkyLytYjQE4S6GxShjmACnzAiz3nNy6CA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NIKE ELITE BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$8.31",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN0150PcY71mSzE3P0We7_!!2204410194954-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/e9bwm",
    linkUsfans: "https://usfans.com/product/1/773949589656?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MAYBACK SUNGLASSES",
    category: "Belts",
    subcategory: "glasses",
    price: "$5.40",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01CnSQRZ1vHq2QHlEB8_!!2218760966148-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/frk2v",
    linkUsfans: "https://usfans.com/product/1/870678623599?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 5
  },
  {
    name: "COUGH SYRUP TEE",
    category: "Tshirts",
    price: "$15.50",
    image: "https://img.alicdn.com/bao/uploaded/i4/2214138141153/O1CN01yHxiLt1KO7f5Wgt3B_!!2214138141153.jpg",
    linkKakobuy: "https://usfans.com/product/2/T_dLPYyWf6bP4dNUDseZrRaqFr2wuPZZHYVwQ97XIOUowiehu4s0gg?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/T_dLPYyWf6bP4dNUDseZrRaqFr2wuPZZHYVwQ97XIOUowiehu4s0gg?ref=TX9V9N",
    tag: "PIKA",
    rating: 5
  },
  {
    name: "SATOSHI NAKAMOTO T-SHIRTS",
    category: "Tshirts",
    price: "$13",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01vdIfFA2DYw2DU92V3_!!2210892998622-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/zctn7",
    linkUsfans: "https://usfans.com/product/1/1049179417188?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 5
  },
  {
    name: "BLEOOD MERCH TEE",
    category: "Tshirts",
    price: "$11.91",
    image: "https://img.alicdn.com/bao/uploaded/i1/2212643669335/O1CN01DrxRvd2IpUQDbpEUV_!!2212643669335.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1060317973960",
    linkUsfans: "https://usfans.com/product/2/KhZHCpXUN9d7Qq2T71fbGEy2D4GqvgjjlvslKjyrkEE7auNcTgKQNIo?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NE NE CAT TEE",
    category: "Tshirts",
    price: "$9.48",
    image: "https://img.alicdn.com/bao/uploaded/i3/3965754257/O1CN01ZhzNMn1hJkjaj2ias_!!3965754257.jpg",
    linkKakobuy: "https://usfans.com/product/2/4f6Cyc9fxtucAMssp9H849AO-X25qcn89SY7zwvOn44vDXDQI-1OSQ?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/4f6Cyc9fxtucAMssp9H849AO-X25qcn89SY7zwvOn44vDXDQI-1OSQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "PROJECT GR TEE",
    category: "Tshirts",
    price: "$8.70",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01z7BHxU1nsSpaQz8Pf_!!2215853495145-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/uqkzuz",
    linkUsfans: "https://usfans.com/product/1/950112519813?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "130 BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$35.75",
    image: "./items/130backpack.webp",
    linkKakobuy: "https://usfans.com/product/3/7737174343?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7737174343?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "RANDOM DENIM SHORTS",
    category: "Shorts",
    price: "$14.36",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212336833369/O1CN01A220WO1al3Jl7BKA9_!!2212336833369.jpg",
    linkKakobuy: "https://usfans.com/product/2/MIS25rkHkrMuoFc6tBU9MM3C1e5IIH_wQ249k0lPYU_zK9Nsm-DCpA?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/MIS25rkHkrMuoFc6tBU9MM3C1e5IIH_wQ249k0lPYU_zK9Nsm-DCpA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM FLARED JEANS",
    category: "Pants",
    price: "$19.58",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212336833369/O1CN018q00CO1al3R2ZbvbO_!!2212336833369.jpg",
    linkKakobuy: "https://usfans.com/product/2/UimTYS-yTE7Fekqmxhj-lef-EJw_flpb-9wBw2yLPGE1Gn9iTg0vHQ?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/UimTYS-yTE7Fekqmxhj-lef-EJw_flpb-9wBw2yLPGE1Gn9iTg0vHQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM LOOSE FIT PANTS",
    category: "Pants",
    price: "$17.13",
    image: "https://img.alicdn.com/bao/uploaded/i2/2212336833369/O1CN01mhltm71al3RCj1l2I_!!2212336833369.jpg",
    linkKakobuy: "https://usfans.com/product/2/91NPilR7T6VYFcRLEkzCvT8Hitl8vW6wUWHLcZ1T53BOF68Ceatl5Q?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/91NPilR7T6VYFcRLEkzCvT8Hitl8vW6wUWHLcZ1T53BOF68Ceatl5Q?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SAINT HOODIE",
    category: "Hoodies",
    price: "$30.20",
    image: "https://img.alicdn.com/bao/uploaded/i2/2247438892/O1CN01oJw7LL2FYabKfGBk0_!!2247438892.jpg",
    linkKakobuy: "https://usfans.com/product/2/Ymoql3RXWc5_GfdEy5e4oxHxOD6jufaBT2dIoEvFTHejKF12oxKlAg?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/Ymoql3RXWc5_GfdEy5e4oxHxOD6jufaBT2dIoEvFTHejKF12oxKlAg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NEW ERA HATS",
    category: "Belts",
    subcategory: "hats",
    price: "$3.23",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN0169wxsQ1v4667nFlUb_!!2218104666118-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/6bfmy",
    linkUsfans: "https://usfans.com/product/1/810086892559?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "CHROME HEARTS HAT",
    category: "Belts",
    subcategory: "hats",
    price: "$6.40 - $9",
    image: "https://kk-oss-wh-hk.kakobuy.com/whg/202607/17/4d8b53d4219269209aa7b60c79e444ca.jpg",
    linkKakobuy: "https://ikako.vip/84m6k",
    linkUsfans: "https://usfans.com/product/1/805053010175?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "YUNG LEAN HOODIE",
    category: "Hoodies",
    price: "$16",
    image: "https://img.alicdn.com/bao/uploaded/i2/2218252751209/O1CN0158hGvr1KnlpwDc2wd_!!2218252751209.jpg",
    linkKakobuy: "https://ikako.vip/qjbsu",
    linkUsfans: "https://usfans.com/product/2/DYJvw2Rke75lEuUHlDhzrBbuSiLq6hUgaQZKmU5HdTRb9NvObxUgSw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BEAUTY BEAST HOODIE",
    category: "Hoodies",
    price: "$55",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01BKn7T21CUylkAXTqU_!!2025450085.jpg",
    linkKakobuy: "https://ikako.vip/4m4qw",
    linkUsfans: "https://usfans.com/product/2/G1mD5h0P7rDCRoJDxmxP8CfF8QAil_4WfwFYlw9hwqI2eV5J_1E4dA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "AF1",
    category: "Shoes",
    price: "$16.32",
    image: "https://si.geilicdn.com/pcitem1994488306-15000000019ac0f88fb60a23057e_1440_1440.jpg",
    linkKakobuy: "https://ikako.vip/y6dtn",
    linkUsfans: "https://usfans.com/product/3/7617089695?ref=TX9V9N",
    tag: "G / YOLO",
    rating: 5
  },
  {
    name: "CRYSTAL CASTLES TEE",
    category: "Tshirts",
    price: "$21",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215791284194/O1CN01m8fqdg1gquDjljkZ0_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1017303562861",
    linkUsfans: "https://usfans.com/product/2/rLYWTHifi4N8pop1uzRSKUXIUR-vGHnZ1tH55q_UwKtoRmwCUokyikM?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VIVIENE WESTWOOD TEE",
    category: "Tshirts",
    price: "$24.20",
    image: "https://si.geilicdn.com/wdseller2075092115-75cc0000019f54d4c1060a231177_1170_1560.jpg",
    linkKakobuy: "https://ikako.vip/kv4pz",
    linkUsfans: "https://usfans.com/product/3/7805590739?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "LGB HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$44",
    image: "https://img.alicdn.com/bao/uploaded/i1/2221168735348/O1CN01wl0cxc1pNRGX3Q372_!!2221168735348.jpg",
    linkKakobuy: "https://ikako.vip/8wtqc",
    linkUsfans: "https://usfans.com/product/2/6Ln7NHibuqZ2oARzQjX97C--id9ed9qxPT49G8sgjMS77eQGc3w7JQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "UNDERCOVER HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$27.50 - $29.10",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215133707687/O1CN01PPUhWh26eheZJS7Zo_!!2215133707687.jpg",
    linkKakobuy: "https://ikako.vip/4avsj",
    linkUsfans: "https://usfans.com/product/2/UIDxbD1Sw-3uNaa8kWz9f0NcW_7RPadHj4yWmnzVljx-2W_Abj8vEw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SLP SHOES",
    category: "Shoes",
    price: "$91.40",
    image: "https://si.geilicdn.com/wdseller901910887734-25820000019c19f5d6b20a23111a_1290_968.jpg",
    linkKakobuy: "https://ikako.vip/ptxkc",
    linkUsfans: "https://usfans.com/product/3/7685299198?ref=TX9V9N",
    tag: "ANON",
    rating: 5
  },
  {
    name: "NUMBER NINE HOODIE (DOUBLE SKULL)",
    category: "Hoodies",
    price: "$43.80",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01liB29o1CUykxPNFe1_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D977377534654",
    linkUsfans: "https://usfans.com/product/2/R_F0hXbDFWbSjyc_ANITTOKFXsnzsMXVqAknHj4Lgi2uWy7dobOnXQ?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "IG BRAND HOODIE",
    category: "Hoodies",
    price: "$32.50",
    image: "https://si.geilicdn.com/wdseller1995625455-77e80000019c27af1c190a2301f1_1320_1760.jpg",
    linkKakobuy: "https://ikako.vip/sfz6m",
    linkUsfans: "https://usfans.com/product/3/7688902000?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "LGB ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$47.20",
    image: "https://img.alicdn.com/bao/uploaded/i4/2221168735348/O1CN01QiyT1C1pNRGgGGrCZ_!!2221168735348.jpg",
    linkKakobuy: "https://ikako.vip/6gtep",
    linkUsfans: "https://usfans.com/product/2/ELqSXv1GhVZ5x-IfSWtG1wOwuM2loJtSxkQuc2aNjOIb4chZrjgANg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "UNDERCOVER PARROT LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$21.10",
    image: "https://img.alicdn.com/bao/uploaded/i4/2214916689299/O1CN01EXmj9X2IZ071Dg622_!!2214916689299.jpg",
    linkKakobuy: "https://ikako.vip/vbt8p",
    linkUsfans: "https://usfans.com/product/2/arQL8pVpThQWOulTZeP_QS2pQkZJu9P5wQBgpbVXs3K9gnHBoS-Z1Q?ref=TX9V9N",
    tag: "random",
    rating: 5
  },
  {
    name: "CHERRY BLOSSOM TEE",
    category: "Tshirts",
    price: "$14.55",
    image: "https://si.geilicdn.com/wdseller1995625455-6d170000019f744b27960a23c1e0_4284_4287.jpg",
    linkKakobuy: "https://ikako.vip/6djzr",
    linkUsfans: "https://usfans.com/product/3/7808566625?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "HAUNTED MOUND POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$27.50",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215791284194/O1CN01FFlqNf1gquCAQnv11_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D984646240081",
    linkUsfans: "https://usfans.com/product/2/EZP_bHghNJB0N_iuN2UBFWQXJKMNLUA6hAEH-Uc2L2-qZRES504RcQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NO E MOSEN POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$30.70",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214662668840/O1CN014hS3Wh2FAmLKLdXLH_!!2214662668840.png",
    linkKakobuy: "https://usfans.com/product/2/bjGi1FXYctEc9R5Ho129WYlWBdIPHquCr9FvQkIRhW5_mPuCi84nEPM?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/bjGi1FXYctEc9R5Ho129WYlWBdIPHquCr9FvQkIRhW5_mPuCi84nEPM?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPERSTAR POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$29.24",
    image: "https://img.alicdn.com/bao/uploaded/i3/3791109895/O1CN0160jRXD2MxyCipdaNh_!!3791109895.png",
    linkKakobuy: "https://ikako.vip/phubr",
    linkUsfans: "https://usfans.com/product/2/A1BO080-5R6z-X4PKtRbqSPx6DJmuD1tFeBqsJIllTh3jY56yqH-U8M?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SPIDER WEB PANTS",
    category: "Pants",
    price: "$46.60",
    image: "./items/spderwebp.webp",
    linkKakobuy: "https://ikako.vip/mvxra",
    linkUsfans: "https://usfans.com/product/2/w12Hm06xWsHSmvLu_3fYonVxHfug6Ow_My8STRZIOKu33DM0-OResA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "GIVENCHY TYSON",
    category: "Shoes",
    price: "$147",
    image: "https://si.geilicdn.com/wdseller902014648568-1c780000019deb3cfb5e0a20e7c7_1290_1290.jpg",
    linkKakobuy: "https://ikako.vip/43p5m",
    linkUsfans: "https://usfans.com/product/3/7752975699?ref=TX9V9N",
    tag: "ANON",
    rating: 5
  },
  {
    name: "CHROME HEARTS X CONVERSE",
    category: "Shoes",
    price: "$106",
    image: "https://si.geilicdn.com/wdseller1748043198-76d40000019def57435f0a22d1a4_1206_1608.jpg",
    linkKakobuy: "https://ikako.vip/mfdvv",
    linkUsfans: "https://usfans.com/product/3/7714837385?ref=TX9V9N",
    tag: "537CUTE",
    rating: 5
  },
  {
    name: "CHROME HEARTS SOCKS",
    category: "Underwear",
    price: "$2.05",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01tFynI41RHRGOhgt6Z_!!2220176752086-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/m9cngd",
    linkUsfans: "https://usfans.com/product/1/949765566632?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MCQUEEN SOCKS",
    category: "Underwear",
    price: "$2.29",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01yEB5eQ1RHRIAoI1R2_!!2220176752086-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/7zhxg",
    linkUsfans: "https://usfans.com/product/1/989238068606?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM JEANS",
    category: "Pants",
    price: "$18.81",
    image: "https://img.alicdn.com/bao/uploaded/i4/474977443/O1CN01MZI3mF24qwy0rF6Kx_!!474977443.jpg",
    linkKakobuy: "https://ikako.vip/68fsc",
    linkUsfans: "https://usfans.com/product/2/P3RTC6WpEVcxOLKaNExYjARtqmsGCPGmXnfl4SPXrrCvbQgCB8Ak2A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "GLOGANG TSHIRTS",
    category: "Tshirts",
    price: "$14",
    image: "https://media.usfans.com/2026/07/02/133427/a6edce1d-568d-4cb3-8e67-ddd127b7596c.jpg",
    linkKakobuy: "https://ikako.vip/fbx53c",
    linkUsfans: "https://usfans.com/product/1/774801852263?ref=TX9V9N",
    tag: "RANDOM/BUDGET",
    rating: 5
  },
  {
    name: "SAINT MICHAEL ITEMS",
    category: "Hoodies",
    price: "$19.15",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01y0uVM02A5DIxeSNQl_!!2218164908151-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/p6xcd",
    linkUsfans: "https://usfans.com/product/1/816849221980?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "YEEZY GAP HOODIE",
    category: "Hoodies",
    price: "$21.61",
    image: "https://media.usfans.com/2026/07/30/185507/7f926ffa-afe2-4997-887f-868a60132f3b.jpg",
    linkKakobuy: "https://ikako.vip/de5tf",
    linkUsfans: "https://usfans.com/product/3/5357460006?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CB SHORTS",
    category: "Shorts",
    price: "$18.82",
    image: "https://kk-oss-wh-hk.kakobuy.com/whg/202607/29/efa94021006d9871720b1bd65699d7bd.jpg",
    linkKakobuy: "https://ikako.vip/8tbs5",
    linkUsfans: "https://usfans.com/product/1/903683288896?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "KAPPA TEE",
    category: "Tshirts",
    price: "$9.82",
    image: "https://si.geilicdn.com/pcitem901965113164-659800000197bfef48470a2102c5-unadjust_1200_1200.png",
    linkKakobuy: "https://ikako.vip/kxkss",
    linkUsfans: "https://usfans.com/product/3/7500715484?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RHUDE SHORTS",
    category: "Shorts",
    price: "$10.15",
    image: "https://media.usfans.com/2026/07/28/170044/213431d6-f7cf-4270-8c76-5fea266e4514.jpg",
    linkKakobuy: "https://ikako.vip/zd9nd",
    linkUsfans: "https://usfans.com/product/1/672114067770?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "GODSPEED TSHIRTS",
    category: "Tshirts",
    price: "$8.68",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01N5Byfa1cfDcj0Zkan_!!2220822963627-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/x2qb9",
    linkUsfans: "https://usfans.com/product/1/980415866781?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "FLEXX FANTASIES HOODIE",
    category: "Hoodies",
    price: "$29.29",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01q8tcHF2IpUN6xdm7F_!!2212643669335.jpg",
    linkKakobuy: "https://ikako.vip/xghnk",
    linkUsfans: "https://usfans.com/product/2/YXjy0Ho2Kro7Qc64OBD94dqzSipYvlKomJmHq99Gb58iU6BB6mcfJQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MARGIELA T-SHIRTS",
    category: "Tshirts",
    price: "$10.64",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01ZUWoYf2C3xKuz90t2_!!2206818368419-0-cib.jpg",
    linkKakobuy: "https://ikako.vip/an2k3",
    linkUsfans: "https://usfans.com/product/1/729458250237?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "Margiela Future",
    category: "Shoes",
    price: "$103",
    image: "https://si.geilicdn.com/wdseller901910887734-2df00000019b65296bde0a23041a_1536_1536.jpg",
    linkKakobuy: "https://ikako.vip/fkxmb",
    linkUsfans: "https://usfans.com/product/3/7337653369?ref=TX9V9N",
    tag: "ANON / BEST",
    rating: 5
  },
  {
    name: "ARMANI TSHIRTS",
    category: "Tshirts",
    price: "$7.37",
    image: "./items/img-1797371731947.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F918881654433.html&affcode=archivee",
    linkUsfans: "https://usfans.com/product/1/918881654433?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "DAVIS TEE",
    category: "Tshirts",
    price: "$15.65",
    image: "https://si.geilicdn.com/wdseller1940384309-0d1c0000019ab6df51ed0a2304a0_1320_1320.jpg",
    linkKakobuy: "https://ikako.vip/xvj77y",
    linkUsfans: "https://usfans.com/product/3/7615274469?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "CELINE LEOPARD HOODIE",
    category: "Hoodies",
    price: "$43.48",
    image: "https://media.usfans.com/2026/07/06/142521/1a99fe46-a4b4-4026-ada1-3a29513278ee.jpg",
    linkKakobuy: "https://ikako.vip/tar4e",
    linkUsfans: "https://usfans.com/product/2/yjh42VjFmuVsK8Ir_GLiryqqd6G_B_ir5MTnPck43OkDvMEfW1EvjA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NIKE TEE",
    category: "Tshirts",
    price: "$7.22",
    image: "https://si.geilicdn.com/pcitem706980371-0ffd00000178631d9f650a21c2a8-unadjust_653_651.png",
    linkKakobuy: "https://usfans.com/product/3/4330697574?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/4330697574?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NIKE SWEATPANTS",
    category: "Pants",
    price: "$12.03",
    image: "https://si.geilicdn.com/pcitem706980371-20f40000016c374af6f30a217205_662_659.jpg",
    linkKakobuy: "https://usfans.com/product/3/2897688465?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/2897688465?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NIKE SHORTS",
    category: "Shorts",
    price: "$12.83",
    image: "https://media.usfans.com/2026/07/08/115818/59059c2a-adef-40ae-b60e-6685b217c26e.jpg",
    linkKakobuy: "https://usfans.com/product/3/7460410141?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7460410141?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ADIDAS LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$11.23",
    image: "https://si.geilicdn.com/pcitem706980371-0af8000001955a7093e20a239646_831_814.jpg",
    linkKakobuy: "https://usfans.com/product/3/7406850255?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7406850255?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NIKE HOODIE",
    category: "Hoodies",
    price: "$15.24",
    image: "https://si.geilicdn.com/pcitem706980371-111d0000017bb49873530a20e273-unadjust_764_752.png",
    linkKakobuy: "https://usfans.com/product/3/4416194209?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/4416194209?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NIKE PANTS",
    category: "Pants",
    price: "$13.63",
    image: "https://si.geilicdn.com/pcitem706980371-222900000175c4fb8f0b0a20b7b9-unadjust_677_708.png",
    linkKakobuy: "https://usfans.com/product/3/4155451033?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/4155451033?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JORDAN TEE",
    category: "Tshirts",
    price: "$9.62",
    image: "https://si.geilicdn.com/pcitem706980371-5626000001805a104b080a22d3fa-unadjust_595_572.png",
    linkKakobuy: "https://usfans.com/product/3/4732348767?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/4732348767?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ALO TEE",
    category: "Tshirts",
    price: "$15.55",
    image: "https://si.geilicdn.com/wdseller1489596767-3b2800000195d4e08b9d0a2304aa_800_800.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7433632753%3Fref%3DTX9V9N",
    linkUsfans: "https://usfans.com/product/3/7433632753?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "YEEZY 350",
    category: "Shoes",
    price: "$21.11",
    image: "./items/yeezy350.webp",
    linkKakobuy: "https://usfans.com/product/3/7614226321?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7614226321?ref=TX9V9N",
    tag: "LJR / BUDGET",
    rating: 5
  },
  {
    name: "NUMBER NINE LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$27.51",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01RjeXuo1CUylGS6ccY_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D984045117545",
    linkUsfans: "https://usfans.com/product/2/7y-Sp87o1tdBBmkkiu2v_2ubkX5X5StMgQX8gPx-SsYFjMe5_r3iEA?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE HOODIE (HONGSHENG)",
    category: "Hoodies",
    price: "$40.60",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01A4YzBk1CUylGL6DKt_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D984697380403",
    linkUsfans: "https://usfans.com/product/2/fTgiDZ1X8w8_zwX76t_0NEa_wV5s3Tkng5AbvCQqLE7-rgH7nD0f1A?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE LAMBRETTA GREY",
    category: "Hoodies",
    price: "$40.60",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01esCYiy1CUyl9tyjkg_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D984708856733",
    linkUsfans: "https://usfans.com/product/2/DsT4ao3BdRNzftmx4SSwrbCDYYQJcxbE-tpdqjisepJBzL9Uj4QKiw?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE SHORTS",
    category: "Shorts",
    price: "$30.78",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01em97yL1CUynydaJ1y_!!2025450085.png",
    linkKakobuy: "https://usfans.com/product/2/wXii5y3AOfojQPMwVflVKOk34yrBwQU2s0QWXM8bvZwVWVwJG2VtmE0?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/wXii5y3AOfojQPMwVflVKOk34yrBwQU2s0QWXM8bvZwVWVwJG2VtmE0?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NN SOVC CREWNECK",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$37.33",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN010lq0kW1CUylrmdHmP_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D994414671611",
    linkUsfans: "https://usfans.com/product/2/6odiEZAO7N9yBPIBf4P_hgwDMKsa32oRsNfCZxZMom94Tm3vQ9rLdw?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE 'FOREIGN MAN'",
    category: "Tshirts",
    price: "$24.23",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01lKBSmK1CUyo0Hcptf_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1049432215554",
    linkUsfans: "https://usfans.com/product/2/_ATc4r1hvnT1speU5_AjWHjipU7thGBhhQYYbO3GgMVwwhJ45HTrIGE?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE TEE #2",
    category: "Tshirts",
    price: "$20.96",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01qbCWc01CUyo0L5lXU~crop,39,0,1172,1563~_!!2025450085.jpg",
    linkKakobuy: "https://item.taobao.com/item.htm?id=1052037176142",
    linkUsfans: "https://usfans.com/product/2/0X5h3i45DBkP78_NHcxWBcwAYI52AKWamth0lThOdNlZedmX1PdbdVI?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE 'BLEEDING METAL HEART'",
    category: "Tshirts",
    price: "$25.87",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01IMI6GB1CUynZXDDBt~crop,19,0,1131,1131~_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1041556541300",
    linkUsfans: "https://usfans.com/product/2/4QoTZmb2zg_ESLCEUiW8dNcz0U0pRnfLWrfqL0CX-wUbUsEPU6tN0Z0?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NN SHIELD SWEATPANTS",
    category: "Pants",
    price: "$43.88",
    image: "./items/nnshieldpants.webp",
    linkKakobuy: "https://usfans.com/product/2/o8fyXRsMal-9i6jM0FaLmrhSXulcwTQbdLmZS_D-6c-09Q6puHjdaQ?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/o8fyXRsMal-9i6jM0FaLmrhSXulcwTQbdLmZS_D-6c-09Q6puHjdaQ?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE ROLLING STONES",
    category: "Tshirts",
    price: "$24.33",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN013BbJcN1CUyoBk6hvI~crop,128,86,953,1270~_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1053340774823",
    linkUsfans: "https://usfans.com/product/2/yzI3t55i1qRrISAilEpT1c-rfF7B2f5gEM-_W_5Zcu_c8lcEkbe7THo?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "BEAUTY BEAST TINK HOODIE",
    category: "Hoodies",
    price: "$55.34",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01Tnf4LF1CUymooE5UP_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D991296281095",
    linkUsfans: "https://usfans.com/product/2/bF6fgoRa_OmAPgVgt8FIa26NqvWGU5YAIwW5Gkciee4yyup6Zwc6HA?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE GOTHAM CITY (HONGSHENG)",
    category: "Tshirts",
    price: "$22.60",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01OAH7OR1CUyo0TSIIZ_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1049398623576",
    linkUsfans: "https://usfans.com/product/2/RY7ahVDmszWuMF5o5AjkwfAAn0fyAvHOvI-KS85Nblj0Rcp7y3dCyBw?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE VANDALISM TEE",
    category: "Tshirts",
    price: "$25.89",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01brCDkx1CUynZE9dsJ~crop,0,15,1163,1550~_!!2025450085.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1041866305669",
    linkUsfans: "https://usfans.com/product/2/M096odBzS0TvjIdV3bnn4bbFRnMT4AMIJiXrslJQhhYuUy4eHmc35eI?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "RANDOM BAGGY JEANS",
    category: "Pants",
    price: "$10.16",
    image: "./items/randombaggy.webp",
    linkKakobuy: "https://usfans.com/product/1/721399386912?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/721399386912?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "BUDGET SHORT JEANS",
    category: "Shorts",
    price: "$9.60",
    image: "https://kk-oss-wh-hk.kakobuy.com/whg/202608/04/ac57960f2266b9eb5f4b0d659bbd710c.jpg",
    linkKakobuy: "https://usfans.com/product/1/715119132747?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/715119132747?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "FLARED JEANS",
    category: "Pants",
    price: "$11.80",
    image: "./items/flaredjeans.webp",
    linkKakobuy: "https://usfans.com/product/1/743752498961?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/743752498961?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "FORGET ME HOODIE",
    category: "Hoodies",
    price: "$29.33",
    image: "./items/forgetmehoodie.webp",
    linkKakobuy: "https://usfans.com/product/3/7790508049?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7790508049?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RALPH LAUREN SAKURA POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$17.70",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01qQq90i2H5OvxAVOdU_!!2221903629099-0-cib.jpg",
    linkKakobuy: "https://usfans.com/product/1/1039921176688?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/1039921176688?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "RALPH LAUREN POLO (milan,paris,etc)",
    category: "Tshirts",
    subcategory: "polo",
    price: "$9.90",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01W3iax8rHXVB0yQLY_!!2220868832142-0-cib.jpg",
    linkKakobuy: "https://usfans.com/product/1/987017902603?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/987017902603?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "RALPH LAUREN BASIC POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$14",
    image: "https://media.usfans.com/2026/08/05/154342/8cc559e4-6905-44ae-b088-ee36276c3234.jpg",
    linkKakobuy: "https://usfans.com/product/2/2Bjm5IXEmgI8ygP2JViloBQKEGZWx6rLSgWaJ5ezPrQyyZEs6eQJMA?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/2Bjm5IXEmgI8ygP2JViloBQKEGZWx6rLSgWaJ5ezPrQyyZEs6eQJMA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RALPH LAUREN STRIPED POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$11.14",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01gmndXZ1zsiWQxgTeE_!!2219804286770-0-cib.jpg",
    linkKakobuy: "https://usfans.com/product/1/925942857409?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/925942857409?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "STARS POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$16.04",
    image: "https://img.alicdn.com/bao/uploaded/i1/3072186629/O1CN019kqXbr1yq8UAigWoE_!!3072186629.jpg",
    linkKakobuy: "https://usfans.com/product/2/jWf9QiDRFXeANBN3-g_2qBDmnnec2ZxtDHmveman4DmkGi8re52ChQ?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/jWf9QiDRFXeANBN3-g_2qBDmnnec2ZxtDHmveman4DmkGi8re52ChQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR NOTE JEANS",
    category: "Pants",
    price: "$55.53",
    image: "./items/hystericnote.webp",
    linkKakobuy: "https://usfans.com/product/2/zKtNSLKGNsqqomkhRmNkSXCgJFsV9oc-aVEqxJanhBz4u8gkxJv3Hw?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/zKtNSLKGNsqqomkhRmNkSXCgJFsV9oc-aVEqxJanhBz4u8gkxJv3Hw?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC SMOKING GIRL TEE",
    category: "Tshirts",
    price: "$26.05",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01L8NaLW1RR3dYUTkP1_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1029156277376",
    linkUsfans: "https://usfans.com/product/2/sknP-zfxkpyErd30lBHhbZpBplFdRrtsH_vOJxA0pmu9rrP6PSA_sJQ?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$57.20",
    image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01cMsB1B1RR3f5rwhTl_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1014829368956",
    linkUsfans: "https://usfans.com/product/2/m1v7yaiYMOPggWb0JqLw7NI4eyJ5YXOaaM2Efk1cbBBmu2RZFfexgFM?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$37.53",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN017wc35K1RR3eIrliTm_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1047537951561",
    linkUsfans: "https://usfans.com/product/2/SWfhOim9z-BzxbkYtNnkjMU9skWfGxPi3jqdE6Hi4Eh-CPmyNeUyCiE?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR FLAG BEAR",
    category: "Tshirts",
    price: "$24.42",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN01Hx6B8y1RR3eyZOUxR_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1040922820684",
    linkUsfans: "https://usfans.com/product/2/9ykMfXTpOcsw3nr9MRCzZGJSYu1dddvqsl_67T5gZz2U2ESsDJRUwSI?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HELMUT LANG TEE",
    category: "Tshirts",
    price: "$37.53",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN01si59D01RR3fJi9fIy_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1063078399076",
    linkUsfans: "https://usfans.com/product/2/S6dw_9vH76xBUUL8sN43Bsi2i4O43Xm_Da1IC1ad6NAOJwbpORJ6BhQ?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR HOODIE",
    category: "Hoodies",
    price: "$47.40",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01bNnfGe1RR3cXqqcXW~crop,152,0,865,1154~_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D969485946389",
    linkUsfans: "https://usfans.com/product/2/EqWavkIqQwNfiWXI_n8DIElEEKzPjFBPbJ2dqzW4fHzwG3X5EdfSuQ?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "BEAUTY BEAST SAILOR MOON TEE",
    category: "Tshirts",
    price: "$35.90",
    image: "https://img.alicdn.com/bao/uploaded/i3/2126072107/O1CN01x2gDaw1RR3eraQtwa_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1053246456361",
    linkUsfans: "https://usfans.com/product/2/VEI_cMve69R3N1D-ureRQNU6XYDpnGbc-VRYEzfZvFxPLrhzqZXcl40?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "BEAUTY BEAST TINK TEE",
    category: "Tshirts",
    price: "$44.07",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01CoYuQh1RR3dIdbSdz_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1016486372795",
    linkUsfans: "https://usfans.com/product/2/-RGsau8vrLa85IvlOiAvcLLw7J-fbNkqY8KupOyeNJnhQEpF0bsT5Ag?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "VIVIENNE WESTWOOD POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$37.53",
    image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01CrlRFr1RR3f30EW1U_!!2126072107.heic",
    linkKakobuy: "https://usfans.com/product/2/_wqw4aCVFgIDXCd5NSLgpvuXglgEJTKDfsLQM7Z02jkvHA-c4c_VKT0?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/_wqw4aCVFgIDXCd5NSLgpvuXglgEJTKDfsLQM7Z02jkvHA-c4c_VKT0?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC CALL ME HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$49",
    image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01SMmCpa1RR3cuntiry~hdr~livephoto~_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D986855670758",
    linkUsfans: "https://usfans.com/product/2/qH46QiLCnko1kRhz0TAOAJYKZ9Dj2HQJlTA-6yUsj_-A1RqDdXwkOA?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC TEE",
    category: "Tshirts",
    price: "$21.14",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01GDZj981RR3dfW3LwB_!!2126072107.heic",
    linkKakobuy: "https://usfans.com/product/2/afwJw4h5ssxawR1uxxtE-5ehM670F9z75FB2TcUiod73IuW9tCWDJ0E?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/afwJw4h5ssxawR1uxxtE-5ehM670F9z75FB2TcUiod73IuW9tCWDJ0E?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "NUMBER NINE PAIN TEE",
    category: "Tshirts",
    price: "$26.05",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN016bo8T11RR3eSW7iY5_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1051366086621",
    linkUsfans: "https://usfans.com/product/2/e6ND4_illNNgcp3jqIv3iHx9GAhdaNxEOGFjUz0O0lnn-CdEYwJpfcc?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "NN YOU KNOW YOU RIGHT",
    category: "Tshirts",
    price: "$26.05",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN01AdmAyU1RR3ef14VkY_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1054639494129",
    linkUsfans: "https://usfans.com/product/2/4fjdKPcBN0pXeRym5K-QfP9E6tzbphZi8C28EFst6u_WUfvyFIFfheE?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR BLITZKRIEG",
    category: "Tshirts",
    price: "$22.79",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN011zjAcG1RR3e4aqAV9_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1045741596551",
    linkUsfans: "https://usfans.com/product/2/CrVW1W2B9KDNu_kmNPYUmtNwiLaoVzPPLw4975tsQX1AprJQVMmNosI?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$29.35",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN01mEHOj91RR3ejCTYZP_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055972734591",
    linkUsfans: "https://usfans.com/product/2/jphYOSlUxHn3tt2o2hHCk9lxn0NhI2pSGcwVF6blHuhMDibEDDlMGgg?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR OASIS TEE",
    category: "Tshirts",
    price: "$26.05",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01zuYKkg1RR3eSkCjFW_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1053244864074",
    linkUsfans: "https://usfans.com/product/2/2byUKztzyid8yZuzOiTk9A36AC37iQNQB76C_I2MgUZkGtwMUmDNYIE?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HYSTERIC BEAR HOODIE",
    category: "Hoodies",
    price: "$47.36",
    image: "https://img.alicdn.com/bao/uploaded/i3/2126072107/O1CN01Txm31Y1RR3cSnEPWs_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D998807955538",
    linkUsfans: "https://usfans.com/product/2/6mJCee9fzgv3JKMLxvq8FCqyTbmCUfPpbrSByjCIWGkuylZtkDACQQ",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "RICK OWENS VANS (2PAC)",
    category: "Shoes",
    price: "$125.90",
    image: "https://si.geilicdn.com/pcitem1727599812-52cd0000018c25d6edf10a231179_1279_1486.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D6561387515",
    linkUsfans: "https://usfans.com/product/3/6561387515?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "CALVIN KLEIN BOXERS",
    category: "Underwear",
    price: "$5.50",
    image: "https://media.usfans.com/2026/08/10/132818/2a053a17-ca1d-48ed-872c-c7ae335dcf7d.jpg",
    linkKakobuy: "https://usfans.com/product/1/996598139208?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/996598139208?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "ED HARDY JEANS",
    category: "Pants",
    price: "$34.10",
    image: "https://img.alicdn.com/bao/uploaded/i1/2479034848/O1CN01tPFgT21lgRC1K3Vq1_!!2479034848.jpg",
    linkKakobuy: "https://usfans.com/product/2/eHTh_3rHnt53lX8Db48estsNNq3jFxUyaUcB9vVp_sz0IjnTJoQiaQ?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/eHTh_3rHnt53lX8Db48estsNNq3jFxUyaUcB9vVp_sz0IjnTJoQiaQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "UNDERCOVER JEANS",
    category: "Pants",
    price: "$39.18",
    image: "./items/ucjeans.webp",
    linkKakobuy: "https://usfans.com/product/2/mPQQLI01LJ_YqIvIhcj3tnOnKcbW3XK_ETz-ypJqV1orwG8bSP1MY5U?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/mPQQLI01LJ_YqIvIhcj3tnOnKcbW3XK_ETz-ypJqV1orwG8bSP1MY5U?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VETEMENTS ZURICH ANTWERPEN TEE",
    category: "Tshirts",
    price: "$27.54",
    image: "https://img.alicdn.com/bao/uploaded/i2/3822597683/O1CN01VSwsi126cs7vgm1B6_!!3822597683.webp",
    linkKakobuy: "https://usfans.com/product/2/vXnufMRY36yz4CWGSe23Ul2-UhCIPZx3os_43vuzZ-Std7AOnqAxAHI?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/vXnufMRY36yz4CWGSe23Ul2-UhCIPZx3os_43vuzZ-Std7AOnqAxAHI?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MARGIELA GATS",
    category: "Shoes",
    price: "$59.01",
    image: "https://si.geilicdn.com/wdseller1505219366-1a0100000199075dd9d20a2303ee_1184_1184.jpg",
    linkKakobuy: "https://ikako.vip/yvvktz",
    linkUsfans: "https://usfans.com/product/3/7779545401?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "BAPE CROCS",
    category: "Shoes",
    subcategory: "slides",
    price: "$21.31",
    image: "https://si.geilicdn.com/wdseller1505219366-0bb0000001976628c2810a2395a3_1179_1179.jpg",
    linkKakobuy: "https://ikako.vip/renvcj",
    linkUsfans: "https://usfans.com/product/3/7783613998?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "KOBE 6,8,9",
    category: "Shoes",
    price: "$63.93",
    image: "https://si.geilicdn.com/open1733523732-1234478995-5f31000001937e800af50a210559_1179_884.jpg",
    linkKakobuy: "https://ikako.vip/ykdwts",
    linkUsfans: "https://usfans.com/product/3/7783092788?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "NIKE VOMERO 5",
    category: "Shoes",
    price: "$36.06",
    image: "https://si.geilicdn.com/wdseller1745861162-08a30000019d204531790a8132bd_1206_1207.jpg",
    linkKakobuy: "https://ikako.vip/z6yfs",
    linkUsfans: "https://usfans.com/product/3/7783623906?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "NIKE ZOOM FLY 6",
    category: "Shoes",
    price: "$40.89",
    image: "https://si.geilicdn.com/wdseller1505219366-3fa6000001955e3244720a230215_1080_1080.jpg",
    linkKakobuy: "https://ikako.vip/fccrs",
    linkUsfans: "https://usfans.com/product/3/7780614251?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "NIKE P6000",
    category: "Shoes",
    price: "$36.06",
    image: "https://si.geilicdn.com/wdseller1745861162-71d80000019ac0a1dbf60a207569_1179_1180.jpg",
    linkKakobuy: "https://ikako.vip/7ry92",
    linkUsfans: "https://usfans.com/product/3/7780621997?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "BURBERRY SLIPPERS",
    category: "Shoes",
    subcategory: "slides",
    price: "$32.63",
    image: "./items/burberryslippers.webp",
    linkKakobuy: "https://ikako.vip/wb5fd",
    linkUsfans: "https://usfans.com/product/3/7780596355?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "YSL TEE",
    category: "Tshirts",
    price: "$13.94",
    image: "https://img.alicdn.com/bao/uploaded/i4/2222264012868/O1CN01C5JnBJ1X3b3ldKNdT_!!2222264012868.jpg",
    linkKakobuy: "https://usfans.com/product/2/SPrQntyUkYPt-3KgqqtT6N6tvS-rTmNYm8xL6JQHYfkNesptOtYR4Gc?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/SPrQntyUkYPt-3KgqqtT6N6tvS-rTmNYm8xL6JQHYfkNesptOtYR4Gc?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HBA LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$37.37",
    image: "https://img.alicdn.com/bao/uploaded/i1/2210299185015/O1CN013FemWB1muvHOAGsLb_!!2210299185015.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D841353897367",
    linkUsfans: "https://usfans.com/product/2/MkDeEUAku-hohmhMgGqub09LheiF66tO9bgKlfFLb8MNhr0XyBOdjg?ref=TX9V9N",
    tag: "VOGUE",
    rating: 5
  },
  {
    name: "VESCARTES ONI HOODIE",
    category: "Hoodies",
    price: "$60.48",
    image: "https://si.geilicdn.com/wdseller1995625455-6ec20000019f4195fb370a230417_3025_3026.jpg",
    linkKakobuy: "https://usfans.com/product/3/7803167673?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7803167673?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "VESCARTES CHURCH JACKET",
    category: "Jackets",
    price: "$47.37",
    image: "https://si.geilicdn.com/wdseller1995625455-62730000019bd504712b0a23138d_1290_1720.jpg",
    linkKakobuy: "https://usfans.com/product/3/7665557479?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7665557479?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "NOTE TREE HOODIE",
    category: "Hoodies",
    price: "$30.89",
    image: "https://si.geilicdn.com/wdseller1995625455-37130000019ecacd3e3f0a20e284_1280_1282.jpg",
    linkKakobuy: "https://usfans.com/product/3/7788996856?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7788996856?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PEACEINWAR MULTIDIMENSIONAL HOODIE",
    category: "Hoodies",
    price: "$39.18",
    image: "https://si.geilicdn.com/wdseller1995625455-4eff0000019f655494450a23138d_3025_3026.jpg",
    linkKakobuy: "https://usfans.com/product/3/7807096959?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7807096959?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "VERSCARTES CHERRY BLOSSOM HOODIE",
    category: "Hoodies",
    price: "$47.37",
    image: "https://si.geilicdn.com/wdseller1995625455-14c70000019f93de20370a23b6ac_1320_1760.jpg",
    linkKakobuy: "https://usfans.com/product/3/7815363956?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/3/7815363956?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "CARDIGAN ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$30.82",
    image: "https://img.alicdn.com/bao/uploaded/i2/346392213/O1CN010npMdU1SDbaTaZneI_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D954349990038",
    linkUsfans: "https://usfans.com/product/2/d2euXv7GyNtweonmsYeGJaP_iFZGx0LFA-7cvNAYmTTs8gtchmajqw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NOTE POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$14.43",
    image: "https://img.alicdn.com/bao/uploaded/i3/346392213/O1CN01C1ZoNa1SDbcqsPBKt_!!346392213.jpg",
    linkKakobuy: "https://usfans.com/product/2/bsshG_uncEs_HztnbZAr6qjFa1uQM4ygPQn9pFcp4yBZuuy8u56HwTc?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/bsshG_uncEs_HztnbZAr6qjFa1uQM4ygPQn9pFcp4yBZuuy8u56HwTc?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "PATCHWORK SLIM TEE",
    category: "Tshirts",
    price: "$14.43",
    image: "https://img.alicdn.com/bao/uploaded/i3/346392213/O1CN014tcydU1SDbYtEjnq3_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D916769760503",
    linkUsfans: "https://usfans.com/product/2/Ft37DqgAEoW76ialRznXC5avGAVw5eImT2SU_0gPa-b_4JjAB0dLXQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MORO WAFFLE LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$19.35",
    image: "https://img.alicdn.com/bao/uploaded/i1/346392213/O1CN01CADyKQ1SDbd2kH0Ep_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1003167239130",
    linkUsfans: "https://usfans.com/product/2/XTPo78-GmiyFWZOyy4YPUSBpZT70KpETMFHIDxbTEbUzPsMMd8FpEdA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "USA FLAG ZIP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$25.90",
    image: "https://img.alicdn.com/bao/uploaded/i3/346392213/O1CN01ecoNaB1SDba4QmjQ0_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D942810138262",
    linkUsfans: "https://usfans.com/product/2/_pSpcyDjTVZemeOfBpYRK9jX_pkwEewbp3qtIJgDsXmYdCe7wx0kyw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM WHITE TEE",
    category: "Tshirts",
    price: "$12.79",
    image: "https://img.alicdn.com/bao/uploaded/i4/346392213/O1CN012AUdBZ1SDbYnZGm8O_!!346392213.jpg",
    linkKakobuy: "https://usfans.com/product/2/K5MutcsOxnCQSa4sTSTihF3Pv_mUtSdrPIfRTLg9mf1k2lcGVNrR3A?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/K5MutcsOxnCQSa4sTSTihF3Pv_mUtSdrPIfRTLg9mf1k2lcGVNrR3A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BOXY HOODED CARDIGAN",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$25.90",
    image: "https://img.alicdn.com/bao/uploaded/i4/346392213/O1CN01aPa01A1SDbaeFh31p_!!346392213.jpg",
    linkKakobuy: "https://usfans.com/product/2/1bgO862q9BfzCdg7qfBzcX_XJ2GNOlM3yV3BAKAQ0CqvvT8ZJcCPGQ?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/1bgO862q9BfzCdg7qfBzcX_XJ2GNOlM3yV3BAKAQ0CqvvT8ZJcCPGQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "WAFFLE USA LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$19.35",
    image: "https://img.alicdn.com/bao/uploaded/i4/346392213/O1CN01V1tryo1SDbZMmDLvh_!!346392213.jpg",
    linkKakobuy: "https://usfans.com/product/2/tGiYT7gtxVPyFwWy8DiYP-eD45-TW5rGiqHxIYrh3jW9NJzvfJ1Scg?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/2/tGiYT7gtxVPyFwWy8DiYP-eD45-TW5rGiqHxIYrh3jW9NJzvfJ1Scg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NUMBER NINE T-SHIRT",
    category: "Tshirts",
    price: "$14.67",
    image: "https://img.alicdn.com/bao/uploaded/i1/2943390456/O1CN01Ouqaas1FEtbvGWPN4_!!2943390456.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D850743820998",
    linkUsfans: "https://usfans.com/product/2/OsPphev-_aJgQVSLnwdXijQH5MLGmVW1Xj9veqwY78Xkv3uZs0Atyw?ref=TX9V9N",
    tag: "LMYER",
    rating: 4
  },
  {
    name: "COMPRESS GYMSHARK TEE",
    category: "Tshirts",
    price: "$5.76",
    image: "https://media.usfans.com/2026/08/20/104555/47640019-1490-4c03-bf3d-084e43016c6f.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F1%2F927820001124",
    linkUsfans: "https://usfans.com/product/1/927820001124?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MERCEDES BENZ TEE",
    category: "Tshirts",
    price: "$4.08",
    image: "https://img.alicdn.com/bao/uploaded/i2/839766424/O1CN01Nqgltb1xKFAud7dL8_!!839766424.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D723821143736",
    linkUsfans: "https://usfans.com/product/2/RhbACJ76z_DurxiJTkzFthWssidfjaegeTXwNJf7BRzbgfUGPp7UGw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MONCLER POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$6.41",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01IADLgi1Cti6dYLvjC_!!2219481280139-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F1%2F919803013702",
    linkUsfans: "https://usfans.com/product/1/919803013702?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CASABLANCA T-SHIRTS",
    category: "Tshirts",
    price: "$11.08",
    image: "https://si.geilicdn.com/open1624782517-1624782517-1c370000019574c4be9e0a22d249_900_900.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7684858750",
    linkUsfans: "https://usfans.com/product/3/7684858750?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "WEST COAST CHOPPERS LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$16.44",
    image: "https://media.usfans.com/2026/08/08/213527/5fb99705-8c0a-4858-b257-a5f835c1fedc.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F1%2F827994506682",
    linkUsfans: "https://usfans.com/product/1/827994506682?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "WHO ATE ALL PUSSY TEE",
    category: "Tshirts",
    price: "$11.48",
    image: "https://img.alicdn.com/bao/uploaded/i3/2218252751209/O1CN013CWTCc1KnlrsZKpjO_!!2218252751209.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D869918350175",
    linkUsfans: "https://usfans.com/product/2/wrNf0squjWVLE208bjJXyOwnyOtb7XquyBUikSBA0BheQOfDWqwfDw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "UNDERCOVER 06AW INSECT JEANS",
    category: "Pants",
    price: "$49.16",
    image: "./items/06awinsect.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D991666428473",
    linkUsfans: "https://usfans.com/product/2/o6dMtvbqM7jQ6NRyQ3_Z11L1D7BI0pbKWrrTQaKfUmXYsmnd9LgDNQ?ref=TX9V9N",
    tag: "眼泪club",
    rating: 5
  },
  {
    name: "BIG BOY SHORTS",
    category: "Shorts",
    price: "$14.47",
    image: "https://img.alicdn.com/imgextra/i1/3447686649/O1CN01ly1fTp1yzIOyOpZ9i_!!3447686649.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.html%3Fid%3D759570060248",
    linkUsfans: "https://usfans.com/product/2/KhMy40gdm1bZQIvmH0_Wo3lQlYffwq4OQ8UlKYdYQaCfiPK_hVkJ5w?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ULTRALIGHT SHORTS",
    category: "Shorts",
    price: "$27.29",
    image: "https://si.geilicdn.com/wdseller1940384309-35d10000019b138aaf980a2301f1_1320_1320.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7631408037",
    linkUsfans: "https://usfans.com/product/3/7631408037?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "BROWN VINTAGE SHORTS",
    category: "Shorts",
    price: "$16.28",
    image: "https://img.alicdn.com/bao/uploaded/i1/2212509635566/O1CN01GvDLQP1qzHTAC5xme_!!2212509635566.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.html%3Fid%3D809804989823",
    linkUsfans: "https://usfans.com/product/2/oxEjN3KpBx3jvLlS9NDQwsxbXxrM6uRw71PmHB4gy85UCqd7YQV8ow?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VINTAGE WASHED SHORTS #2",
    category: "Shorts",
    price: "$15.62",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212509635566/O1CN01NRgnPF1qzHLauODZS_!!2212509635566.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.html%3Fid%3D722239425551",
    linkUsfans: "https://usfans.com/product/2/I0lSeJurYwgi5JyA_RGmer0E0vmS2dC4yXs1X0MbxGtUnoLwYOLbqQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "GYM SHARK SHORTS",
    category: "Shorts",
    price: "$16.44",
    image: "https://img.alicdn.com/bao/uploaded/i4/3704401267/O1CN01YoVu991LEKcrOoWbF_!!3704401267.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.html%3Fid%3D746491732438",
    linkUsfans: "https://usfans.com/product/2/Vna1_ixJqwi5KqFAS_QpgySx8Ac8OZeULx2SmFNRF-EnnvHzpKybrQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM T-SHIRTS",
    category: "Tshirts",
    price: "$6.25",
    image: "https://media.usfans.com/2026/05/24/094244/523949bf-c381-453e-b7f0-7b5d1562b86a.jpg",
    linkKakobuy: "https://usfans.com/product/1/896628437121?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/896628437121?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CALVIN KLEIN THONGS",
    category: "Underwear",
    price: "$11.51",
    image: "https://si.geilicdn.com/pcitem1234071531-1d450000019f7e95325f0a8132bd-unadjust_918_926.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7809359271",
    linkUsfans: "https://usfans.com/product/3/7809359271?ref=TX9V9N",
    tag: "BAYMAXSOCKS",
    rating: 5
  },
  {
    name: "CERTIFIED FREAK HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$29.76",
    image: "https://img.alicdn.com/bao/uploaded/i4/1801124778/O1CN01SPFkHO1lANRqLsFiB_!!1801124778.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D863480165301",
    linkUsfans: "https://usfans.com/product/2/F9oTNQ6sQ7mnfqvzJsAiFBSeFIipd22-G7BSPYhRgWDx-eeGHuIrRQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "YE MUST BORN AGAIN HOODIE",
    category: "Hoodies",
    price: "$14.47",
    image: "https://img.alicdn.com/bao/uploaded/i3/2075710764/O1CN01OaAJHM1HVxRxTDbg1_!!2075710764.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D652795879259",
    linkUsfans: "https://usfans.com/product/2/r_KLodHhtZGwyxL4q-nIeaWSnU8Gqx2iYFJu0tXHaHdoak_1Wt4R0A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RICK OWENS DRKSHDW PANTSS",
    category: "Pants",
    price: "$26.80",
    image: "https://img.alicdn.com/bao/uploaded/i2/2214514093/O1CN01JCrXsO1g6e8tZktHn_!!2214514093.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D908386666823",
    linkUsfans: "https://usfans.com/product/2/qcdfrHJvxZq2oY0JbsNFBPymyH5wh9AHcVZVKC7Fp1qO_LuOYxtoOQ?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "verscartes cherry blossom jeans",
    category: "Pants",
    price: "$17.76",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01GrgRTV2AyAzpDLAga_!!2222325418271-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1045220427999.html",
    linkUsfans: "https://usfans.com/product/1/1045220427999?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "RANDOM FIVE BUTTONS JEANS",
    category: "Pants",
    price: "$30.91",
    image: "https://img.alicdn.com/bao/uploaded/i2/346392213/O1CN01bWrhmd1SDbbgqyCxQ_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1007496500280",
    linkUsfans: "https://usfans.com/product/2/yCNL_nKygI21n_KZMQsDF9VJZmQxvJg6Gbw5FYE7z1sTjJmoBgIaxuY?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CARHARTT JEANS",
    category: "Pants",
    price: "$12.23",
    image: "./items/carharttjeans.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F1%2F845225146226",
    linkUsfans: "https://usfans.com/product/1/845225146226?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA WFP TEE",
    category: "Tshirts",
    price: "$16.28",
    image: "https://si.geilicdn.com/wdseller1258568610-2b790000019e369f73ec0a23037f_1320_1321.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7766546617",
    linkUsfans: "https://usfans.com/product/3/7766546617?ref=TX9V9N",
    tag: "SATANMADE",
    rating: 5
  },
  {
    name: "BALENCIAGA LOOP SPORTS JACKET",
    category: "Jackets",
    price: "$65.44",
    image: "./items/bls.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7664397603%26spider_token%3Db7c0",
    linkUsfans: "https://usfans.com/product/3/7664397603?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "GOYARD PHONE CASE",
    category: "Belts",
    price: "$1.40",
    image: "https://cbu01.alicdn.com/img/ibank/22777373006_436360510.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F631910643130.html",
    linkUsfans: "https://usfans.com/product/1/631910643130?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "IPHONE MAGSAFE CASE",
    category: "Belts",
    price: "$1.07",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01FpbCvq1zWGh7BpuMu_!!3953236721-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F1%2F667647980956",
    linkUsfans: "https://usfans.com/product/1/667647980956?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "RALPH LAUREN USA SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$25.65",
    image: "https://media.usfans.com/2026/08/27/220520/067f1572-bee0-4f1d-9c7f-ce63f6c7b568.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F943439407506.html",
    linkUsfans: "https://usfans.com/product/1/943439407506?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "GREER STREET TEE",
    category: "Tshirts",
    price: "$13.98",
    image: "https://si.geilicdn.com/wdseller1995625455-6f1e0000019f9351c2fc0a230449_4284_4287.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7812069589",
    linkUsfans: "https://usfans.com/product/3/7812069589?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "CHROME HEARTS SUNGLASSES",
    category: "Belts",
    subcategory: "glasses",
    price: "$2.14",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01yNkeuR26fcPZ5isWj_!!2219836167689-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F936065068550.html",
    linkUsfans: "https://usfans.com/product/1/936065068550?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "CARTIER SUNGLASSES BUDGET",
    category: "Belts",
    subcategory: "glasses",
    price: "$13.98",
    image: "https://img.alicdn.com/bao/uploaded/i1/65329823/O1CN01tyuoKL2MQzIIRNmhB_!!65329823.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D669173517215",
    linkUsfans: "https://usfans.com/product/2/Qgb1N88uivKRrCSWbCKssuGInWIoPB2-pG6yRerZJe3aJkwhEjOw_w?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR GUITAR TEE (WHITE)",
    category: "Tshirts",
    price: "$26.13",
    image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01zPu6j01RR3exmaRzj_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1059970527256",
    linkUsfans: "https://usfans.com/product/2/kh8iCblw1CFG4x_HDyW563FNvNJqy6L7tVypFB2Yx2MQNwe96l0-2ks?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "NATIONAL GEOGRAPHIC TEE",
    category: "Tshirts",
    price: "$8.19",
    image: "https://media.usfans.com/2026/08/27/153730/75172967-a89e-4ff0-a234-dd0812e53e82.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1012429810968",
    linkUsfans: "https://usfans.com/product/2/7enlK_5pMpbxScJ-UA_vQ6Viv6rOGw3OoIbx_mFZAKO1lz8r4EeyPIU?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CR7 TEE",
    category: "Tshirts",
    price: "$7.71",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN019bVsMs1Yz8GIp9uvL_!!2217950923129-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F816615191785.html",
    linkUsfans: "https://usfans.com/product/1/816615191785?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MAISON MARGIELA T-SHIRT",
    category: "Tshirts",
    price: "$9.53",
    image: "https://media.usfans.com/2026/08/27/140751/7f34c239-796f-4033-af12-2d8f45985004.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F907117531177.html",
    linkUsfans: "https://usfans.com/product/1/907117531177?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "GLOGANG HOODIE'S",
    category: "Hoodies",
    price: "$29.58 - $41.90",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01xlMQTV2Bsxwo1VSPD_!!2217591168395-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F1%2F774801852263",
    linkUsfans: "https://usfans.com/product/1/774801852263?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CELINE LOGNSLEEVE",
    category: "Tshirts",
    price: "$17.26",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01mr369O23fDF8R3LyA_!!2220831547282-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F980126094840.html",
    linkUsfans: "https://usfans.com/product/1/980126094840?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "LGB TEE",
    category: "Tshirts",
    price: "$14.62",
    image: "https://img.alicdn.com/bao/uploaded/i2/2208067697769/O1CN0114wcHw27GG9j1y0tx_!!2208067697769.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1017737154416",
    linkUsfans: "https://usfans.com/product/2/yzYs-inK8ZXsv2jmfz9KHRo2icONTLBD1oQ-TDYOc80mR8PhMm4ASYs?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MINJI JINWENCHI TEE",
    category: "Tshirts",
    price: "$5.35",
    image: "https://img.alicdn.com/bao/uploaded/i4/2208782615098/O1CN01OL7VDT1nWwBHpA2Of_!!2208782615098.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D893729574019",
    linkUsfans: "https://usfans.com/product/2/tqNib5Nus0IcNk--WmoQzH8wVr4jY4hXDGouliaK3UW0mxPOnUrUug?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DEPUTY TEE",
    category: "Tshirts",
    price: "$14.62",
    image: "https://si.geilicdn.com/wdseller1940384309-4d1600000199c4433eff0a2305d8_1320_1320.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7567319841",
    linkUsfans: "https://usfans.com/product/3/7567319841?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "JIL SANDRE TEE",
    category: "Tshirts",
    price: "$17.74",
    image: "https://img.alicdn.com/bao/uploaded/i4/1588063656/O1CN01uAFv0r1csV5KrM0Bi_!!1588063656.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D944458054166",
    linkUsfans: "https://usfans.com/product/2/I_es4-RaZvsp8v2GkU3sWhFPJ-X_YzcgckZjuouq4FdGliFEM9E0FQ?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "VAMP TEE",
    category: "Tshirts",
    price: "$10.95",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212643669335/O1CN01nuAbEP2IpUF4Sh9Lv_!!2212643669335.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D809406858727",
    linkUsfans: "https://usfans.com/product/2/8GEdAPS6l6FT2iw0C94YYcopK9D22X5iX1zOntK6xA79JyjUPkkRlg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ERD HOODIE BEST",
    category: "Hoodies",
    price: "$48.44",
    image: "https://si.geilicdn.com/wdseller1399882362-7d690000019af8cef6c90a239646_1179_1562.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7627149437",
    linkUsfans: "https://usfans.com/product/3/7627149437?ref=TX9V9N",
    tag: "暗号made / BEST",
    rating: 5
  },
  {
    name: "ERD LAKE BLUE HOODIE",
    category: "Hoodies",
    price: "$48.44",
    image: "https://si.geilicdn.com/wdseller1399882362-3c8100000198668fdc520a20e284_1206_1622.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7518681507",
    linkUsfans: "https://usfans.com/product/3/7518681507?ref=TX9V9N",
    tag: "暗号made / BEST",
    rating: 5
  },
  {
    name: "ERD HOODIE DISTRESSED HEM CREWNECK",
    category: "Hoodies",
    price: "$49.10",
    image: "https://si.geilicdn.com/wdseller1399882362-0a7f00000198c209999a0a8133cc_1206_1184.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7528498255",
    linkUsfans: "https://usfans.com/product/3/7528498255?ref=TX9V9N",
    tag: "暗号made / BEST",
    rating: 5
  },
  {
    name: "ERD TEEN JUST WANTED LOVE LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$27.75",
    image: "https://si.geilicdn.com/wdseller1399882362-13b400000193b6f37d6e0a23111a_1080_1080.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7321144671",
    linkUsfans: "https://usfans.com/product/3/7321144671?ref=TX9V9N",
    tag: "暗号made / BEST",
    rating: 5
  },
  {
    name: "ERD MUSSOLINI HOODIE",
    category: "Hoodies",
    price: "$53.21",
    image: "https://si.geilicdn.com/wdseller1399882362-1db8000001993ce291320a811411_1206_1206.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7548909474",
    linkUsfans: "https://usfans.com/product/3/7548909474?ref=TX9V9N",
    tag: "暗号made / BEST",
    rating: 5
  },
  {
    name: "RAF SIMONS MORAL TEE",
    category: "Tshirts",
    price: "$9.69",
    image: "https://img.alicdn.com/bao/uploaded/i2/3926619803/O1CN01JtXLRP2MHplzvpF3K_!!3926619803.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1051398369817",
    linkUsfans: "https://usfans.com/product/2/CrGXKzaHUD6_bwaTyb4E8o480bYvGoOWeqMubhq5Nn9Sy1hgxLxnw4s?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "BALENCIAGA BRITNEY HOODIE",
    category: "Hoodies",
    price: "$26.11",
    image: "https://si.geilicdn.com/wdseller1951584266-29970000019bb24049390a23c1e0_1179_1544.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7665579001",
    linkUsfans: "https://usfans.com/product/3/7665579001?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "NOFAITH BLUE WASHED JEANS",
    category: "Pants",
    price: "$47.29",
    image: "./items/nfsbluewashed.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D967052135981",
    linkUsfans: "https://usfans.com/product/2/7xHv6XTaBbQGNjUy_06-sxx6ijzOfqoWvZ08aKdk5fz4akC7NEh9kw?ref=TX9V9N",
    tag: "BADMOODCLUB",
    rating: 5
  },
  {
    name: "NOFAITH BOOTCUT JEANS",
    category: "Pants",
    price: "$57.11",
    image: "./items/nfsbbootcut.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1001089524068",
    linkUsfans: "https://usfans.com/product/2/Mzw3hPjh9hm9kjiMj3MCThzfAnO6X9VWylqxO-0HcFrxVvspgzGlUN0?ref=TX9V9N",
    tag: "BADMOONCLUB",
    rating: 5
  },
  {
    name: "NOFAITH PANTS",
    category: "Pants",
    price: "$55.67",
    image: "./items/nfspants.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1016323263904",
    linkUsfans: "https://usfans.com/product/2/JTCyWsGMzPoITwZj-W1SrhT-m_4auMYevqA-gJBuzHrUdqjM0M24ZTg?ref=TX9V9N",
    tag: "BADMOODCLUB",
    rating: 5
  },
  {
    name: "UNDERCOVER LOSER TEE",
    category: "Tshirts",
    price: "$26.11",
    image: "https://img.alicdn.com/bao/uploaded/i2/3578229930/O1CN01FBwscJ2NE04yIx7BF_!!3578229930.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1050926714276",
    linkUsfans: "https://usfans.com/product/2/sJu17kkMUOrhzKJoQYMsg0exNq83sX3SxQJMvt49PY8azm3VUFez44o?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA ARENA HIGH",
    category: "Shoes",
    price: "$98.36",
    image: "./items/arenahigh.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1059064104086",
    linkUsfans: "https://usfans.com/product/2/ybrYgmO7jzixgFt6tfWmhoTTW2W7WbVirINywpvnBnyGS1sRyASevqc?ref=TX9V9N",
    tag: "MAKEMOOD / BEST",
    rating: 5
  },
  {
    name: "JORDAN 12",
    category: "Shoes",
    price: "$73.89",
    image: "https://si.geilicdn.com/open1733523732-1234478995-62750000019379b0dd250a210298_2560_2560.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7780610171",
    linkUsfans: "https://usfans.com/product/3/7780610171?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "HELIOT EMIL HIKING BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$206.40",
    image: "https://img.alicdn.com/bao/uploaded/i1/3065565146/O1CN01kxMuNu1nsvDv40Uka_!!3065565146.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D946095291364",
    linkUsfans: "https://usfans.com/product/2/_eoL4-rSKxu_OAWkAa4CKWhfT0EUGh7VUjq2GpY9tyicmd1YljV-Kg?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "BAZO BUNNY BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$131.20",
    image: "https://img.alicdn.com/bao/uploaded/i3/2210299185015/O1CN01fBtDKF1muvQTYitDE_!!2210299185015.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1044974776406",
    linkUsfans: "https://usfans.com/product/2/7Jk6rt4ZdcXSJV9Ea-lmTcId2DWjszXQB2hIFLBQlHhmLSKgZJiVERM?ref=TX9V9N",
    tag: "VOGUE",
    rating: 5
  },
  {
    name: "RICK OWENS X MONCLER BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$140.89",
    image: "https://img.alicdn.com/bao/uploaded/i1/2080185832/O1CN0135p2pS1sx6tw2p3XP_!!2080185832.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D915705546576",
    linkUsfans: "https://usfans.com/product/2/4xZW-xk1szELfkh4z-iEdpqqnQRfOCrUBwOAf7TGGHgzsmclommNPw?ref=TX9V9N",
    tag: "DUJIA STUDIO / RANDOM??",
    rating: 5
  },
  {
    name: "HBA AVALANCHE BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$147.26",
    image: "https://img.alicdn.com/imgextra/i1/2217802793950/O1CN01dzwyHo1f39cAjOxdz_!!2217802793950.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1062310399265",
    linkUsfans: "https://usfans.com/product/2/aOD0wdmK423bVCdgyRhxUf5v7H2AgstKT-XoIT9i6aJCVi7PaxkFJ18?ref=TX9V9N",
    tag: "NIE / BEST",
    rating: 5
  },
  {
    name: "NEWROCK X VETEMENTS",
    category: "Shoes",
    price: "$173.89",
    image: "https://img.alicdn.com/bao/uploaded/i4/2217802793950/O1CN01xYAEqu1f39a4xjjH3_!!2217802793950.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1006417785627",
    linkUsfans: "https://usfans.com/product/2/tPOtsNAGUiXwmNhdJqG6N5cFgxQ8aDvmCIs7Ekgd5rpALa8YCwNYuaU?ref=TX9V9N",
    tag: "NIE / BEST",
    rating: 5
  },
  {
    name: "BALENCIAGA ARENA LOW",
    category: "Shoes",
    price: "$98.36",
    image: "./items/arenalow.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1066942945466",
    linkUsfans: "https://usfans.com/product/2/VW1tFfyWGxNn7tmxNzUW1wPCxyM-OUmhVNFU99C5dcWddscMPDplmlc?ref=TX9V9N",
    tag: "MAKEMOOD / BEST",
    rating: 5
  },
  {
    name: "GUCCI HIGH TOPS",
    category: "Shoes",
    price: "$77.18",
    image: "https://si.geilicdn.com/wdseller1437660918-66c80000019adb8c56bc0a20e273_1204_1204.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7622585971",
    linkUsfans: "https://usfans.com/product/3/7622585971?ref=TX9V9N",
    tag: "TOP DREAMER",
    rating: 5
  },
  {
    name: "SUPRA SKYTOP",
    category: "Shoes",
    price: "$63.71",
    image: "https://img.alicdn.com/bao/uploaded/i4/901791614/O1CN01GkvfNhDh1LL1jNZR_!!901791614.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D544387649855",
    linkUsfans: "https://usfans.com/product/2/3ZupPm8vHbXFWbzKi1MmkXYCCb9fiUz3p4LInfiVolINXB732His6A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "PHILIP PLEIN SNEAKERS",
    category: "Shoes",
    price: "$53.86",
    image: "https://img.alicdn.com/bao/uploaded/i1/2854361675/O1CN01EDidYuSNLcK1chua_!!2854361675.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D635154229795",
    linkUsfans: "https://usfans.com/product/2/2_SMkHRdQ2TNYT4gsmIJAkLPq6GMi-7-Ft74XsrHT9Ou-F-9WwLvsw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DC COURT GRAFFIK",
    category: "Shoes",
    price: "$26.28",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN017KU5sg29fZDkYuYul_!!2219411848095-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F946228500846.html",
    linkUsfans: "https://usfans.com/product/1/946228500846?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "BALENCIAGA MONDAY",
    category: "Shoes",
    price: "$50.91",
    image: "https://si.geilicdn.com/wdseller1845163825-461c0000019424c90d3e0a23038e_1080_1080.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7611473323",
    linkUsfans: "https://usfans.com/product/3/7611473323?ref=TX9V9N",
    tag: "XA = BEST",
    rating: 5
  },
  {
    name: "BAPE SLIDES",
    category: "Shoes",
    subcategory: "slides",
    price: "$19.22",
    image: "https://images.stockx.com/images/BAPE-Ape-Head-Slipper-Brown.jpg?fit=fill&bg=FFFFFF&w=480&h=320&q=60&dpr=1&trim=color&updated_at=1645778315",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7780853435",
    linkUsfans: "https://usfans.com/product/3/7780853435?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA FUR SLIDES",
    category: "Shoes",
    subcategory: "slides",
    price: "$11.50",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01UFVps8261JbBp88i7_!!2217765417601-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F801093394090.html",
    linkUsfans: "https://usfans.com/product/1/801093394090?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "RYBAKI / FISH SLIDES",
    category: "Shoes",
    subcategory: "slides",
    price: "$1.61",
    image: "https://img.alicdn.com/bao/uploaded/i2/1937358767/O1CN015RPww22EdL7BFcGb5_!!1937358767.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D697177016515",
    linkUsfans: "https://usfans.com/product/2/7nqa8DFsWgJU6ZRoy0QlOFDlJk3Vg73wxDo6SWAZaxNZuvEuJVZdlw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "PEACEINWAR THERMAL LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$24.47",
    image: "https://si.geilicdn.com/wdseller1995625455-50320000019d8b42d5210a2305d8_3025_3026.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7735264633",
    linkUsfans: "https://usfans.com/product/3/7735264633?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "GREER STREETS SHORTS",
    category: "Shorts",
    price: "$21.19",
    image: "https://si.geilicdn.com/wdseller1995625455-54230000019f88ddefaf0a2305d8_1320_1760.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7810610971",
    linkUsfans: "https://usfans.com/product/3/7810610971?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "WACKS THERMAL LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$24.47",
    image: "https://si.geilicdn.com/wdseller1995625455-4bd40000019f88dc9d5f0a2102b1_4284_4287.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7810595299",
    linkUsfans: "https://usfans.com/product/3/7810595299?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "IHS SWEATPANTS",
    category: "Pants",
    price: "$37.61",
    image: "https://si.geilicdn.com/wdseller1995625455-03de0000019f7eb0831b0a23c1e0_4284_4284.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7812089028",
    linkUsfans: "https://usfans.com/product/3/7812089028?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "IDT SWEATPANTS",
    category: "Pants",
    price: "$37.61",
    image: "https://si.geilicdn.com/wdseller1995625455-31e30000019fb251bd800a2102b1_4258_4261.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7815475769",
    linkUsfans: "https://usfans.com/product/3/7815475769?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "IDT ARROGANT HOODIE",
    category: "Hoodies",
    price: "$34.32",
    image: "https://si.geilicdn.com/wdseller1995625455-4c570000019fad0cc8180a23c191_4284_4287.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7817705818",
    linkUsfans: "https://usfans.com/product/3/7817705818?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PEACEINWAR BRAIN HOODIE",
    category: "Hoodies",
    price: "$35.31",
    image: "https://si.geilicdn.com/wdseller1995625455-497f0000019f6551dfde0a23c1e0_3025_3026.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7810161744",
    linkUsfans: "https://usfans.com/product/3/7810161744?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PEACEINWAR ICELAND HOODIE",
    category: "Hoodies",
    price: "$34.16",
    image: "https://si.geilicdn.com/wdseller1995625455-22340000019d24d7fdc00a210247_1320_1760.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7717389783",
    linkUsfans: "https://usfans.com/product/3/7717389783?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PROJECT CAPRI PANTS",
    category: "Pants",
    price: "$30.38",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202606/20/8f0b18e8fcc36d0b83c818a105134d85.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F850707276274.html",
    linkUsfans: "https://usfans.com/product/1/850707276274?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "PROJECT CAPRI TSHIRTS",
    category: "Tshirts",
    price: "$14.78",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01O49Pcg2BsxwXSW0M7_!!2217591168395-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F815232196489.html",
    linkUsfans: "https://usfans.com/product/1/815232196489?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "VERTABRAE TSHIRTS BUDGET",
    category: "Tshirts",
    price: "$12.32",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01V8W7YM2Bsy3UCgaJB_!!2217591168395-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F823544923536.html",
    linkUsfans: "https://usfans.com/product/1/823544923536?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "SAINT VANITY ITEMS",
    category: "Pants",
    price: "$32.02",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202608/28/5e34b980c3fd30736213e29ba057e339.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F899126915070.html",
    linkUsfans: "https://usfans.com/product/1/899126915070?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "SMOKEDOPE2016 PEAK TOUR HOODIE",
    category: "Hoodies",
    price: "$39.08",
    image: "https://media.usfans.com/2026/06/05/094602/e06e43e0-3ca8-4f42-b494-123bd5063454.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1050652068209",
    linkUsfans: "https://usfans.com/product/2/v9-advoVLVLzfMibS4pwXq6-MsAP7m0ONpbbQXBZZmNfU1zmLZrTaiY?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SMOKEDOPE2016 PEAK TOUR TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215791284194/O1CN01nEOWD61gquErLhpzq_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1048047823925",
    linkUsfans: "https://usfans.com/product/2/PG5UQazlyvAdWJxD7fQxLhHzYFAFa4ZsCTvHC1hQ7OLu-DTbtybtCjw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NOKIA ANGEL TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN01UtOlQq1gquEyTY7HE_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1050614550782",
    linkUsfans: "https://usfans.com/product/2/t4MubgORlJhuS3AFziM_6x5VgfRRAxsSoQzUsbd4N4FWKSxSBDEO18c?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ETNA VERA VELA TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215791284194/O1CN01C0hrWu1gquD4VIoUK_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1000338243490",
    linkUsfans: "https://usfans.com/product/2/TYpxSYjaf_oaDjlljOlMhhG4L4V_gLFO7o65kwnE8FRANI8xnka4PaY?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BRITISH TEEN TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215791284194/O1CN01hz0Woi1gquD5h2q0w_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1002858668341",
    linkUsfans: "https://usfans.com/product/2/k_W8FuX6TUW4eiDp3QAcC-bQGyE9cwxXGPRwDzLDx9EyxMWR_idV_eU?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG TRIAL SENTENCE TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215791284194/O1CN015MFlvb1gqu9cQE00e_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D919623011875",
    linkUsfans: "https://usfans.com/product/2/Rd4tyTbC_ni654uk2GynJVge8cMJ4Z5Jzy_ybY58sau1l2IHyQiv0g?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG MARTYR TOUR HAT",
    category: "Belts",
    subcategory: "hats",
    price: "$27.59",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN01NAyqSP1gquDD3wI7L_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1004581085729",
    linkUsfans: "https://usfans.com/product/2/J1ddZ9k3kGdlNvXnZHyD8i9QrS-jL8uw269wqXBM55fpn6B992PjFyE?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG EVERSINCE HOODIE",
    category: "Hoodies",
    price: "$42.37",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN016fKbku1gquCPhyXRf_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D989374205237",
    linkUsfans: "https://usfans.com/product/2/bx4RuTN9v_PnnU42gKTQjqf2la06yg3HnhhXLrAtORVndP-4qnsgJQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG RED LIGHT HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$39.08",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN013D4G2D1gquA8SyMXM_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D848413782171",
    linkUsfans: "https://usfans.com/product/2/ogJUwYLr8avMA2KcPXH5Vl1NGxGV80BK_Q-1x9dU5VQe_yoDs5lZOQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "YUNG LEAN UD TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://media.usfans.com/PDA/457dfc76-a123-4780-9019-d332c870dd0c.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D868775547400",
    linkUsfans: "https://usfans.com/product/2/qB47UffB3eQ34XndI2N0vKMR5jZve0W4khNGVf5XJu1IfFdgJCFL2A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BLADEE VIRUS TEE",
    category: "Tshirts",
    price: "$19.38",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215791284194/O1CN01GiHZSc1gqu7SkTbJc_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D862949006239",
    linkUsfans: "https://usfans.com/product/2/QWdWcd-O0sdhTpH3gH20vP6GkPo9VTl_2S2sIxKG4r6bQMHFpAvQeA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG SWEDEN & POLAND TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215791284194/O1CN01FDJ11M1gqu7RuvEIh_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D862549217332",
    linkUsfans: "https://usfans.com/product/2/RxcohHcObsXsgGpW1xSzJVjFhAhO7aONz9eluHGlP4kLHyj91tVvoA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG RED LIGHT TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215791284194/O1CN01akKiLH1gqu8oJma1I_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D841249526824",
    linkUsfans: "https://usfans.com/product/2/RjR_1mgc1xxRDpCECvyGuV8LC3Rdn1gJ1wabLwqwcLKX2AHotbfcFA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "YUNG LEAN TEE #2",
    category: "Tshirts",
    price: "$19.38",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215791284194/O1CN01iNWhUU1gqu94qyxnE_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D904894227280",
    linkUsfans: "https://usfans.com/product/2/-CcD4JHeBMUawkKuNdWwFABBP2BXlPvrL5tvjok4XEWQ5sqgm-I7-A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG EVERSINCE POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$26",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215791284194/O1CN01mjdsHm1gquC1rpmN8_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D981907392756",
    linkUsfans: "https://usfans.com/product/2/8t2GXWH58Wyu9F0riGXs2-BWiPyKRDQqatcolrPVjkgee7d-24bT8A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG TRASH ISLAND TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://media.usfans.com/2026/06/29/161147/aa26a30c-e768-4249-82af-6baa27da7841.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D998385156444",
    linkUsfans: "https://usfans.com/product/2/wXzoECtREFq1op7ZLu4d3-CmqfDUSwgw8jYDKGIaGHl4SDsG6LkqUQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG SAINT MICHAEL TEE",
    category: "Tshirts",
    price: "$19.38",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215791284194/O1CN01g1LtnS1gqu93nNWBl_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D909311332419",
    linkUsfans: "https://usfans.com/product/2/nrgNSfAUw69AM9tj91tI-y_ULnKm_M89LqUJKV_ZGRpmKbAlyrdqMA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DRAIN TEE",
    category: "Tshirts",
    price: "$21.02",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215791284194/O1CN01BDVBuH1gqu8W3bxvV_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D892219403341",
    linkUsfans: "https://usfans.com/product/2/Q4IFSxaHg4peYD3RcRdq41KnutW4srsNW20Feibrz6bncDyto1MJNQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "COLD VISIONS LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$29.56",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215791284194/O1CN01criLCG1gqu6zK8vei_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D854770514865",
    linkUsfans: "https://usfans.com/product/2/WVXIxaUcDREtDDJEqa_AuJeuW0adj-ur9olQcW0ZwU_wcAYXW9IxQQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DG STARDUST TOUR TEE",
    category: "Tshirts",
    price: "$19.38",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215791284194/O1CN019J1wex1gqu708Y2ji_!!2215791284194.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D856215166815",
    linkUsfans: "https://usfans.com/product/2/upOqZgtxr7km5HmQ2si991eQXIh4ZPV5QF7s2UWK_kT5Vk9Et5QMzg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CDG TEE",
    category: "Tshirts",
    price: "$14.62",
    image: "https://media.usfans.com/2026/08/30/194739/0bb90a76-cd6d-46d4-80aa-7077549db88e.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D884935784366",
    linkUsfans: "https://usfans.com/product/2/dLvEupBaR0C4Yf0hishSvRDgp1fZ34LPf44MIdEyJjYKAjFbAka-wA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "HBA APHEX TWIN TEE",
    category: "Tshirts",
    price: "$24.31",
    image: "https://img.alicdn.com/bao/uploaded/i2/82460901/O1CN011Vrum51IWhyqvQZ9I~crop,0,295,1773,1773~_!!82460901.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1027031180710",
    linkUsfans: "https://usfans.com/product/2/2C_NxozCERVcA07dL2RdXsvIaWECYIFcD2k_uM1jULIhT-F28rR1WhY?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NUMBASIA TEE",
    category: "Tshirts",
    price: "$22.66",
    image: "https://img.alicdn.com/bao/uploaded/i3/2221940821665/O1CN01JUR5iz1OAcaEEcCUM_!!2221940821665.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1041970641417",
    linkUsfans: "https://usfans.com/product/2/WNigd94UA-eP7CURIz7_DCoVKp_A1lpGYATPZPx6Sk9hyR5B8X9QU8w?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "LUCKYWORLD TEE",
    category: "Tshirts",
    price: "$26.11",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214713868977/O1CN01wvwbTI2GBWXJA85Tj_!!2214713868977.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D920493794025",
    linkUsfans: "https://usfans.com/product/2/JfwMKMjY1evcGD2KrlXVLoDlor9gafwSoSzL8rCdYIm-gzpImCpZtg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HUMAN REGISTER CODE TEE",
    category: "Tshirts",
    price: "$26.11",
    image: "https://img.alicdn.com/bao/uploaded/i1/2927174202/O1CN013U7zUK1guZ6ZaF2e7_!!2927174202.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D713198791453",
    linkUsfans: "https://usfans.com/product/2/DfFlHLLM8EvsadlAp-bDiBfJfRnG0QitV7ZP44okzTCQJxN3javK9A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CELINE WITCH TEE",
    category: "Tshirts",
    price: "$26.11",
    image: "https://si.geilicdn.com/wdseller1623957871-13d90000019f03da5beb0a230449_1320_1737.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7798817828",
    linkUsfans: "https://usfans.com/product/3/7798817828?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "EXTINCT HBA TEE",
    category: "Tshirts",
    price: "$24.31",
    image: "https://img.alicdn.com/bao/uploaded/i1/82460901/O1CN01jXWzua1IWhz2qatgK_!!82460901.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D922594097252",
    linkUsfans: "https://usfans.com/product/2/YA7FIc9WAQTs36zrDAIOWFg4ZmnKvAf8jJmDE1UXmDYJgZeWF31jeg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "TYPOGRAPHY TEE",
    category: "Tshirts",
    price: "$13.11",
    image: "https://media.usfans.com/2026/08/19/214107/4096fd7a-e538-49bd-9ee8-41e0de0e2da2.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1009176473934",
    linkUsfans: "https://usfans.com/product/2/Vnu_p_aH8nne5qIubtocMy8AWOz-dnjzxPEK7aMaK9G6WWbw16LQZSI?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SKINS TEE",
    category: "Tshirts",
    price: "$22.83",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215792313733/O1CN010D7PK71dRlau58gNa_!!2215792313733.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D963063638156",
    linkUsfans: "https://usfans.com/product/2/y6wO1JE3bqbnJ-kgg4hyN_y7M9JIPhkaxFOsgGPewGk2zgQb8OxNcQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "AD RED LIGHT TEE",
    category: "Tshirts",
    price: "$22.83",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215792313733/O1CN01KwtmgU1dRldBKnilW_!!2215792313733.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1018770789731",
    linkUsfans: "https://usfans.com/product/2/o-KdKkyQvufhBAxu4vgTy1V8_UpnUL11HSND7lI9iMaziNhqdTXRFfk?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DETW TEE",
    category: "Tshirts",
    price: "$31.04",
    image: "https://img.alicdn.com/bao/uploaded/i4/3791109895/O1CN014CBy9y2MxyCH5aASx~crop,0,240,1440,1440~_!!3791109895.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1029410028043",
    linkUsfans: "https://usfans.com/product/2/9vcI0fthX3Km8p7cyJ7tdZrVnevlMYvJHO_ZjzT7HWBPX-otcmNh3do?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "INFRIGEMENTS HBA Tee",
    category: "Tshirts",
    price: "$22.83",
    image: "https://img.alicdn.com/bao/uploaded/i4/2975255440/O1CN01EICYnP1q3ZeO7DgRE_!!2975255440.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D919390897474",
    linkUsfans: "https://usfans.com/product/2/fjCB0u2irG86uhBjSpWmtTUnmuYLw9IYOwG7yj-dx2YgnsIr1VWd7A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "[BUDGET] VETEMENTS TSHIRTS",
    category: "Tshirts",
    price: "$10.86",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01mwLxBk2FFoc0xkn4p_!!2933058851-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F889722162353.html",
    linkUsfans: "https://usfans.com/product/1/889722162353?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "BALENCIAGA NICOLE TEE",
    category: "Tshirts",
    price: "$36.16",
    image: "https://si.geilicdn.com/wdseller1756130041-05d20000019b06610a490a811411_1136_1096.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7632270788",
    linkUsfans: "https://usfans.com/product/3/7632270788?ref=TX9V9N",
    tag: "LIGMA / BEST",
    rating: 5
  },
  {
    name: "SOLOIST TEE",
    category: "Tshirts",
    price: "$9.86",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215682763001/O1CN01pssh4I1Y2VZBDZ63W_!!2215682763001.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D806232780363",
    linkUsfans: "https://usfans.com/product/2/MXA74FNok5B-YRjhcY0E5nAj7bWvaPiiqmxgrV-9BOdNesdvjzEQeQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VETEMENTS 11 GUN CLUB TEE",
    category: "Tshirts",
    price: "$30.87",
    image: "https://img.alicdn.com/bao/uploaded/i3/3822597683/O1CN01SJmprs26cs2ignA8u_!!3822597683.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D946337003435",
    linkUsfans: "https://usfans.com/product/2/0YSpUc4I0_3FAQqs1pYta0wCDRZvUk2uSONGgrTUQ5EhMvU5vMZk8A?ref=TX9V9N",
    tag: "KJMADE / BEST",
    rating: 5
  },
  {
    name: "DEFTONES LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$9.69",
    image: "https://img.alicdn.com/bao/uploaded/i2/179126450/O1CN017QKffS1xW9ix9wkKt_!!179126450.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D703670391171",
    linkUsfans: "https://usfans.com/product/2/Xm2gXCBI4GuOfb4s2Yi37e5tYVwWicMP5jHeFHNXc6gWOEyRDAPvqA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NO E MOSEN LEATHER JACKET",
    category: "Jackets",
    price: "$62.11",
    image: "./items/noemosenj.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D817350360191",
    linkUsfans: "https://usfans.com/product/2/_NcOfkjLCYCllZxqZp_0d4CmOJJDzmf0URtEBFJwj3VuX9mqKIkzlA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DETW WOOL JACKET",
    category: "Jackets",
    price: "$72.13",
    image: "https://img.alicdn.com/bao/uploaded/i1/3791109895/O1CN01xkrsna2MxyAegcuxk_!!3791109895.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D989882809705",
    linkUsfans: "https://usfans.com/product/2/Huyu7UJtV7pJhqND72BeQ16lWFTwFqDXhquT3iI3BTwN9om6bWqiEg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME DENIM JACKET BLUE",
    category: "Jackets",
    price: "$85.44",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202608/29/396d5027245a56707c45114b41d67b22.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D998054961449",
    linkUsfans: "https://usfans.com/product/2/oRIGtU22TZDs6Wzb9ZFlZUoxkbCeSG7Iif_W5M9yLIjQD8863rf2kw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME DENIM JACKET RED",
    category: "Jackets",
    price: "$80.51",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202606/12/2643bbd7daf88d9bfaa8cd2e3fa1cf93.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1005005884227",
    linkUsfans: "https://usfans.com/product/2/vNJKavytavXlBV2p4mP_QxZdyJX6begiFR-Opw0_DJ0n8mQIiAXbfM4?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MONTBELL JACKET",
    category: "Jackets",
    subcategory: "puffer",
    price: "$72.30",
    image: "./items/montbell.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1038430245047",
    linkUsfans: "https://usfans.com/product/2/FtsEztb6-n-OIwKx_4WGGZwbPZsaOq2v1oFP4CNCutzEjf423WJjE30?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME X TNF WINDBREAKER",
    category: "Jackets",
    subcategory: "windbreaker",
    price: "$22.19",
    image: "https://media.usfans.com/2026/08/29/135238/4f5af283-cafa-4bdc-b01f-4946d616bb64.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F824243867207.html",
    linkUsfans: "https://usfans.com/product/1/824243867207?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "SUPREME X TNF JACKET",
    category: "Jackets",
    price: "$45.68",
    image: "https://media.usfans.com/2026/08/13/135837/1145734d-8015-4108-ba7c-deb9a096bbe7.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D862527874499",
    linkUsfans: "https://usfans.com/product/2/bM1zBq4R_ptUMXE7u8fxW5NlBdQmRXeaniosSkpHfDHPOnueUHjaQw?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "UEKK FUR PUFFER",
    category: "Jackets",
    subcategory: "puffer",
    price: "$48.97",
    image: "https://img.alicdn.com/bao/uploaded/i3/3329641338/O1CN01iZxdB71LkqxFqcLY5_!!3329641338.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D861627595826",
    linkUsfans: "https://usfans.com/product/2/siwifIdvLc1sUSPSGaxechpN9C2QnL3B8iZrCFUrZJ2NnGpKUeCRgA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME DENIM FUR JACKET",
    category: "Jackets",
    price: "$106.80",
    image: "https://kako-alosshk-pic.lucklybuy.com/whg/202603/20/5bf6d41dec83a0ca4a290d9ac34bf4e2.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D961767279417",
    linkUsfans: "https://usfans.com/product/2/mpEEuPuiKmZStQw_lQZJXuITaXw1NnW8xVE8gFRgBY6zfkW2zxZ6GA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CHAI STRIPED POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$52.42",
    image: "https://img.alicdn.com/bao/uploaded/i2/3320370237/O1CN01jUgXIH1DcaqOUOa6Z_!!3320370237.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D821335305418",
    linkUsfans: "https://usfans.com/product/2/rHapqGUhHd8UEa2csxQZPdM2qQfdpw5Pcxd_YkPBwAUFOquvcENvUA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JADED POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$24.49",
    image: "https://img.alicdn.com/bao/uploaded/i2/2200548663844/O1CN01KrtpHp1eGba7xcWzK_!!2200548663844.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D993927534961",
    linkUsfans: "https://usfans.com/product/2/VBzKAS5Kvz77H4qp3WoGdoPwokrahNGrcBIvpyNhu3w7VAZCYe9zgg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JADED POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$25.96",
    image: "https://si.geilicdn.com/wdseller1405292126-05d800000195c4a1da570a239646_1290_1690.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7783186981",
    linkUsfans: "https://usfans.com/product/3/7783186981?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA LOOP POLO",
    category: "Tshirts",
    subcategory: "polo",
    price: "$22.84",
    image: "https://si.geilicdn.com/wdseller1258568610-3ca30000019c8025b7e30a2303ee_600_721.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7697319588",
    linkUsfans: "https://usfans.com/product/3/7697319588?ref=TX9V9N",
    tag: "SATANMADE",
    rating: 5
  },
  {
    name: "ANOVAIR HELNEY",
    category: "Tshirts",
    price: "$34.51",
    image: "https://img.alicdn.com/bao/uploaded/i4/2221000788969/O1CN01mowouA2G7rSNa4viT_!!2221000788969.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055245992185",
    linkUsfans: "https://usfans.com/product/2/7PkQnHQkXKAdKVyMMMNM7Hp5hGN3kb-5ZhkB4qHx0QN_9Hv7u2MGNbY?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "545 HENLEY",
    category: "Tshirts",
    price: "$32.04",
    image: "https://img.alicdn.com/bao/uploaded/i2/2221000788969/O1CN01obqe1Y2G7rSNXLzJF_!!2221000788969.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055252256020",
    linkUsfans: "https://usfans.com/product/2/Qcser0Z9-o9LKqYP6GnI5MYFvRxxh8Pwy-tNDx46SfRfiFLsMPgfmDw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SLP FLANNEL",
    category: "Tshirts",
    price: "$28.43",
    image: "https://img.alicdn.com/bao/uploaded/i3/2214183518581/O1CN01uNQjKs2DG9joYmKyx_!!2214183518581.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D985364355778",
    linkUsfans: "https://usfans.com/product/2/DK2kPHcuwg7XbSCpjvFU7lmHM4PbfgiHObVQeKhf15I5b2LjY3jG7g?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CHROME HEARTS FLANNEL",
    category: "Tshirts",
    price: "$32.70",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01EpNsvh20yV4inRuqI_!!2218799276918-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F979422621108.html",
    linkUsfans: "https://usfans.com/product/1/979422621108?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "NOFAITH JEANS BLACK",
    category: "Pants",
    price: "$36.48",
    image: "https://media.usfans.com/2026/08/23/110537/65a9bc0a-0fa4-4903-8d5d-e3976dfe91cd.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D848401729469",
    linkUsfans: "https://usfans.com/product/2/WXrDCxnJPuOa8IytUCHVVPsA45E1bCeAWT-PkotmOILRBrQlgyI1ww?ref=TX9V9N",
    tag: "BADMOODCLUB",
    rating: 5
  },
  {
    name: "JUNO RINSE JEANS",
    category: "Pants",
    price: "$49.29",
    image: "./items/junorinsejeans.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1041917371194",
    linkUsfans: "https://usfans.com/product/2/gcP-gFnt3n9PbTvmXapXbZ_9l7NW9Trfx3ekAgR30v7EoGWVyXtGiaE?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ACNE 3D JEANS",
    category: "Pants",
    price: "$37.43",
    image: "./items/acne3djeans.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7381247260",
    linkUsfans: "https://usfans.com/product/3/7381247260?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "COLDASIA JEANS",
    category: "Pants",
    price: "$57.18",
    image: "./items/img-1796864346344.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1008937084952",
    linkUsfans: "https://usfans.com/product/2/E7eEdrRlFm5huHiv9IhEbENszqfV9dayakdFxIjRUqb2IQleCyvc_2o?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NO E MOSEN CAMO PANTS",
    category: "Pants",
    price: "$53.90",
    image: "https://media.usfans.com/PDA/650abf8f-80f2-4d48-bbe4-0faa0dce758e.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D765728979961",
    linkUsfans: "https://usfans.com/product/2/PbvfSr1_EpOsXvuUdEoFCu6B_G_k2EL8bAfq3Ab3mWgQX6B4q7Webg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JADED LDN FLAG JEANS",
    category: "Pants",
    price: "$35.82",
    image: "https://img.alicdn.com/bao/uploaded/i2/2713525982/O1CN011xjEoT1u3o8IkWJIY_!!2713525982.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D732986821302",
    linkUsfans: "https://usfans.com/product/2/aKAsGNJotL38ETKY6qAigGwBIOOWE8FAMsbRaxQW4K9repK0HKE7aA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VETEMENTS EMBRO JEANS",
    category: "Pants",
    price: "$65.40",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202608/07/fc3fd55524d97e8ad228eac5229d3faa.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D809980001702",
    linkUsfans: "https://usfans.com/product/2/CfniQqBHHrjgXqXPqqs9Q3AOzthHJySXfT1h61dLOt4SDhTm1erAgQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA PLAID JEANS",
    category: "Pants",
    price: "$34.18",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202608/27/7448a2522c51c832d0862dc647544543.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7783255839",
    linkUsfans: "https://usfans.com/product/3/7783255839?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MOWALOLA CUFFED SWEATS",
    category: "Pants",
    price: "$28.43",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202608/23/6e4e97e5aa29d98fe9f6c39fe1bc83ab.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D970955320865",
    linkUsfans: "https://usfans.com/product/2/JsrfiOP8BPvND90b-81ZWUZPzSRD3E2N7dQX5LdIBrLFvbauwM2NpA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VETEMENTS HI-SPEED SWEATS",
    category: "Pants",
    price: "$57.35",
    image: "https://img.alicdn.com/bao/uploaded/i3/2201254611318/O1CN01eToFQR1LbgtVLMpPB_!!2201254611318.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D739795518212",
    linkUsfans: "https://usfans.com/product/2/0bpI09NUEOiW8fHfilm38fBfq8bsy2USd7KMMDRvPTiWmO5QUplusA?ref=TX9V9N",
    tag: "BADMOODCLUB",
    rating: 5
  },
  {
    name: "ARTIEMASTER 350GSM SWEATS",
    category: "Pants",
    price: "$10.36",
    image: "./items/img-1796865466595.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F727120435119.html",
    linkUsfans: "https://usfans.com/product/1/727120435119?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RICK OWENS SWEATS",
    category: "Pants",
    price: "$22.84",
    image: "https://img.alicdn.com/bao/uploaded/i3/672277232/O1CN01Acc2Bz23IJIfjw2Ku_!!672277232.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D559495506460",
    linkUsfans: "https://usfans.com/product/2/U1RbWuavizWRR-W563vyS23uBb-8WHW8lY0jvlwMaAe5ypMO3O3NqQ?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "FYREWRLD PLAID SHORTS",
    category: "Shorts",
    price: "$32.86",
    image: "https://media.usfans.com/2026/08/07/115957/f13da22b-f4f7-43af-9869-e40c49372722.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1072105696140",
    linkUsfans: "https://usfans.com/product/2/OZccFJ7FTZzbxRvXJftiwrWdwoRTNWA58v1opEoa90lF0A4Bc6tlIc0?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JOSHUA JAMAL SHORTS",
    category: "Shorts",
    price: "$29.41",
    image: "https://img.alicdn.com/bao/uploaded/i3/2210283781838/O1CN01uw7ykF1PRr6EDdNlF_!!2210283781838.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1037930369961",
    linkUsfans: "https://usfans.com/product/2/5PL2oTIz5vFJwnAEhcmLs1-8chxRhyhXGkp4uKw9L7ZTYmPrGK6WVyc?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "LULULEMON SOCKS",
    category: "Underwear",
    price: "$1.56",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01Y08mHo2BXtqzxXUVj_!!2215386608349-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F990840917396.html",
    linkUsfans: "https://usfans.com/product/1/990840917396?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CARHARTT SOCKS",
    category: "Underwear",
    price: "$1.48",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN0116fNE51RHRGcjHxNW_!!2220176752086-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F953212468946.html",
    linkUsfans: "https://usfans.com/product/1/953212468946?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ACNE STUDIOS SOCKS",
    category: "Underwear",
    price: "$2.79",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01axjPQ81RHRHfGdWyO_!!2220176752086-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F977560773006.html",
    linkUsfans: "https://usfans.com/product/1/977560773006?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "GALLERY DEPT SOCKS",
    category: "Underwear",
    price: "$2.96",
    image: "https://si.geilicdn.com/pcitem1234071531-3a790000018775fab8fe0a22b3e4_1280_1280.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7589277587",
    linkUsfans: "https://usfans.com/product/3/7589277587?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA SOCKS",
    category: "Underwear",
    price: "$4.92",
    image: "https://si.geilicdn.com/open1847561709-1234478995-584100000196397f19440a231226_1276_1276.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7447271651",
    linkUsfans: "https://usfans.com/product/3/7447271651?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME TOWEL SOCKS",
    category: "Underwear",
    price: "$1.79",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01m35vVu1TRAyby2WOI_!!6000000002378-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F966066140740.html",
    linkUsfans: "https://usfans.com/product/1/966066140740?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DETW TEE",
    category: "Girls",
    price: "$23.07",
    image: "https://img.alicdn.com/bao/uploaded/i3/3791109895/O1CN01pMgLY22MxyCTVKtXB_!!3791109895.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1034061846140",
    linkUsfans: "https://usfans.com/product/2/ydwUiMV4qZ1f47BFvNuaYY31ZH1aMtIL35H5xs1C9H1ZEm_yAqNMuUg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA PARIS CUP",
    category: "RoomDecor",
    price: "$9",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01LBaiOX2GvmWpTjNy2_!!2212802979078-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F901648491210.html",
    linkUsfans: "https://usfans.com/product/1/901648491210?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "STUSSY JACKET",
    category: "Jackets",
    price: "$41.48",
    image: "./items/stussyjacket.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D6644923605",
    linkUsfans: "https://usfans.com/product/3/6644923605?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "PALACE WHITE JACKET",
    category: "Jackets",
    subcategory: "puffer",
    price: "$63.05",
    image: "./items/palacejacket.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1037232174808",
    linkUsfans: "https://usfans.com/product/2/uvu7tMs_d4evVPSON70a654xSG0tJ_KNDQ39YofeXj29RPxS1qF0Quo?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "GUCCI CHATEAU MARMONT SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$49.61",
    image: "https://si.geilicdn.com/wdseller1623957871-02710000019ff602baa20a23038e_2560_2557.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7821413291",
    linkUsfans: "https://usfans.com/product/3/7821413291?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "NOFAITHSTUDIOS SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$44.63",
    image: "https://img.alicdn.com/bao/uploaded/i1/2213360897592/O1CN01r6llRF25xC1jmn30P_!!2213360897592.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D984729772773",
    linkUsfans: "https://usfans.com/product/2/Y3kHTGzpSNaemU8KzKTcZOX0S7A1mZRryN2YvZw3pr2p4WrUlnqFKA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "GIVENCHY SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$26.22",
    image: "https://img.alicdn.com/bao/uploaded/i2/1055132907/O1CN01nXex8c1XLSF4X5zJk_!!1055132907.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D739760720141",
    linkUsfans: "https://usfans.com/product/2/UL0F4H_xRle5FwHqQ66sbj_uZOdMNwwGwxi-Bg9ivAgaV-ZK6rFjCQ?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "ERD FACE SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$44.47",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215800851954/O1CN016I3y291QIypjclUEp_!!2215800851954.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D754726443757",
    linkUsfans: "https://usfans.com/product/2/ZoHS1uTxgwsBqIeO2aheD-_0bAgqFv9cC3SJI_SqasYskUobDgJ07Q?ref=TX9V9N",
    tag: "暗号made",
    rating: 5
  },
  {
    name: "OFFWHITE SLEEVE",
    category: "Hoodies",
    price: "$22.57",
    image: "https://media.usfans.com/2026/08/25/161317/40778545-c292-431a-a925-f4b47dc739a2.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D813875485383",
    linkUsfans: "https://usfans.com/product/2/kc5T4GGzw5WN6VtJr5nTBcVj1jgM-4rFhClrDeovF54EIfZ6Js2qJA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "AD RED LIGHT DISTRICT HOODIE",
    category: "Hoodies",
    price: "$61.09",
    image: "https://img.alicdn.com/bao/uploaded/i1/2215792313733/O1CN01dX3E5V1dRldOnJKsn_!!2215792313733.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1012296414371",
    linkUsfans: "https://usfans.com/product/2/80EWAkWnV-Qg_BWWHk5XZMOySqJe0LsTZLgpVIcJor79pRlIr21vhY8?ref=TX9V9N",
    tag: "TABBER",
    rating: 5
  },
  {
    name: "GUCCI SILK TEE",
    category: "Tshirts",
    price: "$16.44",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202608/15/474e23be29857265dbe65cb997ff5e91.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1071980154888",
    linkUsfans: "https://usfans.com/product/2/OQKgSYNdNqTzEOXWJ7U4A2-sCNLn8eTVuZwYvDtPee_U9yhhPUFl_fY?ref=TX9V9N",
    tag: "PRODUCEBYDINI",
    rating: 5
  },
  {
    name: "GTA 6 BOX (LARP)",
    category: "RoomDecor",
    price: "$6.40",
    image: "https://img.alicdn.com/bao/uploaded/i1/32038684/O1CN01Jspp1M2E1KaLM2LEs_!!32038684.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1061779742817",
    linkUsfans: "https://usfans.com/product/2/AtMN1iKLSIvoPF2hUm77h7cQjK6kz9xT7kUH3eJcJBw5gFrpJI0JiHE?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JELLYCAT TOYS",
    category: "RoomDecor",
    price: "$3 - $14",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01tdgmDF1qV3OzGtPit_!!2219517375500-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F976578788327.html",
    linkUsfans: "https://usfans.com/product/1/976578788327?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "YOUTUBE PLAY BUTTON",
    category: "RoomDecor",
    price: "$19.59",
    image: "https://img.alicdn.com/bao/uploaded/i2/1666489496/O1CN01sV1yPc2K1E65IhagT_!!1666489496.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D673991675214",
    linkUsfans: "https://usfans.com/product/2/iuFQAj69gE3Xk5agB-p_CzvLuUMdd3rVYOpVyp13I81df67_mJKYXw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CHROME HEARTS CARDS",
    category: "RoomDecor",
    price: "$1.65",
    image: "https://si.geilicdn.com/pcitem1378088195-4e3000000197e536e3400a2396f4_3024_3024.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7503851819",
    linkUsfans: "https://usfans.com/product/3/7503851819?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NETTSPEND REHAB FLAG",
    category: "RoomDecor",
    price: "$4.14",
    image: "https://img.alicdn.com/bao/uploaded/i4/2213180084817/O1CN01RZHB2C1lSEyiyYjtJ_!!2213180084817.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D800435876931",
    linkUsfans: "https://usfans.com/product/2/pxR5hA1kbhWRU9z4SkLd4YUPQkD3xoZroQPC-fktFL29wqYzTt-aQQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BAPE MOUSEPADS",
    category: "RoomDecor",
    price: "$2.78",
    image: "https://img.alicdn.com/bao/uploaded/i1/2200644958919/O1CN012Gea082FkxARJ5IkF_!!2200644958919.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D636239116793",
    linkUsfans: "https://usfans.com/product/2/9rRdcJqjYrue_WfUvJMQgk_PknhgcYDmBofRsPW-k2zan_wfBdMMYw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CHROME HEARTS CRYSTAL DICE",
    category: "RoomDecor",
    price: "$10.80",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01O9jrzM2GvmNHbwSn9_!!2212802979078-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F743890553486.html",
    linkUsfans: "https://usfans.com/product/1/743890553486?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "TAKASHI MURAKAMI PILLOWS",
    category: "RoomDecor",
    price: "$10.30",
    image: "https://img.alicdn.com/bao/uploaded/i1/741571609/O1CN01CloPux1Nky5uTbBKy_!!741571609.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D565679177060",
    linkUsfans: "https://usfans.com/product/2/cSzrulvDcKSx1mDNLl4G0KY9tvYen-e7n8-gQauTLCv6hDglgq3GRQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "FAZE X MURAKAMI MOUSEPAD",
    category: "RoomDecor",
    price: "$4.82",
    image: "https://img.alicdn.com/bao/uploaded/i2/92203689/O1CN01LRTEhZ1d7bvIIJ3g9_!!92203689.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D680559937128",
    linkUsfans: "https://usfans.com/product/2/5yiZJJJjDvqyTtPdxzwcYgIXdAh8bHA827YzQ2q5PIZYMmqY_O_9nQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ICE SPICE FLAG",
    category: "RoomDecor",
    price: "$4.30",
    image: "https://img.alicdn.com/bao/uploaded/i3/2213180084817/O1CN01PSzH991lSExpJE143_!!2213180084817.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D710557276827",
    linkUsfans: "https://usfans.com/product/2/bwCROoO0wvOoXkdNjC429QQNoZ3e1cT94J3t0XWs-EAb2jjxh98glg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DESIGNER BOOKS",
    category: "RoomDecor",
    price: "$27.41",
    image: "https://img.alicdn.com/bao/uploaded/i1/2817547410/O1CN01YFwzyo24bpWHkNC0F_!!2817547410.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D642768295879",
    linkUsfans: "https://usfans.com/product/2/nr0fQVvTv0v23Y0FaBWrwEFkAW7Z6AiXJ1RGZ4w3cien0FSE_vWD6A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME SS26 BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$51.33",
    image: "https://media.usfans.com/2026/08/31/105201/62a82fd4-600e-42f6-ba5f-0823587b0075.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1077271700366",
    linkUsfans: "https://usfans.com/product/2/xwuq43prTwdoHu4Q0eLw4RCEMQOpOBQxYvrZIMhtD0u-GNzTj5oLqTY?ref=TX9V9N",
    tag: "LUFU",
    rating: 5
  },
  {
    name: "SUPREME SS25 BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$51.33",
    image: "https://media.usfans.com/2026/08/31/094009/75c6cb69-eb56-49dc-be5a-6146e3a1df0a.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D977775890145",
    linkUsfans: "https://usfans.com/product/2/rC6qltHnWyQyuC0G-1PcOKUqyCENntf-hg4P0Ea4glOzmt5aSJGn5g?ref=TX9V9N",
    tag: "LUFU",
    rating: 5
  },
  {
    name: "[BUDGET] SUPREME BACKPACKS",
    category: "Belts",
    subcategory: "backpacks",
    price: "$14.79",
    image: "./items/supremebackpack.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D936162683683",
    linkUsfans: "https://usfans.com/product/2/FFtmbab3vTZ97QkONFoa8ZqqQxYVtJIyyVxvlSbmP33BSo5Enjwfhg?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "ALYX BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$32.89",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01Cmo79l2LDQF7zearQ_!!2219473329658-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F896645383136.html",
    linkUsfans: "https://usfans.com/product/1/896645383136?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NE-NET BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$14.12",
    image: "https://img.alicdn.com/bao/uploaded///img.alicdn.com/imgextra/i1/279331395/O1CN01cOza5P1MAxR005wSK_!!279331395.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D765744109854",
    linkUsfans: "https://usfans.com/product/2/SgASfW4MKZ23TlgIqPgccppPoe85sg7BjgiDk_QPPo8KthmwZeV4oA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ALYX BACKPACK #2",
    category: "Belts",
    subcategory: "backpacks",
    price: "$30.43",
    image: "https://img.alicdn.com/bao/uploaded/i1/1980285384/O1CN01Vlff6h1pdvEciJNrH_!!1980285384.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D666252752742",
    linkUsfans: "https://usfans.com/product/2/W1ix7do0JjwMXnmr4IqAKVywi52MH3TdYfT2GI9dD7BriEu_OKJziw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "PRAYING SET",
    category: "Girls",
    price: "$49.50",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202606/01/cca8a5de9bd5d73cb6d7d1645fe1fe9b.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1009308097810",
    linkUsfans: "https://usfans.com/product/2/iKuCLEfRwy-i93yIzC_04XW3Uam48zvylm1mrGkwuRduyiA9BpyLud8?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DIA SHORTS",
    category: "Girls",
    price: "$31.40",
    image: "https://media.usfans.com/2026/08/14/151600/102c1233-599d-4bdd-8252-59d8ef504016.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D937520717679",
    linkUsfans: "https://usfans.com/product/2/_04F1iAVsvRTYysQ9oLtokPKLBGe3lRK9NEEw3vtAUhuUXXiNvZAow?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DETW SLEEVE",
    category: "Girls",
    price: "$28.08",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202607/21/25e33473129282685cef0978343b2376.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1033359955754",
    linkUsfans: "https://usfans.com/product/2/odgoJSApHexIEATn0shuebFCpTC5vJTyhQLXHLmdV6ewTBqSEenJYio?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JADED LONDON TOP",
    category: "Girls",
    price: "$16.28",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202605/18/c13a2aacd96909689d64bce8f8f6bd26.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D781662370509",
    linkUsfans: "https://usfans.com/product/2/1dIQ8Se_njPSLoTRfCwvTgJs7h--px0E5atv0KI7h-aWoSPu6Aimcw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NY YANKES POLO",
    category: "Girls",
    price: "$19.27",
    image: "https://media.usfans.com/2026/06/10/094500/03ec25c0-c858-4fff-975e-d8dafd355c91.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D893344989040",
    linkUsfans: "https://usfans.com/product/2/W6ggN9czTJ5gfmeuwZAoCykTeH2TIQoi1-wXQf2_i6b1Nii8HTOUCw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "OMIGHTY SET",
    category: "Girls",
    price: "$22",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202606/03/3835c058a94ac0f46b171ace97224f5c.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D905774474753",
    linkUsfans: "https://usfans.com/product/2/kHReMhSi3Pi6TvTNY-afxrhTH9wRjlj4DuLMLm97Vvq5XnnZLQGAjA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JADED LDN DENIM SKIRT",
    category: "Girls",
    price: "$23.09",
    image: "https://media.usfans.com/2026/08/05/143435/682fa84c-9432-44d9-ac03-31c42e58926e.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D796882846542",
    linkUsfans: "https://usfans.com/product/2/q6FlOVyDGxAdeKHHa1sWF6CTbhWJBoQ-NrpjPSoRv45QdVx-_UoWfQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CHAI X KATE MOSS TOP",
    category: "Girls",
    price: "$28.08",
    image: "https://media.usfans.com/2026/06/19/161657/0f388723-d41b-4674-b34e-8c540fac9fa2.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1041686147620",
    linkUsfans: "https://usfans.com/product/2/MPriMVhVTaOM2uwYXPLJWw8sJBZxT6-m4mWRN1_dRM7Irofx-_87uKE?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CSONLINE TANK TOP",
    category: "Girls",
    price: "$26.41",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202606/07/2642e51fd64a05acc523eaf45117607f.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D909547603588",
    linkUsfans: "https://usfans.com/product/2/M4V_LEdadk6G9DgjGn1xH4_gUU7W554aY5McHZOPaGTnPQmXIY60RA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "AF1 AMBUSH (LJR)",
    category: "Shoes",
    price: "$41.53",
    image: "https://cdn.doppel.fit/dieZjcCH9tVhnyAiOAal14pdSgZmcwMXX0ZqK4UmDww/rs:fill:1920/q:85/f:webp/V0VJRElBTi81Nzk0ODk3MzAwL2FjYnV5Xzg4NDYxY2ZlMDM5M2Mvd2F0ZXJtYXJrZWQvcGRhXzE3NzMxMjM4NDk4NTg0RDg1RDg4Qi01MjA2LTQxRjAtODc1My02MTYyMDI2ODBFMUYud2VicA",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F5794897300",
    linkUsfans: "https://usfans.com/product/3/5794897300?ref=TX9V9N",
    tag: "LJR / BEST",
    rating: 5
  },
  {
    name: "SUVENE HOODIE",
    category: "Hoodies",
    price: "$23.09",
    image: "https://si.geilicdn.com/pcitem2088921286-509e0000019fa89d69f80a2396f4-unadjust_988_984.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7814238073",
    linkUsfans: "https://usfans.com/product/3/7814238073?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "SUVENE ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$24.92",
    image: "https://si.geilicdn.com/pcitem2088921286-4af70000019faecd00420a2394a4-unadjust_940_908.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7815126155",
    linkUsfans: "https://usfans.com/product/3/7815126155?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "SUVENE SWEATPANTS",
    category: "Pants",
    price: "$22.43",
    image: "https://si.geilicdn.com/pcitem2088921286-093a0000019fa8a4ab840a2394a4-unadjust_918_866.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7817206562",
    linkUsfans: "https://usfans.com/product/3/7817206562?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "SUVENE SWEATPANTS #2",
    category: "Pants",
    price: "$25.75",
    image: "https://si.geilicdn.com/pcitem2088921286-6a1f0000019fa8ae9a410a20e2c5-unadjust_968_998.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7817212456",
    linkUsfans: "https://usfans.com/product/3/7817212456?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "JORDAN 6",
    category: "Shoes",
    price: "$79.90-83",
    image: "https://si.geilicdn.com/open1733523732-1234478995-0f46000001937482a9720a239383_1125_720.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7563993189",
    linkUsfans: "https://usfans.com/product/3/7563993189?ref=TX9V9N",
    tag: "LJR = BEST",
    rating: 5
  },
  {
    name: "NIKE VOMERO 18",
    category: "Shoes",
    price: "$26.58",
    image: "https://media.usfans.com/2026/09/01/174918/41505eeb-31e8-43ab-8115-416f6728300d.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7611429427",
    linkUsfans: "https://usfans.com/product/3/7611429427?ref=TX9V9N",
    tag: "GOD / YOLO",
    rating: 5
  },
  {
    name: "ERD CAP",
    category: "Belts",
    subcategory: "hats",
    price: "$14.62",
    image: "https://si.geilicdn.com/wdseller1399882362-50d8000001990e37838c0a210139_1320_830.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7540211681",
    linkUsfans: "https://usfans.com/product/3/7540211681?ref=TX9V9N",
    tag: "暗号made",
    rating: 5
  },
  {
    name: "VIVIENNE WESTWOOD GLOVES",
    category: "Belts",
    price: "$6.48",
    image: "https://si.geilicdn.com/open1847561709-1234478995-1c03000001963a3841220a23b491_1629_923.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7449122986",
    linkUsfans: "https://usfans.com/product/3/7449122986?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "LV WALLETS",
    category: "Belts",
    price: "$3.83",
    image: "https://si.geilicdn.com/wdseller169153426-4802000001872c2910950a2313df_2560_1920.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D6178665612",
    linkUsfans: "https://usfans.com/product/3/6178665612?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "SAUER CIGARETTE WALLET",
    category: "Belts",
    price: "$4.31",
    image: "https://img.alicdn.com/bao/uploaded/i2/2218868826111/O1CN011UNwXu1v0tNJWo0mX_!!2218868826111.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D861934982129",
    linkUsfans: "https://usfans.com/product/2/iw-j7w1vgymd2z3Y1ZYztQTQb4eZaxKXGmWoXkDZitEs-A9PJLgFiw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM SCARFS",
    category: "Belts",
    price: "$1.66",
    image: "https://img.alicdn.com/bao/uploaded/i2/2253296857/O1CN01OpTfX320WYw9Kmmiq_!!2253296857.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D716263709864",
    linkUsfans: "https://usfans.com/product/2/9-P9OLpkL6zFtizke2yx-Xn-vLEzfLRE2-Fw7E9scHwlUxDVakjJaA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME X YOHJI YAMAMOTO BEANIE",
    category: "Belts",
    subcategory: "beanie",
    price: "$6.32",
    image: "https://media.usfans.com/2026/08/24/171816/966bc6d5-7565-47f6-96ef-bbd3a9d19873.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F977726022651.html",
    linkUsfans: "https://usfans.com/product/1/977726022651?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME X YOHJI YAMAMOTO BEANIE",
    category: "Belts",
    price: "$6.32",
    image: "https://media.usfans.com/2026/08/24/171816/966bc6d5-7565-47f6-96ef-bbd3a9d19873.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F977726022651.html",
    linkUsfans: "https://usfans.com/product/1/977726022651?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VIVIENNE WESTWOOD BEANIE",
    category: "Belts",
    subcategory: "beanie",
    price: "$6.62",
    image: "https://img.alicdn.com/bao/uploaded/i2/1890925104/O1CN01Ih5FBO1nZgLYkjikX_!!1890925104.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D663719295210",
    linkUsfans: "https://usfans.com/product/2/kk605TZIzWMvR7JZ4oK2H2KytCMm-mU6HajAfx5uQXQZZqzVJnfvcQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ERD PHONE CASE",
    category: "Belts",
    price: "$9.80",
    image: "https://img.alicdn.com/bao/uploaded/i1/3423162424/O1CN01Wggm231TmF8aZ3GjJ_!!3423162424.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D952624358286",
    linkUsfans: "https://usfans.com/product/2/2QhHIoYkodT0s7O-UNSzUrZcUVvTurxcm7LAqFpsdChXcIs2-GKSXQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CHROME HEARTS BEANIES",
    category: "Belts",
    subcategory: "beanie",
    price: "$5.49",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01GaKTuv29eeMGHpsWw_!!2217633678093-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F841329427106.html",
    linkUsfans: "https://usfans.com/product/1/841329427106?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SLP BELT",
    category: "Belts",
    price: "$6-17",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214183518581/O1CN01tWE1tq2DG9kPrHGzc_!!2214183518581.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D988001679714",
    linkUsfans: "https://usfans.com/product/2/Kyi-xlqGvpVHmJhZMy2-8cbYNuNKrpaPNykH-ySIboMLqYEJOXUCfA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SLP SUNGLASSES",
    category: "Belts",
    subcategory: "glasses",
    price: "$11.47",
    image: "https://img.alicdn.com/bao/uploaded/i3/2065238185/O1CN01GA2YLp2AKmleTtQPo_!!2065238185.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D810804635097",
    linkUsfans: "https://usfans.com/product/2/WzfJVrZF4YSDxXLuke8Ae5MRLc3krO-ANf8TWVMEcWioMb5ZyQEuTQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VIVIENNE WESTWOOD SCARF",
    category: "Belts",
    price: "$11.30",
    image: "https://si.geilicdn.com/pcitem1914294265-041a00000193f28e97380a2301b4_1080_1080.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7329545496",
    linkUsfans: "https://usfans.com/product/3/7329545496?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RICK OWENS PHONE CASE",
    category: "Belts",
    price: "$7.15",
    image: "https://img.alicdn.com/bao/uploaded/i4/62314016/O1CN01pjhmek1fXNbtc3Pls_!!62314016.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D852597407566",
    linkUsfans: "https://usfans.com/product/2/Iio3fqNHb4C0283CwF7Ke11ZeksPmDFKV6IAk76lcIlusU5IcmBCAw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA PHONE CASE",
    category: "Belts",
    price: "$2.63",
    image: "https://img.alicdn.com/bao/uploaded/i1/467767632/O1CN01iUDV3a26FVjHHieCH_!!467767632.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D794171203019",
    linkUsfans: "https://usfans.com/product/2/-RwvgdK0JSyrZmwlmlZ_dRKTEuwOOeRgbv1ew7dvRaIKZ9SMYC_j1A?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NOCTA JACKET",
    category: "Jackets",
    subcategory: "puffer",
    price: "$63.12",
    image: "./items/nocta.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D4417493409",
    linkUsfans: "https://usfans.com/product/3/4417493409?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "AF1 OFF WHITE",
    category: "Shoes",
    price: "$61.50",
    image: "https://si.geilicdn.com/open1850717273-1234478995-0d7600000190a94438a10a22d234_1170_808.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7611437475",
    linkUsfans: "https://usfans.com/product/3/7611437475?ref=TX9V9N",
    tag: "OWF / BEST",
    rating: 5
  },
  {
    name: "VANS OLD SCHOOL SOUVENIR",
    category: "Shoes",
    price: "$16.62",
    image: "https://si.geilicdn.com/pcitem902062392635-26ca0000019f4670e8630a231177_3024_3024.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7613472323",
    linkUsfans: "https://usfans.com/product/3/7613472323?ref=TX9V9N",
    tag: "HB / DOG",
    rating: 5
  },
  {
    name: "RAF SIMONS PHARASUX",
    category: "Shoes",
    price: "$39.89",
    image: "https://si.geilicdn.com/pcitem902012418622-76130000019c34d1ff370a23913e_1440_1440.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7623083553",
    linkUsfans: "https://usfans.com/product/3/7623083553?ref=TX9V9N",
    tag: "WM / YOLO",
    rating: 5
  },
  {
    name: "PRADA JACKET",
    category: "Jackets",
    subcategory: "puffer",
    price: "$96.23",
    image: "./items/pradajacket.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7550368327",
    linkUsfans: "https://usfans.com/product/3/7550368327?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "shibuya girl tee",
    category: "Tshirts",
    price: "$9.81",
    image: "https://img.alicdn.com/bao/uploaded/i3/2210780923152/O1CN01qNKiOr1Z9fRafpeNv_!!2210780923152.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D903338954164",
    linkUsfans: "https://usfans.com/product/2/zMdKl0t06NZOpLMbGL4ZojSWTuzcZyBCN9fkBVjkHOWWPb7aZKa5TQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "XAVIERSOBASED HOODIE",
    category: "Hoodies",
    price: "$28.07",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN018BX8L82IpUOfJNC7P_!!2212643669335.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1019987655598",
    linkUsfans: "https://usfans.com/product/2/5ID421eXHVzmRQaLQxWruyD_8NXXXstrK_0vNVCDqd57_5obnr9Fodw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MONCLER TBELIARD",
    category: "Jackets",
    subcategory: "puffer",
    price: "$119.67",
    image: "./items/tbeliard.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7281201276",
    linkUsfans: "https://usfans.com/product/3/7281201276?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "Corvidae Shiny Black V2 Puffer Jacket",
    category: "Jackets",
    price: "$97.73",
    image: "./items/img-1797371932089.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D856300197629",
    linkUsfans: "https://usfans.com/product/2/3jkti8cX_Kvhd9nKLqrwga99HO0Uh8Z8LshV02zt4lCCmyd_rOYY3w?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 5
  },
  {
    name: "Corvidae Puffer jacket",
    category: "Jackets",
    subcategory: "puffer",
    price: "$47.87",
    image: "./items/corvidaejckt.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D800711464338",
    linkUsfans: "https://usfans.com/product/2/G8CvERx1mkVjjb97WYwqyb6mxIWGy2DCoRTntykLHFZXIc8UvOh0Cw?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 5
  },
  {
    name: "SYNAWORLD DOWN JACKET BLACK",
    category: "Jackets",
    subcategory: "puffer",
    price: "$81.44",
    image: "https://img.alicdn.com/bao/uploaded/i3/727551888/O1CN012YbbNv1Poko3jw96y_!!727551888.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D862036961394",
    linkUsfans: "https://usfans.com/product/2/4EXkqlNoG2amuukVTIipmGBkGgQx4bE97ma_rTmz4jCbiigAowLhmA?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 5
  },
  {
    name: "PEACEINWAR PINK TEE",
    category: "Tshirts",
    price: "$14.13",
    image: "https://si.geilicdn.com/wdseller1995625455-58d40000019f1d0b438b0a23c286_1320_1760.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7798589021",
    linkUsfans: "https://usfans.com/product/3/7798589021?ref=TX9V9N",
    tag: "ALIENSTUDIO / BEST",
    rating: 5
  },
  {
    name: "WLNEXT PUFFER JACKET",
    category: "Jackets",
    subcategory: "puffer",
    price: "$43.88",
    image: "./items/wlnext.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D984176563412",
    linkUsfans: "https://usfans.com/product/2/-IPYFgMP6knBbkfeXxqF_Vs9QRYUYII4qZoJxMKv6rJroRHsYtM8Fg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "DIOR SS06 HOODIE",
    category: "Hoodies",
    price: "$42.88",
    image: "https://si.geilicdn.com/wdseller1527017215-5ec9000001a0857d5eb50a2304a0_1180_1572.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7713781628",
    linkUsfans: "https://usfans.com/product/3/7713781628?ref=TX9V9N",
    tag: "15made",
    rating: 5
  },
  {
    name: "UNDERCOVER BLUE YARN JEANS",
    category: "Pants",
    price: "$71.14",
    image: "https://img.alicdn.com/imgextra/i4/275950640/O1CN018JWdRK1GbAYQIsU6Y_!!275950640.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D968509323403",
    linkUsfans: "https://usfans.com/product/2/Ih9W5MWJQCDiIBfPMMuZO3TH9kQZIiL7L4-Uv9HCY13a1nHKGGsdWg?ref=TX9V9N",
    tag: "SHTYJ",
    rating: 5
  },
  {
    name: "DIOR CUMMERBUND JEANS",
    category: "Pants",
    price: "$66.32",
    image: "./items/diorcummerbundjeans.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1062707614818",
    linkUsfans: "https://usfans.com/product/2/U18mzwlCZh7u49g32Ncti6lm-sov_r9j1TAsRKtcP949yjJSdbhWJjk?ref=TX9V9N",
    tag: "DINI",
    rating: 5
  },
  {
    name: "MONCLER BATMAN JACKET",
    category: "Jackets",
    subcategory: "puffer",
    price: "$112.85",
    image: "./items/batmanjacket.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D970007644708",
    linkUsfans: "https://usfans.com/product/2/qCGvlyrRfKMGC9rDlcLPgMnU6A0VK5MYhHeDTcdlQSAcNUzArjNh7Q?ref=TX9V9N",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "PEACEINWAR PROTEST HOODIE",
    category: "Hoodies",
    price: "$38.06",
    image: "https://img.alicdn.com/bao/uploaded/i3/2687803572/O1CN01LqP5TvzIhLJ8gXh0_!!2687803572.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1077472897320",
    linkUsfans: "https://usfans.com/product/2/JEATgQWjBprPeuZwz1rbNOBpZ4vAwO8imCjV_jsqfn7cBLJDErL-U_U?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "MERTRA BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$25.77",
    image: "https://si.geilicdn.com/wdseller2073272636-1ad00000019f7988972f0a2315ef_1320_1320.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7811861034",
    linkUsfans: "https://usfans.com/product/3/7811861034?ref=TX9V9N",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "DERSCHUTZE TIGER ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$41.22",
    image: "https://si.geilicdn.com/wdseller2073272636-02150000019ee1b7ab800a21146b_1320_1320.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7788554077",
    linkUsfans: "https://usfans.com/product/3/7788554077?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "UPINFLAMES FUR HOODIE",
    category: "Hoodies",
    price: "$39.89",
    image: "https://si.geilicdn.com/wdseller2073272636-32410000019ee14a175a0a8133cc_1320_1320.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7788530467",
    linkUsfans: "https://usfans.com/product/3/7788530467?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "THOM BROWNE ZIPPER",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$46.37",
    image: "https://si.geilicdn.com/wdseller1258568610-0fda0000019c08f65f2e0a23010f_1320_990.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7676977478",
    linkUsfans: "https://usfans.com/product/3/7676977478?ref=TX9V9N",
    tag: "SATANMADE",
    rating: 5
  },
  {
    name: "REPRESENT HOODIE",
    category: "Hoodies",
    price: "$15.79",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN014YkKaJ1wKs7DUTLKp_!!2214989406290-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F693177011096.html",
    linkUsfans: "https://usfans.com/product/1/693177011096?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "NIKE JACKET",
    category: "Jackets",
    subcategory: "puffer",
    price: "$37.47",
    image: "./items/nkjacket.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7304991679",
    linkUsfans: "https://usfans.com/product/3/7304991679?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME X TRUE RELIGION HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$64.46",
    image: "https://img.alicdn.com/bao/uploaded/i4/2217868191481/O1CN01fCdLfy1MoLWsTk7Yt_!!2217868191481.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D794377449438",
    linkUsfans: "https://usfans.com/product/2/_YsqgWJTWc8uHTpSeArujKt1ZdRak2CTMv4WVMS-lIq4aBv5S1SC4A?ref=TX9V9N",
    tag: "ANGELKING",
    rating: 5
  },
  {
    name: "SCUFFERS EFORTLESS HOODIE",
    category: "Hoodies",
    price: "$44.88",
    image: "./items/scufferse.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1047650488238",
    linkUsfans: "https://usfans.com/product/2/mDO_NYiqqI1Wvqgk1GjnMzp39rkEt13wI-u0MjoBHTr4OEZoFOtV7cQ?ref=TX9V9N",
    tag: "TIGERREP",
    rating: 5
  },
  {
    name: "SCUFFERS SNAKE HOODED",
    category: "Hoodies",
    price: "$46.54",
    image: "https://media.usfans.com/2026/09/09/172152/fa0ccc9e-38fa-4131-ae3c-45e0e669e205.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1061338873312",
    linkUsfans: "https://usfans.com/product/2/6Hlc9AAnmXbMhKvBHnejU3-Te2iOvwwappab9IchFXZWk6Ds6AQSAqQ?ref=TX9V9N",
    tag: "TIGERREP",
    rating: 5
  },
  {
    name: "Balenciaga cola wave t-shirt",
    category: "Tshirts",
    price: "$32.91",
    image: "./items/bcw.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7645197475",
    linkUsfans: "https://usfans.com/product/3/7645197475?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "LV MARQUE SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$42.88",
    image: "./items/lvmarque.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7654457475",
    linkUsfans: "https://usfans.com/product/3/7654457475?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "BALENCIAGA BAT HOODIE",
    category: "Hoodies",
    price: "$47.87",
    image: "./items/img-1797175743808.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7638056715",
    linkUsfans: "https://usfans.com/product/3/7638056715?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "BURBERRY LINE WAR",
    category: "Hoodies",
    price: "$56.18",
    image: "./items/blw.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7655548311",
    linkUsfans: "https://usfans.com/product/3/7655548311?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "PRADA SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$49.53",
    image: "https://si.geilicdn.com/pcitem2020241165-14cf0000019b4218a6fc0a2315ef-unadjust_640_637.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7641078552",
    linkUsfans: "https://usfans.com/product/3/7641078552?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "BALENCIAGA X UNDER ARMOUR HOODIE",
    category: "Hoodies",
    price: "$64.49",
    image: "./items/img-1797175561542.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7637963257",
    linkUsfans: "https://usfans.com/product/3/7637963257?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "BALENCIAGA PARIS WASHED HOODIE",
    category: "Hoodies",
    price: "$56.18",
    image: "./items/img-1797602459610.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7640943546",
    linkUsfans: "https://usfans.com/product/3/7640943546?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "DIOR CD HOODIE",
    category: "Hoodies",
    price: "$51.19",
    image: "./items/diorcd.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7637963237",
    linkUsfans: "https://usfans.com/product/3/7637963237?ref=TX9V9N",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "Beauty:Beast Killer Icon Japan Devilman Sirene",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$61.33",
    image: "https://si.geilicdn.com/wdseller1623957871-76940000019efa5d8e620a2102b1_1320_1508.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7797726472",
    linkUsfans: "https://usfans.com/product/3/7797726472?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "HG WHITE SKULL TEE",
    category: "Tshirts",
    price: "$23.11",
    image: "https://img.alicdn.com/bao/uploaded/i3/2126072107/O1CN01c9HZZo1RR3dw9kq0r_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1041692340552",
    linkUsfans: "https://usfans.com/product/2/01VAvsoJQuJH6gmPDznEVx_e1UP5_A1V6aKnX491Zr8HrYWlv7Nrsu8?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "RICK OWENS VOMIT SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$51.36",
    image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01GaGoNQmmnDL2gAYw~crop,10,0,1300,1734~_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1073759341983",
    linkUsfans: "https://usfans.com/product/2/_fmlIhXdHgx-zKSz0PgNOCIMgfQ1amMfeExbbxME6f-_2FUmo2WSJMg?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Dior AW06 Duffel Bag",
    category: "Belts",
    subcategory: "bags",
    price: "$122.83",
    image: "https://img.alicdn.com/bao/uploaded/i4/3926619803/O1CN01X5QUwz2MHpmqESbUG_!!3926619803.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055775692868",
    linkUsfans: "https://usfans.com/product/2/850hESULJlHgrG2MkRePgsBaxvV6xWk6xZHQf-ug3VHiVovltOCN65U?ref=TX9V9N",
    tag: "ORIENTALDRAGON",
    rating: 5
  },
  {
    name: "DERSCHUTZE BAG",
    category: "Belts",
    subcategory: "bags",
    price: "$132.80",
    image: "https://si.geilicdn.com/wdseller1940384309-0fb90000019c9ed0bf790a2102c5_1320_1320.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7689859389",
    linkUsfans: "https://usfans.com/product/3/7689859389?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "Goyard Coursier Messenger Bag",
    category: "Belts",
    subcategory: "bags",
    price: "$194.44",
    image: "https://si.geilicdn.com/pcitem1717663958-034600000196d4555aa20a23037f_1080_1080.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7468019875",
    linkUsfans: "https://usfans.com/product/3/7468019875?ref=TX9V9N",
    tag: "SCARLET / BEST",
    rating: 5
  },
  {
    name: "Balenciaga Le City Bag",
    category: "Belts",
    subcategory: "bags",
    price: "$282.38",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202609/08/5d3f8d8886887a061ec99128adf38fea.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D995736417876",
    linkUsfans: "https://usfans.com/product/2/SFFkTbKtXKmf2_r5U8GNLrkYheC3yPR7HnFVspgRyesPFbdpqVW8Pw?ref=TX9V9N",
    tag: "MVT / BEST",
    rating: 5
  },
  {
    name: "Goyard Belvedere Messenger Bag",
    category: "Belts",
    subcategory: "bags",
    price: "$172.02",
    image: "https://si.geilicdn.com/pcitem1717663958-45420000018f104827720a2102c5_1080_1080.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D6215999200",
    linkUsfans: "https://usfans.com/product/3/6215999200?ref=TX9V9N",
    tag: "SCARLET / BEST",
    rating: 5
  },
  {
    name: "Burberry Bag",
    category: "Belts",
    subcategory: "bags",
    price: "$24.60",
    image: "https://media.usfans.com/2026/07/11/162016/a9db3185-f042-4cb2-862e-fb9e758dc6b6.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D836343886503",
    linkUsfans: "https://usfans.com/product/2/McuY9kotEaH36CtDJUbBcHzAaBiGnrKPf2O2PU9swiItXceRzUfqYQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BAPE BAG",
    category: "Belts",
    subcategory: "bags",
    price: "$5.64",
    image: "https://img.alicdn.com/bao/uploaded/i2/2201547488158/O1CN01BNzgId2A8Q6VQRSHD_!!2201547488158.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D845320191221",
    linkUsfans: "https://usfans.com/product/2/XvoIwOj8b9tgK2dvTM7Ylx7xIdKEC5aoFf3oT5yJ5Kev3Dr_HNVK0w?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "Night Lab Leather Bag",
    category: "Belts",
    subcategory: "bags",
    price: "$77.95",
    image: "https://img.alicdn.com/bao/uploaded/i1/2310918540/O1CN01DcZZj02CxNSHsirGT_!!2310918540.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D846885393006",
    linkUsfans: "https://usfans.com/product/2/IfvqzZ1-SMbhrmmsmOA092UQFw6wb4DGCiFZIJoJRzqR0leZ6rlsXA?ref=TX9V9N",
    tag: "NIGHTLAB",
    rating: 5
  },
  {
    name: "Alexander 2011 Wang Bag",
    category: "Belts",
    subcategory: "bags",
    price: "$265.76",
    image: "https://media.usfans.com/2026/06/02/195845/fc080ef1-0d4c-4a02-817f-2d5b42608b8f.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D984674478939",
    linkUsfans: "https://usfans.com/product/2/uhx4KaI6mprd_cmThlnHFCQ0UolIfycTCjFAFAZG3CIca4sHmg6zIw?ref=TX9V9N",
    tag: "EASYMADE",
    rating: 5
  },
  {
    name: "SLP BACKPACKS",
    category: "Belts",
    subcategory: "backpacks",
    price: "$124.65",
    image: "https://img.alicdn.com/bao/uploaded/i3/2948520607/O1CN012QQyNM1GM3QnNCf0V_!!2948520607.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D862089813202",
    linkUsfans: "https://usfans.com/product/2/SXd5A-YVyehuTy5-gkWQKE5UIICxVYpK7T49XiRG9hAmmjoNG6Bqcw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MASTERMIND BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$11.47",
    image: "https://img.alicdn.com/bao/uploaded/i4/1577726729/O1CN01SmIGIL1zZvx3IKkED_!!1577726729.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D709609130819",
    linkUsfans: "https://usfans.com/product/2/Lj6dimwnLlOwrEOyfTxPzdGE1-vJtsZ_GxmiNZcytSIOH-O73pV8gQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BALENCIAGA X ADIDAS BACKPACK",
    category: "Belts",
    subcategory: "backpacks",
    price: "$22.61",
    image: "./items/blcgbekpak.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D828260751059",
    linkUsfans: "https://usfans.com/product/2/N4UVtMxrW-cIuIoyxMAeAZNXpN4sdD0Rw7sPAJTETAo4rVHNvY1-rA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MCM BACKPACK",
    category: "Belts",
    price: "$25.77",
    image: "./items/img-1797372170672.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F895935826282.html",
    linkUsfans: "https://usfans.com/product/1/895935826282?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "FYRWRLD BELT",
    category: "Belts",
    price: "$29.92",
    image: "https://img.alicdn.com/bao/uploaded/i2/3324545123/O1CN01cWwbvn1niOBnu1QjS_!!3324545123.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1047144066043",
    linkUsfans: "https://usfans.com/product/2/1JF9fgiC7tOcl07Zah28fRnQr9jXM5K7ytTe4dAGROK0k36hMBny6sk?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "Gojoyjinni Jeans",
    category: "Pants",
    price: "$89.42",
    image: "https://img.alicdn.com/bao/uploaded/i3/3511652204/O1CN01hEHqsl1S9U4SgmamD_!!3511652204.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1017792414798",
    linkUsfans: "https://usfans.com/product/2/AHvwkNbe3XAO2YwhuDkQya2V31nUTs2iAelbXJSHTd9hsdDaabYB_o8?ref=TX9V9N",
    tag: "GOJOYJINNI",
    rating: 5
  },
  {
    name: "CINDERVEIN WAXED JEANS",
    category: "Pants",
    price: "$77.79",
    image: "./items/cinderveinjeans.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1020277927075",
    linkUsfans: "https://usfans.com/product/2/WhWwFfZako-zv07QEeyACCdbL8P9QkMp9QQGLxZVvwTIexi0BR8o80o?ref=TX9V9N",
    tag: "CINDERVEIN",
    rating: 5
  },
  {
    name: "PEACEINWAR T-SHIRTS",
    category: "Tshirts",
    price: "$9.51",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202609/11/3acca4edd493349cb7e2b682821a4304.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1044442158590.html",
    linkUsfans: "https://usfans.com/product/1/1044442158590?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "PATCHWORK HOODIE",
    category: "Hoodies",
    price: "$36.24",
    image: "https://img.alicdn.com/bao/uploaded/i4/346392213/O1CN01C8XFyx9czmC43lmS_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1073958340785",
    linkUsfans: "https://usfans.com/product/2/zhJxoIF8LRkJfZl501KRynwF5uNkWKwFr0zFG3--s-XmxXTIE9tPuYQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RHSU HORNETS",
    category: "Hoodies",
    price: "$36.40",
    image: "https://si.geilicdn.com/wdseller2018810290-2dd90000019f268f9d100a230417_1320_1760.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7799843995",
    linkUsfans: "https://usfans.com/product/3/7799843995?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ERD WELL OF LONELINESS HOODIE",
    category: "Hoodies",
    price: "$47.54",
    image: "https://si.geilicdn.com/wdseller1399882362-1e520000019bf01e21b60a2303ee_1440_1918.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7674713072",
    linkUsfans: "https://usfans.com/product/3/7674713072?ref=TX9V9N",
    tag: "暗号made",
    rating: 5
  },
  {
    name: "EMOTIONS NEVER DIE HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$21.11",
    image: "https://img.alicdn.com/bao/uploaded/i2/2075710764/O1CN016J6gU61HVxgn0sKjr_!!2075710764.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D981752419955",
    linkUsfans: "https://usfans.com/product/2/w3Kc9N0PgIUlu1cTkwK51WNIy5V3lVbRXxGdDxGDtfO3MlFXF7qgxA?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "FYREWRLD JEANS",
    category: "Pants",
    price: "$55.65",
    image: "https://img.alicdn.com/bao/uploaded/i4/3324545123/O1CN01hjqEJ51niO9xeX8O0_!!3324545123.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1008420373040",
    linkUsfans: "https://usfans.com/product/2/yZBr3e35NEEBRPjrZSxxV0LmROz4gPZLYZ8npYRynT8QziPcRsd4eYQ?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "Fyredwrld Red-Ear Scimitar Jeans",
    category: "Pants",
    price: "$55.68",
    image: "https://img.alicdn.com/bao/uploaded/i3/3324545123/O1CN01rLv1h2x1CrH2b8G8_!!3324545123.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1009171040654",
    linkUsfans: "https://usfans.com/product/2/3a8HZL1ACxkzuQ_eXqAPmLWpYign1vCazMes1ysfc1JGu7ume82_KGw?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "FYREWRLD MATCHA JEANS",
    category: "Pants",
    price: "$34.91",
    image: "https://img.alicdn.com/bao/uploaded/i1/3324545123/O1CN01VSP5291niOBqzlNPB_!!3324545123.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1057126369830",
    linkUsfans: "https://usfans.com/product/2/WTJgIEVlyGCyAE-1C7L-mjlJjZRw6xhll3HIH1q7JtSBdJgCYG93CAI?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "FYRWRLD WORK PANTS",
    category: "Pants",
    price: "$33.24",
    image: "https://img.alicdn.com/bao/uploaded/i1/3324545123/O1CN01YuIBEd1niOB68Nl1y_!!3324545123.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1044841444329",
    linkUsfans: "https://usfans.com/product/2/eOev-BidC_r_XQOF39s3IBhBo9Cpt7XzYWHPS4ln8WbZZqKblhjAH6E?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "FYREWRLD BLACK PLAID JEANS",
    category: "Pants",
    price: "$56.51",
    image: "https://img.alicdn.com/bao/uploaded/i2/3324545123/O1CN012x3ZUrSi1vI2b8G8_!!3324545123.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055360375087",
    linkUsfans: "https://usfans.com/product/2/8sklPp8wbZw-o6RzHlzBe9_BDbYFEkB-CkAK7GOHWS8RpMipOKZW3qo?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "OUR LEGACY JEANS",
    category: "Pants",
    price: "$54.52",
    image: "https://img.alicdn.com/bao/uploaded/i2/2220317100262/O1CN01KErH2w1Do2uSKcBK0_!!2220317100262.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1050359868586",
    linkUsfans: "https://usfans.com/product/2/rVi_Xz0YTJ_c-xwyzG6lTWlzrdETSc9AZmo7mlzPONovtMkQgfLD_IM?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NIGHT LAB JEANS",
    category: "Pants",
    price: "$49.70",
    image: "https://img.alicdn.com/bao/uploaded/i2/2310918540/O1CN016PZmLX2CxNXfnsaxo_!!2310918540.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1051972932555",
    linkUsfans: "https://usfans.com/product/2/NdPIZR_GhisZiYvgKoqqk-SgYMYdJpZcxhe9wAkkcLZ6zqYn9AQxN0Y?ref=TX9V9N",
    tag: "NIGHTLAB",
    rating: 5
  },
  {
    name: "VERSCARTES ARMOR JEANS",
    category: "Pants",
    price: "$38.06",
    image: "./items/versarmor.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7653085807",
    linkUsfans: "https://usfans.com/product/3/7653085807?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "DERSCHUTZE STATUE JEANS",
    category: "Pants",
    price: "$34.91",
    image: "https://si.geilicdn.com/wdseller1940384309-07020000019f8aedd8ff0a20e2c5_1320_1320.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7528940993",
    linkUsfans: "https://usfans.com/product/3/7528940993?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "FLARED SPLATTER JEANS",
    category: "Pants",
    price: "$24.93",
    image: "https://img.alicdn.com/bao/uploaded/i2/2131899552/O1CN011iBUII2KQsITwHyoe_!!2131899552.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D956353039009",
    linkUsfans: "https://usfans.com/product/2/oXAjd3M8EOyZ3cfXbUzux64y2suc9z0gJgFtBppfCLeThQ0xSqY-Hg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "FIREMADE JEANS",
    category: "Pants",
    price: "$43.22",
    image: "https://img.alicdn.com/bao/uploaded/i4/3324545123/O1CN01ZYY0Er1niOANU9MEV_!!3324545123.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1019455317195",
    linkUsfans: "https://usfans.com/product/2/cktGlJn0Yd80z2c_mHxEjP9hb0EiH02OI_tQ5gIQeDKKdX2dgJvuhEw?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "RICK OWNES BOLAN JEANS",
    category: "Pants",
    price: "$35.74",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01T4mmma21EzLqktIXd_!!2213343996954-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1001108954386.html",
    linkUsfans: "https://usfans.com/product/1/1001108954386?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "MIJKO FLARED",
    category: "Pants",
    price: "$21.28",
    image: "./items/mijkoflared.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D838557969354",
    linkUsfans: "https://usfans.com/product/2/Hnd4UJomwoug8hTr-ZyScJC-Dje8wk5K72fg4G5m2srkdmWEOcJVdQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HYDROGEN JEANS",
    category: "Pants",
    price: "$25.77",
    image: "https://img.alicdn.com/bao/uploaded/i2/99635133/O1CN01kNqQzf1nmy8LbcCwa_!!99635133.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1030539535672",
    linkUsfans: "https://usfans.com/product/2/CAt5MYYvzdFzbR-h5DxLMdoIL2MwWFwJikDWBBNdWM-nbwqhUHlBNm4?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RICK OWNES GETH PANTS",
    category: "Pants",
    price: "$48.04",
    image: "./items/rickgeth.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D997819314155",
    linkUsfans: "https://usfans.com/product/2/f_5izDpUeijvtcvKx0SoLm1T7IM7KskIGD48zgaTKGNueRfNJVY2BA?ref=TX9V9N",
    tag: "PYCLAB",
    rating: 5
  },
  {
    name: "nofaith flared bootcut jeans",
    category: "Pants",
    price: "$56.31",
    image: "./items/nfsflaredbtc.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1067837110535",
    linkUsfans: "https://usfans.com/product/2/V7KYQ0Ksq0T-zqVRSalSQvt9if_-uiUbdc6GY-17GnIZL3NLQfMUxew?ref=TX9V9N",
    tag: "BADMOODCLUB",
    rating: 5
  },
  {
    name: "greer studio blue hoodie",
    category: "Hoodies",
    price: "$36.38",
    image: "https://si.geilicdn.com/wdseller1995625455-7648000001a05d770e7c0a2301af_4275_4278.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7843531621",
    linkUsfans: "https://usfans.com/product/3/7843531621?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "GREER STUDIO HOODIE",
    category: "Hoodies",
    price: "$36.38",
    image: "https://si.geilicdn.com/wdseller1995625455-76c9000001a05d71ab1e0a22d58f_4002_4002.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7843505697",
    linkUsfans: "https://usfans.com/product/3/7843505697?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "130 windrunner jacket",
    category: "Jackets",
    subcategory: "windbreaker",
    price: "$38.04",
    image: "https://si.geilicdn.com/wdseller1995625455-3f52000001a05d6bf5680a23b4f4_4284_4287.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fshop1624042771.v.weidian.com%2Fitem.html%3FitemID%3D7843440933%26wfr%3Dc",
    linkUsfans: "https://usfans.com/product/3/7843440933?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "IDLE TIME MATRIOSHKA HOODIE",
    category: "Hoodies",
    price: "$39.70",
    image: "https://si.geilicdn.com/wdseller1995625455-65420000019fb73b42f60a23c191_4284_4287.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7818989400",
    linkUsfans: "https://usfans.com/product/3/7818989400?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "BELVEY LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$27.41",
    image: "https://si.geilicdn.com/wdseller1995625455-39290000019f7e97aede0a230449_4284_4287.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7812404502",
    linkUsfans: "https://usfans.com/product/3/7812404502?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "DA BROTHAS HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$36.38",
    image: "https://si.geilicdn.com/wdseller1995625455-729b00000199c81e2aad0a2395e9_1290_1720.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7569588662",
    linkUsfans: "https://usfans.com/product/3/7569588662?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PEACEINWAR BIG BANG HOODIE",
    category: "Hoodies",
    price: "$34.72",
    image: "https://si.geilicdn.com/wdseller1995625455-5cb3000001a080cd7bd00a2305d8_4284_4287.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7851143670",
    linkUsfans: "https://usfans.com/product/3/7851143670?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "PEACEINWAR JAPAN HOODIE",
    category: "Hoodies",
    price: "$34.72",
    image: "https://si.geilicdn.com/wdseller1995625455-28c2000001a0424b45f60a23c191_4284_4284.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7842414968",
    linkUsfans: "https://usfans.com/product/3/7842414968?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "ACNE STUDIOS SCARF",
    category: "Belts",
    price: "$4.16",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01nbhDEs1l9Si0AEO86_!!2212822604776-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F659766751240.html",
    linkUsfans: "https://usfans.com/product/1/659766751240?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "AMI T-SHIRTS",
    category: "Tshirts",
    price: "$9.16",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01ma0MjR1kRUcITBIWY_!!2217704784680-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F877510826217.html",
    linkUsfans: "https://usfans.com/product/1/877510826217?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "BALENCIAGA KIM TEE",
    category: "Tshirts",
    price: "$36.61",
    image: "https://si.geilicdn.com/wdseller1756130041-5c3b0000019aaf46bf800a239646_3486_4305.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7614050531",
    linkUsfans: "https://usfans.com/product/3/7614050531?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Random Russian Letter longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$6.63",
    image: "https://img.alicdn.com/bao/uploaded/i2/3011401723/O1CN01fSdog41ObBVns0B6A_!!3011401723.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D977002130995",
    linkUsfans: "https://usfans.com/product/2/a7aQ5ODYmDibzNQc7dWOomtaXiZlfENkD2PgRyJr5MAgUVUEA22kvg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ALUREHOPE HOODIE",
    category: "Hoodies",
    price: "$34.78",
    image: "https://si.geilicdn.com/pcitem2023274866-4363000001a07589ee060a207569_2800_2800.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7849749048",
    linkUsfans: "https://usfans.com/product/3/7849749048?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "COLA HENRY LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$19.81",
    image: "https://si.geilicdn.com/pcitem2023274866-1893000001a0534882300a21146b_2730_2730.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7844870590",
    linkUsfans: "https://usfans.com/product/3/7844870590?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "saint lauren longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$22.47",
    image: "https://media.usfans.com/2026/09/16/144331/e68ab5d8-1959-46f9-9ecb-bb017096193a.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7832142759",
    linkUsfans: "https://usfans.com/product/3/7832142759?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "louders loser hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$47.93",
    image: "https://img.alicdn.com/bao/uploaded/i4/2210299185015/O1CN0108LEGS1muvPdbENfh~crop,35,0,1061,1415~_!!2210299185015.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1053894771650",
    linkUsfans: "https://usfans.com/product/2/N1Sl0Bj-WyVOU-KfoVMlWHeuhHEeaSBxdh1tABAyZ9zDDmJtVwTCcho?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SUPREME X MM6 (PAINT)",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$64.73",
    image: "https://media.usfans.com/2026/09/15/172532/ddc0dc73-21cb-476c-8dd3-7879a36ced53.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1066467432016",
    linkUsfans: "https://usfans.com/product/2/hOJhO0FsLKRHcG7J-Wun20C1xjVaVUcYSrT4OzXvt7paElsWpAqfz0g?ref=TX9V9N",
    tag: "BEST / MVT",
    rating: 5
  },
  {
    name: "MAYBACH PEN",
    category: "Belts",
    price: "$1.67",
    image: "https://img.alicdn.com/bao/uploaded/i1/4003234698/O1CN01k7cSEw1kZjm1NGMTz_!!4003234698.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.html%3Fid%3D925009201520",
    linkUsfans: "https://usfans.com/product/2/fWsKrgqoWCb7T9cTE3JSSBH_wV71PuF8TnBv2WBC300DnTRi8nxfjQ?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "evisu x palace cherry blossom tee",
    category: "Tshirts",
    price: "$13.32",
    image: "https://media.usfans.com/2026/08/31/163404/4245f6c3-8318-4c9f-8115-ca55adf7d0ae.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7775938655",
    linkUsfans: "https://usfans.com/product/3/7775938655?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "mertra x umbro windbreaker",
    category: "Jackets",
    subcategory: "windbreaker",
    price: "$39.94",
    image: "./items/mxuwb.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7668205772",
    linkUsfans: "https://usfans.com/product/3/7668205772?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "hysteric glamour newspaper tee",
    category: "Tshirts",
    price: "$14.81",
    image: "https://img.alicdn.com/bao/uploaded/i1/2219741768392/O1CN012QFZDa2Brav38Itn3_!!2219741768392.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1046280788559",
    linkUsfans: "https://usfans.com/product/2/Re2nXXi7n3wYmSTTfR7jNr7wv-W1aNeRalokkjjNjBFKnjKIZVSkYL8?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "hysteric glamour adventures tee best",
    category: "Tshirts",
    price: "$19.81",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN011vTIsM1RR3e4avsKh_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1045742968147",
    linkUsfans: "https://usfans.com/product/2/BMhPllZnn5Bn5Ce7ei6wi4Le_nGPmtVKEXJ29fd3G2J-VOJcsmYh8iQ?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "hysteric glamour jukebox tee",
    category: "Tshirts",
    price: "$14.81",
    image: "https://img.alicdn.com/bao/uploaded/i3/2126072107/O1CN01NdKtc91RR3exsEI6v_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1059988827388",
    linkUsfans: "https://usfans.com/product/2/bww2zTa_0hSjJY1kmXG3z4HrGQBnIJ_PfqdPQ2NBdG4j7G4EnDL1vrM?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "hysteric kurt tee",
    category: "Tshirts",
    price: "$23.13",
    image: "https://img.alicdn.com/bao/uploaded/i3/2126072107/O1CN01y4MHWm1RR3eS1jT8a_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1050427871733",
    linkUsfans: "https://usfans.com/product/2/jC9VIH_cFEHwfMYGPicPXvkV2ZyLKrJ9T0dlIu7eTwAfLTCNes8ba_Y?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "hysteric glamour hysteric time tee",
    category: "Tshirts",
    price: "$21.47",
    image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01cbcpJR1RR3eAxfEVE_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1048116612994",
    linkUsfans: "https://usfans.com/product/2/DlPc31WFUQ-A0O_kpCZgYbqdQVxYYiwPixJt6j8JExg0IMVagc8HpaQ?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "hysteric glamour destroyer tee",
    category: "Tshirts",
    price: "$14.81",
    image: "https://img.alicdn.com/bao/uploaded/i3/2126072107/O1CN01NeLTub1RR3e061f9y_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1044864953168",
    linkUsfans: "https://usfans.com/product/2/Gpz4LvuIOa4gT1AI_PU37sKBNougO8zP0hEC8zcVWEi-t_Gm97ETKRU?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "hysteric glamour star tee",
    category: "Tshirts",
    price: "$26.64",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN016RXcwn1RR3fK1VDM6_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1069895560891",
    linkUsfans: "https://usfans.com/product/2/Wx1iHRcMfShwsrg2nBFkt1R6jkGaBemwPCmKwP9OuvDMcSXhhp6-GfM?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "SAINT LAURENT FW17 KNIT",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$54.48",
    image: "https://img.alicdn.com/bao/uploaded/i2/3575082995/O1CN01Y8i1yJ1XzlMnlU6FQ_!!3575082995.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1060706303933",
    linkUsfans: "https://usfans.com/product/2/plzQzuEI6DuQdzhH7jILAee0g-tH21hckHMWs3BIE8xe1WkxQKklHQo?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR WHITE SKULL HOODIE",
    category: "Hoodies",
    price: "$46.43",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN01CXSaLd1RR3eNjEsLQ_!!2126072107.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1051838724939",
    linkUsfans: "https://usfans.com/product/2/IrSkYaOCSgc5C9IPbjPqbDxm38fLoyB8CJZIdbOabRIRHPyRRB4Ue-w?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Carcass Surgical Tee",
    category: "Tshirts",
    price: "$18.31",
    image: "https://img.alicdn.com/bao/uploaded/i4/2216358447865/O1CN01hBnmmh27yEDMY93UW_!!2216358447865.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1047624445289",
    linkUsfans: "https://usfans.com/product/2/IlHCDbL5cEyH7dPlNtmVy84MTFTH3LBPLC0LOOUqtluxISx6WbqXuDM?ref=TX9V9N",
    tag: "random",
    rating: 5
  },
  {
    name: "undercover war is peace tee",
    category: "Tshirts",
    price: "$6.49",
    image: "https://si.geilicdn.com/wdseller1776599220-794b000001a076561af30a20e672_1200_1600.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7849826958",
    linkUsfans: "https://usfans.com/product/3/7849826958?ref=TX9V9N",
    tag: "random",
    rating: 5
  },
  {
    name: "ne net crewneck",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$21.30",
    image: "https://img.alicdn.com/bao/uploaded/i1/282429573/O1CN01cV9scl2KaU6mSDuFJ_!!282429573.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D578909004581",
    linkUsfans: "https://usfans.com/product/2/ga0irmzCNapDznSivDD5w57vXyr0NJngqdMIAnJ3p-0sqqR1Ud8qkg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ERL VAMP SHOES",
    category: "Shoes",
    price: "$94.69",
    image: "https://img.alicdn.com/bao/uploaded/i1/2217802793950/O1CN01AY2MDB1f39ZaHOtan_!!2217802793950.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1006390725481",
    linkUsfans: "https://usfans.com/product/2/HUhO0pLM8VVj467dGeymA2AWGpUKT7O6C2SkUDRo3CPtSayP_MxtAmY?ref=TX9V9N",
    tag: "NIE",
    rating: 5
  },
  {
    name: "HYSTERIC GLAMOUR BELT",
    category: "Girls",
    price: "$8.81",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01h6j6zf1RR3bslTIJ5_!!2126072107.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D990111196122",
    linkUsfans: "https://usfans.com/product/2/tvooDbsW0vbdRnLyL73pFlk8iQ6y3wilP0tWAN2Pyr97-grc7BW5_w?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MAISON MARGIELA TABI",
    category: "Girls",
    price: "$49.92",
    image: "https://si.geilicdn.com/pcitem901953596047-200700000197a86def970a20e7c7_1080_1440.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7614431574",
    linkUsfans: "https://usfans.com/product/3/7614431574?ref=TX9V9N",
    tag: "YOLO / DG",
    rating: 5
  },
  {
    name: "CHLOE PADDINGTON BAG",
    category: "Girls",
    price: "$26.30",
    image: "https://img.alicdn.com/bao/uploaded/i3/3210546292/O1CN01v8SRUY1wLn7zrStH3_!!3210546292.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D963125015361",
    linkUsfans: "https://usfans.com/product/2/oKvEadGGoiBYeGs8H0Pwgv7PtvB2ihocFrE7IgSdPQlaQMH1GqJZTg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CALVIN KLEIN UNDERWEAR",
    category: "Girls",
    price: "$15.81",
    image: "https://si.geilicdn.com/open1847561709-1234478995-04850000019639a3b02f0aa0834c_2560_2560.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7449119934",
    linkUsfans: "https://usfans.com/product/3/7449119934?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "LULULEMON CROPPED JACKET",
    category: "Girls",
    price: "$36.31",
    image: "https://si.geilicdn.com/open1769158365-252808396-682c0000019808df97cc0a8115c2_1000_1000.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7509826426",
    linkUsfans: "https://usfans.com/product/3/7509826426?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "LULULEMON LUON JACKET",
    category: "Girls",
    price: "$38.32",
    image: "https://si.geilicdn.com/pcitem1956155466-1d9b0000019d8c746c050a2396f4_960_949.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7523207086",
    linkUsfans: "https://usfans.com/product/3/7523207086?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "FUR JACKET",
    category: "Girls",
    price: "$48.59",
    image: "https://img.alicdn.com/bao/uploaded/i1/777583091/O1CN0131LScc1YhjFk75Syi_!!777583091.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D856966755428",
    linkUsfans: "https://usfans.com/product/2/XxTpoe98ZmjySkdlEbyhqYgJFTKfO8t-fsFuaMU1Ua5o3mJ_W4pYbg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "UGG LOWMEL",
    category: "Girls",
    price: "$29.26",
    image: "https://si.geilicdn.com/pcitem902012418622-00a20000019fd0cd9f400a2304aa_1440_1440.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7615231442",
    linkUsfans: "https://usfans.com/product/3/7615231442?ref=TX9V9N",
    tag: "TOP / BEST",
    rating: 5
  },
  {
    name: "VINTAGE JEANS",
    category: "Girls",
    price: "$47.93",
    image: "https://img.alicdn.com/bao/uploaded/i2/2206846405350/O1CN01jq3eOw1pOM0zdSErS_!!2206846405350.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D938011676096",
    linkUsfans: "https://usfans.com/product/2/gWS3PfAU0gioazbQfTH4InhhMWknPf6gUbqjiIxWQjoHyN-AJWESxA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RICK OWNES LEATHER JACKET",
    category: "Girls",
    price: "$21.30",
    image: "https://media.usfans.com/2026/09/16/112215/87acd687-dce1-4a7a-99c8-fd17d7dd2a20.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F936618194824.html",
    linkUsfans: "https://usfans.com/product/1/936618194824?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MIU MIU ZIP UP",
    category: "Girls",
    price: "$19.54",
    image: "https://media.usfans.com/2026/08/12/174321/0bcaa12a-40c3-4fb5-8c6c-2af7ef213d0f.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F855490321326.html",
    linkUsfans: "https://usfans.com/product/1/855490321326?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MIU MIU JACKET",
    category: "Girls",
    price: "$22.97",
    image: "https://cdn.doppel.fit/WO-pQ3ZBZiNcbagouo8KgMcpVULc_9HrIq9QEYCXnSI/rs:fill:1920/q:85/f:webp/MTY4OC84NDA5ODAxOTY5MTQvbXljbmJveF8xMzAyMTgyNjkyL3dhdGVybWFya2VkL21wZzV0bmJnXzJtaDIud2VicA",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F840980196914.html",
    linkUsfans: "https://usfans.com/product/1/840980196914?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BOOTCUT JEANS",
    category: "Girls",
    price: "$13.07",
    image: "https://cdn.doppel.fit/UYD3Y_UmCVknJ50gUIWxZ_1Uy4XJOHJ4Px7LpJHl-8w/rs:fill:1920/q:85/f:webp/VEFPQkFPLzg5MTU3NTc5NzA5Ny9hY2J1eV8yZWYwZDVjNjE0MmZmL3dhdGVybWFya2VkL3BkYV8xNzY5MzA4MzMzNjU2OTJBRjA0MEItNzQyRi00NEQwLUE2QzUtRTFDNzE5MkZEQzA5LndlYnA",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D891575797097",
    linkUsfans: "https://usfans.com/product/2/jK2D0UZuyNA3MIem_kA4t6WY065Mk5CMhJcYjzfXsDgya62fh3_5Jg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "undercover double swirl portrait tee",
    category: "Tshirts",
    price: "$9.82",
    image: "https://img.alicdn.com/bao/uploaded/i1/2219806430381/O1CN01GcJaCB1EgY1xddCWY_!!2219806430381.heic",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D940912405471",
    linkUsfans: "https://usfans.com/product/2/nqe-sSSx8RdSrwoOtDA1c4LjlnrALfzTxgIiBraLOxF5S2s24kyrdg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HYOMA PANDA TEE",
    category: "Tshirts",
    price: "$29.77",
    image: "https://img.alicdn.com/bao/uploaded/i2/2216391452427/O1CN01qUiLUmDLd6G2Rogo_!!2216391452427.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1081222421691",
    linkUsfans: "https://usfans.com/product/2/0KouWxAyOaa8Qtf1wnCVqIa3g3vXxjdASc2_x2gHKMJdEg1WcBQj_v0?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "2026 distressed washed jeans",
    category: "Pants",
    price: "$26.45",
    image: "https://img.alicdn.com/bao/uploaded/i2/2131899552/O1CN01TrhOjF2KQsBPuYE9L_!!2131899552.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D802877141317",
    linkUsfans: "https://usfans.com/product/2/WQE9wM-k5U6K-5Dj_WS-kpGC8pBKgGg28J7lPBVq959rgzlYw2YsIg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "TABBIC VINTAGE LOOSE JANS",
    category: "Pants",
    price: "$29.61",
    image: "https://img.alicdn.com/bao/uploaded/i2/2222255986096/O1CN01W5nfKL1uu1Ywdc9IG~crop,223,314,1418,1891~_!!2222255986096.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1047482163715",
    linkUsfans: "https://usfans.com/product/2/Xv7bLqCqZrmNF3--EZwMiNF3P7UEoEZiB8-0vJkyO8yD1jOqjGkaxPw?ref=TX9V9N",
    tag: "TABBIC",
    rating: 5
  },
  {
    name: "Blaexit Paris Bootcut jeans",
    category: "Pants",
    price: "$22.90",
    image: "https://img.alicdn.com/bao/uploaded/i4/2208117102724/O1CN018Phm3j1Vze20pa8R0_!!2208117102724.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D800058872631",
    linkUsfans: "https://usfans.com/product/2/xlrvM3vc_f-zIKG05w62kV6a5ksjwe1l25SBIiFH_41KqvF7r-3P6Q?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Vg Homme 08Ss Blood-Stained jeans",
    category: "Pants",
    price: "$47.90",
    image: "https://img.alicdn.com/bao/uploaded/i3/2210299185015/O1CN011q76oIrHEFI5ZQrD_!!2210299185015.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1070324933047",
    linkUsfans: "https://usfans.com/product/2/z7z6VdfE5-sym3eigFYobQpp86Q2a_01tV56ikHATIhowjjXPp4I5dU?ref=TX9V9N",
    tag: "VOGUE",
    rating: 5
  },
  {
    name: "avril lavgine zip up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$31.23",
    image: "https://img.alicdn.com/bao/uploaded/i4/346392213/O1CN010egt7j1SDbeDMHd8Q_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1069389302000",
    linkUsfans: "https://usfans.com/product/2/-vPoodoLY2_8OrvoCw_TK0NmYKjOyUIebNqmbFRXSMBb9LVDqbFOLHg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "whole day im busy hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$22.93",
    image: "https://img.alicdn.com/bao/uploaded/i2/346392213/O1CN011kzHOl1SDbZBiIZoM_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D837786413589",
    linkUsfans: "https://usfans.com/product/2/AVQEuaYLtoPod5O_NnNQZ23hS1mall3LkxjSBQJFH9VczheHbNlNoA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "asian girl tee",
    category: "Tshirts",
    price: "$12.96",
    image: "https://img.alicdn.com/bao/uploaded/i3/346392213/O1CN01LaAklk1SDbPuWxq6F_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D767520783896",
    linkUsfans: "https://usfans.com/product/2/GhL3VNl0CkoZO6qlZ0wN-BQYlth4NIeBFvxWjG4iZfIiHnUpS0Q-Qw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ARTILLERY FUNHOUSE SWEATSHIRT",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$26.25",
    image: "https://img.alicdn.com/bao/uploaded/i2/346392213/O1CN01kY5M7X1SDbc06f7YM_!!346392213.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D974657895956",
    linkUsfans: "https://usfans.com/product/2/vT_RStNBHNkl6KxmLV91ejNhzKxKa5DWSDIoL3Mgk8WJ9iaa2AwkOQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "SAINT LAURENT MALIBU HOODIE",
    category: "Hoodies",
    price: "$66.11",
    image: "https://img.alicdn.com/bao/uploaded/i2/2200736549757/O1CN01fcUb1o2LwlYFcddwK_!!2200736549757.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1049118896190",
    linkUsfans: "https://usfans.com/product/2/On8GouL_TEgimWzdHaRnCi4v6NMIkDvNG9BTw3feEb9I9dHIhgchPO0?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "SLP HOODIES",
    category: "Hoodies",
    price: "$32.06",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214183518581/O1CN010KGJUB2DG9k5GFvnB_!!2214183518581.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D989985856937",
    linkUsfans: "https://usfans.com/product/2/OMgMxDMslP5pahDav_gsFKLWZ8tFDvToHtIp3GikGREvLjGExy-B3Q?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "OAKLEY VINTAGE SWEATER",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$19.11",
    image: "https://si.geilicdn.com/weidian1417299265-02b5000001958cf754fb0a20e273_1080_1344.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D6649590750",
    linkUsfans: "https://usfans.com/product/3/6649590750?ref=TX9V9N",
    tag: "RANDOM / BUDGET",
    rating: 5
  },
  {
    name: "HEAT BULLETPROOF TEE",
    category: "Tshirts",
    price: "$9.94",
    image: "https://img.alicdn.com/bao/uploaded/i1/2218252751209/O1CN01TbCjVJ1KnlqBJfUrO_!!2218252751209.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D841983022398",
    linkUsfans: "https://usfans.com/product/2/ELbHmLLs4iOP8lxqHw11EwjcXqHnqAfOTLxxKioai733jzAWuUbMig?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "dark distressed & washed hoodie",
    category: "Hoodies",
    price: "$16.28",
    image: "https://img.alicdn.com/bao/uploaded/i3/2218252751209/O1CN01oVVJqQ1KnlqY7JyhK_!!2218252751209.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D847516441642",
    linkUsfans: "https://usfans.com/product/2/qgqy3eOVt1m8g3g40HSLczVBh2W6bnM24OVVus6TPdYjE1jXoluF1w?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "AK47 T-SHIRTS",
    category: "Tshirts",
    price: "$9.94",
    image: "https://img.alicdn.com/bao/uploaded/i3/2218252751209/O1CN01bKFWNr1KnlxmLtoWV_!!2218252751209.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1014871091490",
    linkUsfans: "https://usfans.com/product/2/25oMOw_1O7up6p8zG7jGfuYc6WUYMne3MUH6ugjMWxlosGXrpn8Ndq8?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM BLUE TEE",
    category: "Tshirts",
    price: "$9.94",
    image: "https://img.alicdn.com/bao/uploaded/i4/2218252751209/O1CN01Gjb6AU1KnlxiMF8Ir_!!2218252751209.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1013543227979",
    linkUsfans: "https://usfans.com/product/2/hYo396nyPOg6ldFp947P9aOr3bAhiMn183ATNDOfnIQHuDvXrWfW2yw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RANDOM STARS TEE",
    category: "Tshirts",
    price: "$9.94",
    image: "https://img.alicdn.com/bao/uploaded/i4/2218252751209/O1CN01tnOM961Knlxt8sP1M_!!2218252751209.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1022409356026",
    linkUsfans: "https://usfans.com/product/2/YEoGxEDcFK5xKAoGgvkisFkcCHYergi786o50EBn3jowb0meVaw3b4o?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "trythm club hoodie",
    category: "Hoodies",
    price: "$16.95",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01WtG7Lr1ju3eiqurls_!!2215844974607-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F820481883072.html",
    linkUsfans: "https://usfans.com/product/1/820481883072?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "SCUFFERS [BUDGET]",
    category: "Hoodies",
    price: "$28.74",
    image: "https://img.alicdn.com/bao/uploaded/i1/2143400835/O1CN01IvjAdd1I2TrHZEVZ4_!!2143400835.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1000326104674",
    linkUsfans: "https://usfans.com/product/2/jhlSlcgk2fGzIql29Z1MVmqHz4HmjlQMdkns27JEG6iv9rxRm3cEpMw?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "NUMBER NINE SOVC [BUDGET]",
    category: "Hoodies",
    price: "$29.72",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212643669335/O1CN01IyuZnM2IpUGjDR1Gi_!!2212643669335.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D838245331655",
    linkUsfans: "https://usfans.com/product/2/WRVfdjvqNQqLa-PDWXjPuSgXJb605Ld6qKnEeNEU-xbLD3s-48D8gA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "74 ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$47.37",
    image: "./items/74zipup.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7737080009",
    linkUsfans: "https://usfans.com/product/3/7737080009?ref=TX9V9N",
    tag: "GODFATHER",
    rating: 5
  },
  {
    name: "helmut lang motorcycle jacket",
    category: "Jackets",
    price: "$74.42",
    image: "https://img.alicdn.com/bao/uploaded/i2/2207431618838/O1CN01z0FPp32F9rQO3xGrZ_!!2207431618838.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D839772160733",
    linkUsfans: "https://usfans.com/product/2/iCdBBT-8nIIJol-zG1rVuBEVNMlbIxtdoZCbl1HXbzkRE0eHLk1YyA?ref=TX9V9N",
    tag: "DEEDS / BEST",
    rating: 5
  },
  {
    name: "helmut lang waxed denim jacke",
    category: "Jackets",
    price: "$89.37",
    image: "https://img.alicdn.com/bao/uploaded/i3/2207431618838/O1CN01bdsseJ2F9rYNQAU2t_!!2207431618838.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1024435701596",
    linkUsfans: "https://usfans.com/product/2/lr4JhI7Dxhz_5a851Bej335PXuTKORWhXjVCC0iPwZoqnam-1_bfhDw?ref=TX9V9N",
    tag: "DEEDS / BEST",
    rating: 5
  },
  {
    name: "christmast nike socks",
    category: "Underwear",
    price: "$2.06",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01sKuCOZ1W63ViAEtAk_!!2220481152738-0-cib.jpg",
    linkKakobuy: "https://usfans.com/product/1/964133267807?ref=TX9V9N",
    linkUsfans: "https://usfans.com/product/1/964133267807?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "(3 PAIR) adidas socks",
    category: "Underwear",
    price: "$4.82",
    image: "https://si.geilicdn.com/open1847561709-1234478995-1e250000019639412cf50a23b491_800_800.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7447131555",
    linkUsfans: "https://usfans.com/product/3/7447131555?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "NIKE NBA SOCKS",
    category: "Underwear",
    price: "$3.31",
    image: "https://si.geilicdn.com/pcitem1944479080-252f00000198a81c53030a207569_1276_1276.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7525030163",
    linkUsfans: "https://usfans.com/product/3/7525030163?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "(6 PACK) CK SOCKS",
    category: "Underwear",
    price: "$5.82",
    image: "https://si.geilicdn.com/pcitem1944479080-061b0000019a672ba5120a239646_1276_1276.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7600482508",
    linkUsfans: "https://usfans.com/product/3/7600482508?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "3 pairs nike x nocta socks",
    category: "Underwear",
    price: "$8.14",
    image: "https://si.geilicdn.com/pcitem901541691039-26aa0000017e4793650c0a22e17f_1080_1080.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7592514845",
    linkUsfans: "https://usfans.com/product/3/7592514845?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "TRAVIS SCOTT SOCKS",
    category: "Underwear",
    price: "$0.77",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01fMmH4w1XbU0T4s22l_!!4272442942-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F661778775436.html",
    linkUsfans: "https://usfans.com/product/1/661778775436?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MASTERMIND SOCKS",
    category: "Underwear",
    price: "$1.47",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01ilcWim1RHRHRdGqoq_!!2220176752086-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F972396816819.html",
    linkUsfans: "https://usfans.com/product/1/972396816819?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "THOM BROWNE SOCKS",
    category: "Underwear",
    price: "$1.70",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01AUGBz41RHRI9nuW69_!!2220176752086-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F987192051624.html",
    linkUsfans: "https://usfans.com/product/1/987192051624?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "YORI BOXERS",
    category: "Underwear",
    price: "$4.77",
    image: "https://si.geilicdn.com/weidian1468816995-6d8b0000019874bf59d00a811411_750_1000.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7519832781",
    linkUsfans: "https://usfans.com/product/3/7519832781?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "[BUDGET] NIKE NOCTA SOCKS",
    category: "Underwear",
    price: "$1.50",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01XyrP7T2BXthm9AdUG_!!2215386608349-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F714075609703.html",
    linkUsfans: "https://usfans.com/product/1/714075609703?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "onrunning socks",
    category: "Underwear",
    price: "$1.17",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01bEAsL31HqZSpInjVj_!!2218864280809-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F909401749379.html",
    linkUsfans: "https://usfans.com/product/1/909401749379?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "YEEZY DESERT BOOTS",
    category: "Shoes",
    price: "$74.75",
    image: "https://si.geilicdn.com/open1733523732-1234478995-635800000193833ebbaa0a8115b5_1180_1770.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fshop1614983740.v.weidian.com%2Fitem.html%3FitemID%3D7780503541%26wfr%3Dc%26source%3Dgoods_home%26ifr%3Ditemdetail%26sfr%3Dapp",
    linkUsfans: "https://usfans.com/product/3/7780503541?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "undercover beaded ghost hand jeans",
    category: "Pants",
    price: "$61.13",
    image: "./items/ucghost.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D990510654397",
    linkUsfans: "https://usfans.com/product/2/OKqdLSSjNASwzSbOJC8oAYhLFpRlrZ6xT0NBXyb58CDpA14o3RaMOw?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "LGB 00S Archive Color-Blocked Dragon Tour Dragon HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$44.69",
    image: "https://img.alicdn.com/bao/uploaded/i4/2221168735348/O1CN01Gyn7TD1pNRGbtrOlw_!!2221168735348.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D996668059377",
    linkUsfans: "https://usfans.com/product/2/T4y4Jl5CshySzoBrclrzqLevSCDOtrgnIkko4AoR47XDPKzEh5b5zA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NENET TSHIRTS (A LOT OF CW)",
    category: "Tshirts",
    price: "$14.62",
    image: "https://img.alicdn.com/bao/uploaded/i4/282429573/O1CN01b9vC4w2KaUCB2QWHl_!!282429573.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D637531994309",
    linkUsfans: "https://usfans.com/product/2/zu72u8vZfpyeW15L8ZD4V-iL0uMEXyMlD1eYxWH2b7wdweFzqEsYNg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RIPPED FLARED JEANS",
    category: "Pants",
    price: "$27.91",
    image: "https://img.alicdn.com/bao/uploaded/i4/2131899552/O1CN017pUVqf2KQsIKm0OB7_!!2131899552.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D952842650129",
    linkUsfans: "https://usfans.com/product/2/dheb5YYXQYEcNHoHzuofIIDz2ddQAYqd2ReOFGe1aodseaBR98mWgA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "RICK OWENS BANANA CUTS",
    category: "Pants",
    price: "$79.60",
    image: "https://si.geilicdn.com/wdseller2087598183-3c86000001a0af5d62a90a2103bd_1173_1564.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7856821142",
    linkUsfans: "https://usfans.com/product/3/7856821142?ref=TX9V9N",
    tag: "BEST / DAGGER",
    rating: 5
  },
  {
    name: "Supreme polo longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$43.24",
    image: "https://www.crepslocker.com/cdn/shop/files/supreme-x-jacob-_-co.-la-martina-rugby-black-polo-shirt-front.webp?v=1783343410&width=1200",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1082405813935",
    linkUsfans: "https://usfans.com/product/2/G6DIriXxKBgNUITqJhd0kGiIBYrtvAIZPdgHRluUSdnCLI6JwpkXItM?ref=TX9V9N",
    tag: "TIGER",
    rating: 5
  },
  {
    name: "celine youth knight poem",
    category: "Hoodies",
    price: "$49.73",
    image: "https://si.geilicdn.com/wdseller1635581967-38cc0000019fd710eee90a2396f4_1206_1608.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7823165268",
    linkUsfans: "https://usfans.com/product/3/7823165268?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Undercover07Aw Fang tee",
    category: "Tshirts",
    price: "$16.47",
    image: "https://img.alicdn.com/bao/uploaded/i3/2215647843546/O1CN01L57TLPb3zmJ2OPw7_!!2215647843546.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1058888526044",
    linkUsfans: "https://usfans.com/product/2/_Midxmlbw03hN-BqTlTnjAZKtytFn9JwL3M90UKkkDb2lFLhQewTzew?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "VINTAGE EVISU HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$37.42",
    image: "./items/evintage.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7852038097",
    linkUsfans: "https://usfans.com/product/3/7852038097?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "MARTY SUPREME JACKET",
    category: "Jackets",
    price: "$66.52",
    image: "./items/martysup.webp",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D1064922259106",
    linkUsfans: "https://usfans.com/product/2/QVjsM8l--6UwX5D35r0A2wEx1nw-tDIQxkuQC9WNlJy3x3jM-fVie50?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "cdg rollin stones tee",
    category: "Tshirts",
    price: "$14.97",
    image: "https://media.usfans.com/2026/09/15/110701/15eb93bb-c375-4ac0-a779-7045c01d491e.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1068371871904",
    linkUsfans: "https://usfans.com/product/2/49JO6BVYW5NA0uZN_NU5UECEZbD9u0b0e3AWXngAHKNDmUjWWZsfRN8?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "BAPE X CDG TEE",
    category: "Tshirts",
    price: "$16.30",
    image: "https://cdn11.bigcommerce.com/s-e2ftvydejy/images/stencil/1280x1280/products/13323/74449/BAPE-x-Comme-des-Garcons-Osaka-1-Tee-Black__37390.1657580235.jpg?c=1?imbypass=on",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7688092762",
    linkUsfans: "https://usfans.com/product/3/7688092762?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "bape x cdg (colorful) tee",
    category: "Tshirts",
    price: "$13.48",
    image: "https://images.stockx.com/images/BAPE-x-CDG-Osaka-Tee-SS25-White.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1746034109",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7714740944",
    linkUsfans: "https://usfans.com/product/3/7714740944?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "supreme x cdg knit",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$38.25",
    image: "https://storage.googleapis.com/hypeclothinga-media/__sized__/products/Supreme_Cdg_Sweater_Black_88163ac9_Hype_Clothinga.001-thumbnail-1080x1080-70.jpeg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1038168725313",
    linkUsfans: "https://usfans.com/product/2/X4wUFZTDQYwdbQnXJaBARBvrV4X4WQLXnEhUt44-zADGMUuJCwuHPD0?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "vintage nike longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$26.61",
    image: "https://media.usfans.com/upload/ori/2026/10/01/191017/afbe22fa-40f3-40bf-b30e-86bf5ec0d691.jpg?x-oss-process=image/auto-orient,1/watermark,image_d2F0ZXJtYXJrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSxQXzIw,g_ne,x_1,y_20",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7837289448",
    linkUsfans: "https://usfans.com/product/3/7837289448?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "EVISU SHORTS (3CW)",
    category: "Shorts",
    price: "$26.61",
    image: "https://us.evisu.com/cdn/shop/files/2ESHTM6DS1211RXDN-BLDD_m1_6f342680-7289-46aa-b162-b3312fdafc44.jpg?v=1772518731&width=1180",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7807775770",
    linkUsfans: "https://usfans.com/product/3/7807775770?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "Jeremy Scott x adidas money",
    category: "Shoes",
    price: "$39.92",
    image: "https://si.geilicdn.com/pcitem902084712424-32380000019fe5c754740a21146b_1440_1440.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7824634200",
    linkUsfans: "https://usfans.com/product/3/7824634200?ref=TX9V9N",
    tag: "YOLO",
    rating: 3
  },
  {
    name: "Jeremy Scott x Adidas high",
    category: "Shoes",
    price: "$44.74",
    image: "https://si.geilicdn.com/wdseller1985969299-0e830000019f857fb0bd0a230417_3510_4431.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7809935489",
    linkUsfans: "https://usfans.com/product/3/7809935489?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "maison margiela high gats",
    category: "Shoes",
    price: "$99.62",
    image: "https://img.alicdn.com/bao/uploaded/i3/1101571305/O1CN012Uq66agMJlG4tdMC_!!1101571305.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1085701557743",
    linkUsfans: "https://usfans.com/product/2/fKeZnuBJxz2s5KDjEQnWiW8PiCOJtumc6iG-vUZcoQYJ9SVTlpDrfYU?ref=TX9V9N",
    tag: "RICHBRO / BEST",
    rating: 5
  },
  {
    name: "maison margiela cuban chain links",
    category: "Shoes",
    price: "$131.05",
    image: "https://img.alicdn.com/bao/uploaded/i1/2210299185015/O1CN01OXgCxkPhXPC8SorO~crop,23,0,3909,5213~_!!2210299185015.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1080491485761",
    linkUsfans: "https://usfans.com/product/2/Le38y6pgHXDXzlwbHOOMK9I5gaQFx0A7lAOdz_Ggt6YSkKmIXLnw8sk?ref=TX9V9N",
    tag: "VOGUE",
    rating: 5
  },
  {
    name: "Saint Laurent SL/10H Sneaker",
    category: "Shoes",
    price: "$149.51",
    image: "https://si.geilicdn.com/wdseller1674667562-4cae0000019ee6ce58420a22d535_1290_1247.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7770981995",
    linkUsfans: "https://usfans.com/product/3/7770981995?ref=TX9V9N",
    tag: "ATM",
    rating: 5
  },
  {
    name: "Saint Laurent SL/08H Sneaker",
    category: "Shoes",
    price: "$64.53",
    image: "https://img.alicdn.com/bao/uploaded/i4/1991699106/O1CN01Humo5K2H8biMza92l_!!1991699106.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D947936617129",
    linkUsfans: "https://usfans.com/product/2/TGOxnYo0Qgb8ymdaOr4zCcjCnw1a5NiZXFxqiSZpxot5zOSsPI4inw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Rick Owens Taped Ramones",
    category: "Shoes",
    price: "$98.45",
    image: "https://si.geilicdn.com/pcitem1348580183-1e8500000197793656830a23047e_1280_1280.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7459124307",
    linkUsfans: "https://usfans.com/product/3/7459124307?ref=TX9V9N",
    tag: "ROG / BEST",
    rating: 5
  },
  {
    name: "af1 independece day",
    category: "Shoes",
    price: "$32.93",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01OQy27Z2Crsl10kddo_!!2219709768528-0-cib.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F999893201747.html",
    linkUsfans: "https://usfans.com/product/1/999893201747?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "JORDAN 13",
    category: "Shoes",
    price: "$79.83",
    image: "https://si.geilicdn.com/wdseller2075017176-49060000019e930173a70a23037f_1179_1179.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7780080519",
    linkUsfans: "https://usfans.com/product/3/7780080519?ref=TX9V9N",
    tag: "PK / WWTOP",
    rating: 5
  },
  {
    name: "AF1 MID",
    category: "Shoes",
    price: "$28.28",
    image: "https://si.geilicdn.com/pcitem1238871281-29610000019d4f91967a0a20e284-unadjust_600_600.gif",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7233879757",
    linkUsfans: "https://usfans.com/product/3/7233879757?ref=TX9V9N",
    tag: "G / LJ",
    rating: 5
  },
  {
    name: "SHOX CDG (DRAGON)",
    category: "Shoes",
    price: "$31.60",
    image: "https://i.ebayimg.com/images/g/HLcAAOSwv9RloIaL/s-l1200.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7648018582",
    linkUsfans: "https://usfans.com/product/3/7648018582?ref=TX9V9N",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "JORDAN 8",
    category: "Shoes",
    price: "$66.52",
    image: "https://si.geilicdn.com/open1850717273-1234478995-17c100000192e18e9ea80a210559_1074_1074.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7611453519",
    linkUsfans: "https://usfans.com/product/3/7611453519?ref=TX9V9N",
    tag: "WM",
    rating: 5
  },
  {
    name: "AF1 SKELETON",
    category: "Shoes",
    price: "$44.91",
    image: "https://si.geilicdn.com/open1619761113-1234478995-45310000018eadb99df60a8115b5-unadjust_600_600.png",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7232477311",
    linkUsfans: "https://usfans.com/product/3/7232477311?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Saint Laurent Wyatt boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$76.16",
    image: "https://img.alicdn.com/bao/uploaded/i2/2516659220/O1CN01DZjX0X2Hyoior2MxE_!!2516659220.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D840285083527",
    linkUsfans: "https://usfans.com/product/2/xsn-yC5lbjUoY__BOXwcYj4ljaPNQmi7iQTcnT8xamqJm5judDhc5A?ref=TX9V9N",
    tag: "?",
    rating: 5
  },
  {
    name: "Saint Laurentt Wyatt boots black",
    category: "Shoes",
    subcategory: "boots",
    price: "$78",
    image: "https://img.alicdn.com/bao/uploaded/i4/2516659220/O1CN01Fj4zVZ2HyoryZquXz_!!2516659220.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055801756476",
    linkUsfans: "https://usfans.com/product/2/b0Rqs0mCpCAFGh0SpnmA3LigCOgmrInyM84Yvuiz89y-ZqbkZ42TbHE?ref=TX9V9N",
    tag: "?",
    rating: 5
  },
  {
    name: "424 BOOTS (BLACK)",
    category: "Shoes",
    subcategory: "boots",
    price: "$104.77",
    image: "https://img.alicdn.com/bao/uploaded/i4/3161356379/O1CN01c5ekBf1wzdGxTlWqI_!!3161356379.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D680320187919",
    linkUsfans: "https://usfans.com/product/2/soWrhxK4kF16W2mh-klpQTjJbovIHM8rUJaxN-t3aCbC67UymAl5JQ?ref=TX9V9N",
    tag: "?",
    rating: 5
  },
  {
    name: "424 BOOTS (MILK GRAY)",
    category: "Shoes",
    subcategory: "boots",
    price: "$104.77",
    image: "https://img.alicdn.com/bao/uploaded/i4/3161356379/O1CN01JSQyY01wzdH9kXwHj_!!3161356379.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D680809493341",
    linkUsfans: "https://usfans.com/product/2/6E1zm4-jNRhJIZogauKbo286VAZ8X0G0KWevh-3JyxqyMtGzaNEGow?ref=TX9V9N",
    tag: "?",
    rating: 5
  },
  {
    name: "424 X BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$118.91",
    image: "https://img.alicdn.com/bao/uploaded/i3/3161356379/O1CN01mTtazk1wzdbUhpD2J_!!3161356379.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D990662616652",
    linkUsfans: "https://usfans.com/product/2/2nLWSbnBmOz5_WYab5Pf0MW9GzW1G-BI0FXg6LwHY01NxtmwC_a1_A?ref=TX9V9N",
    tag: "?",
    rating: 5
  },
  {
    name: "NUMBER NINE BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$71.18",
    image: "https://img.alicdn.com/bao/uploaded/i2/384909810/O1CN011w6odh2ML1xN08MYD_!!384909810.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D600577481424",
    linkUsfans: "https://usfans.com/product/2/5hJCyhV5jJppMe5BMTxIyYX39lBKQmt9U1ZtJq-9N8JIbuBfIm1caQ?ref=TX9V9N",
    tag: "?",
    rating: 5
  },
  {
    name: "balenciaga alaska Horse Hair Boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$116.41",
    image: "https://si.geilicdn.com/weidian901911750822-5846000001957c1d31aa0a2301b4_1536_1536.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7315036362",
    linkUsfans: "https://usfans.com/product/3/7315036362?ref=TX9V9N",
    tag: "FOSHAN",
    rating: 5
  },
  {
    name: "RICK OWENS TRACTOR BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$116.08",
    image: "https://img.alicdn.com/bao/uploaded/i3/783814701/O1CN01Nz49ol1kb6mEBRCpw_!!783814701.jpg",
    linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D635308355125",
    linkUsfans: "https://usfans.com/product/2/ufeOJXhEGhTQnHVWZPUfLNbrrb8a02m6nN3E950CHmIYVPQNZT4Qzw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Ralph Lauren Knit",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$19.13",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN010u85fM29V2BUWSkkb_!!2222475048072-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1052309933526.html",
    linkUsfans: "https://usfans.com/product/1/1052309933526?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RALPH LAUREN HALF KNIT",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$20.79",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01xPM9vi29V2BT62nMr_!!2222475048072-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1051343618100.html",
    linkUsfans: "https://usfans.com/product/1/1051343618100?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RALPH LAUREN SHIRT",
    category: "Tshirts",
    price: "$19.63",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01Wq3CKw29V2BSjpPzP_!!2222475048072-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1052321437148.html",
    linkUsfans: "https://usfans.com/product/1/1052321437148?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "BUDGET CHROME HEARTS JEANS",
    category: "Pants",
    price: "$22.46",
    image: "https://si.geilicdn.com/wdseller1303790680-455300000182baaf68520a20e2c5_1284_1284.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7563971401",
    linkUsfans: "https://usfans.com/product/3/7563971401?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "HOMIXIDE HOODIE",
    category: "Hoodies",
    price: "$27.94",
    image: "https://img.alicdn.com/bao/uploaded/i2/2212643669335/O1CN01DfXSor2IpUF162zGd_!!2212643669335.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D809413007423",
    linkUsfans: "https://usfans.com/product/2/uNc5AJgnej8QRYh8RZp8YZgkNOi-AhaCpw87ppsrIyH93zpMg_cj7g?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "IG BRAND HOODIE #1",
    category: "Hoodies",
    price: "$16.44",
    image: "https://img.alicdn.com/bao/uploaded/i1/2218252751209/O1CN01ehR2kt1Knlxfhs8E6_!!2218252751209.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1014889186645",
    linkUsfans: "https://usfans.com/product/2/OHYJ2sEMh8mLAo6JLBAZaT7NnRfRVpzMEV98HPaOdVwdnJGpQ7EpZio?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "fascination ends hoodie",
    category: "Hoodies",
    price: "$18.12",
    image: "https://img.alicdn.com/bao/uploaded/i3/2218252751209/O1CN01U6nyP61KnlrmwsGmi_!!2218252751209.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D866833955006",
    linkUsfans: "https://usfans.com/product/2/EGVIPSt381vPjty3PDwAml6-zYL2fMAq47iH2wkg_SKPWeTQZMRzmA?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "IG BRAND HOODIE #2",
    category: "Hoodies",
    price: "$16.44",
    image: "https://img.alicdn.com/bao/uploaded/i2/2218252751209/O1CN01DWvZbu1KnlxTrdLBm_!!2218252751209.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1008430845677",
    linkUsfans: "https://usfans.com/product/2/e5ChXaonYUr7a6BHHjNvdRLoXtUqVLT5lAwq7HU8KXvXPO_P9KQy14Q?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "SATOSHI NAKAMOTO LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$9.25",
    image: "https://img.alicdn.com/bao/uploaded/i4/2208782615098/O1CN01YID1Ec1nWwEYWS7wD_!!2208782615098.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D976015211553",
    linkUsfans: "https://usfans.com/product/2/nfz4BZCiAULgCdNmAl40YxaPYDNHQcNqYi703gYRLjqCgUpJOkCfbA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "make america 2016 again hoodie",
    category: "Hoodies",
    price: "$16.47",
    image: "https://img.alicdn.com/bao/uploaded/i4/2208782615098/O1CN01X6N00l1nWwF9BfubH_!!2208782615098.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D989541717156",
    linkUsfans: "https://usfans.com/product/2/2n9HFvAjHafp3nGZ_aN6DxdzGoaTHflW5jYhfUNtheuR09B-73BtLQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "rick owens vans (leather)",
    category: "Shoes",
    price: "$83",
    image: "https://img.alicdn.com/bao/uploaded///img.alicdn.com/imgextra/i2/2073165527/O1CN01bES3bg1qhPwdzQXr6_!!2073165527.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D744570330907",
    linkUsfans: "https://usfans.com/product/2/Ua71Gdw5IzrGZ_AH4G8IyUircEmByKKnFKY9VfLxUbMoU6hob7P0tA?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "RICK OWENS RAMONES HIGH",
    category: "Shoes",
    price: "$88",
    image: "https://img.alicdn.com/bao/uploaded/i3/2073165527/O1CN01485J8C1qhPwUphXp2_!!2073165527.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D743123887757",
    linkUsfans: "https://usfans.com/product/2/heM6uOlkxV8zGyhyGCTZymUQ6XuUEJr-zuizQNIf4UiDE6Xqy3rCXQ?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "RICK OWENS JUMBO LACE",
    category: "Shoes",
    price: "$86.31",
    image: "https://img.alicdn.com/bao/uploaded/i4/2073165527/O1CN01JL2OQR1qhPwYGBH7M_!!2073165527.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D743011642576",
    linkUsfans: "https://usfans.com/product/2/al84NpH_NVYlYRsBO_eaLY3tcCrrHqRUy_g4UVEMBpKBJvRwTwaQZQ?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "RICK OWENS RAMONES (leather)",
    category: "Shoes",
    price: "$83",
    image: "https://img.alicdn.com/bao/uploaded/i1/2073165527/O1CN01eUiyqN1qhQBVDtcG1_!!2073165527.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1033419326067",
    linkUsfans: "https://usfans.com/product/2/tHLj9W3T3kBhQUcQ9NKLfLr2K4VaDOZZ8M6yukyAktGauqoCs7ixpX8?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "RICK OWENS HEXAGON",
    category: "Shoes",
    price: "$73.01",
    image: "https://img.alicdn.com/bao/uploaded/i3/2073165527/O1CN01mthpbK1qhQ9yaVoNj_!!2073165527.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D992971499327",
    linkUsfans: "https://usfans.com/product/2/8vNVm7JWFHoqbFTLRgS0S5ZQgLwGPj_7Xgrdppem4rY6_YITXwUkhg?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ARTIEMASTER ZIP UP HOODIE",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$15.30",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01YsHKKX1rFlqSGSJjb_!!2631375602-0-cib.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F948615042955.html",
    linkUsfans: "https://usfans.com/product/1/948615042955?ref=TX9V9N",
    tag: "ARTIE",
    rating: 5
  },
  {
    name: "junya watanabe frankenstein tee",
    category: "Tshirts",
    price: "$21.29",
    image: "https://img.alicdn.com/bao/uploaded/i3/2220863143615/O1CN01Sf8AF9E0f7HEPAJW_!!2220863143615.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1061604017205",
    linkUsfans: "https://usfans.com/product/2/NodTwOQmJBjCT4Eia93p9MrcqrwUwx_NBWJV3lxeomrsFkQWfuJfbbQ?ref=TX9V9N",
    rating: 5
  },
  {
    name: "UNDERCOVER SKOLOCT LONGSLEEVE",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$31.27",
    image: "https://img.alicdn.com/bao/uploaded/i1/2220863143615/O1CN01vQykCH1cZivcSOCeY_!!2220863143615.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1061765635018",
    linkUsfans: "https://usfans.com/product/2/LsccUUqkXH2teBaNDQPjmGQ12PbeDBk2syZW1PSfRcDxjwCqMIAd0pM?ref=TX9V9N",
    tag: "random",
    rating: 5
  },
  {
    name: "nenet scarf",
    category: "Belts",
    price: "$4.98",
    image: "https://img.alicdn.com/bao/uploaded/i2/63095227/TB2SQ.3oOMnBKNjSZFoXXbOSFXa_!!63095227.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D869262432351",
    linkUsfans: "https://usfans.com/product/2/REcqjWScfLyB_YEladY1VMfWYsFDt-1qXkoxWbHBTUHvHhLb6C3D-Q?ref=TX9V9N",
    rating: 5
  },
  {
    name: "RAF SIMONS POLTERGEIST HOODIE",
    category: "Hoodies",
    price: "$49.73",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01QxNpG2EB0gK2NHou_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1080099673409",
    linkUsfans: "https://usfans.com/product/2/PV9kC7nwL79VV4t1ByTSYKsQPEBRWM_4YTElNeAIJM4aglE-BKc2xLs?ref=TX9V9N",
    rating: 5
  },
  {
    name: "Idependent undercover tee",
    category: "Tshirts",
    price: "$16.47",
    image: "https://img.alicdn.com/bao/uploaded/i2/1885602090/O1CN01Uz1n331RJGvEWmQti~crop,150,0,1350,1800~_!!1885602090.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1056629421834",
    linkUsfans: "https://usfans.com/product/2/eTicQPfUxla1RNllo_rxy3dzOMr54vCwMWRe-q3P5Uu3-4oZQlQyzUA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "number nine 'extra heavy' tee",
    category: "Tshirts",
    price: "$24.62",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01ER3DLB1CUyocBrp6X~crop,0,267,1200,1200~_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1065024488978",
    linkUsfans: "https://usfans.com/product/2/Vdo-J76h0xRUGYKFj5JGSMXX-wIVP4KbZD7gOVrsP2ubGNbtri4Gel0?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "raf simons solemn x tee",
    category: "Tshirts",
    price: "$27.94",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01uD047F1CUyngNjT6w_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1045403564544",
    linkUsfans: "https://usfans.com/product/2/Mz0CxFRyEoxI_MMOk5GZmotHvaMsBuVhdrWWSOxCg5azTrNEmJ6rBfU?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "hba half face tee",
    category: "Tshirts",
    price: "$27.94",
    image: "https://img.alicdn.com/bao/uploaded/i3/82460901/O1CN01cD8n0h1IWhz1fcBbE_!!82460901.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1030817607134",
    linkUsfans: "https://usfans.com/product/2/YDP4vEMLZp9s5uhuhIUQvxEFEgY3HX8MxaHMALhHSJqfOvPilk1ACBY?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ugg x junya watanabe",
    category: "Shoes",
    subcategory: "boots",
    price: "$99.62",
    image: "https://si.geilicdn.com/weidianw2592845-3163000001a089b3111b0a230115_1674_1280.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7852296232",
    linkUsfans: "https://usfans.com/product/3/7852296232?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "TIMBERLAND X CH",
    category: "Shoes",
    price: "$79.54 - $112.13",
    image: "https://si.geilicdn.com/weidian901995075041-623600000199d77d73380a2304aa_1280_1280.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7571998884",
    linkUsfans: "https://usfans.com/product/3/7571998884?ref=TX9V9N",
    tag: "537REMAKE",
    rating: 5
  },
  {
    name: "STRIKE BOOTS (MVT)",
    category: "Shoes",
    subcategory: "boots",
    price: "$182.77",
    image: "https://img.alicdn.com/bao/uploaded/i1/2222382431155/O1CN01kFfT4q1KP2ajkzjUJ_!!2222382431155.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1048429464127",
    linkUsfans: "https://usfans.com/product/2/6sT4ibbQ-PvI9-3RcjKU-DehyJCccw8H7zxnKOsQT0H5UGNSVX0d2Uc?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "timberland veneda carter",
    category: "Shoes",
    price: "$81.33",
    image: "https://si.geilicdn.com/wdseller1748043198-68d10000019b993dbc350a23111a_1280_1280.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7657440668",
    linkUsfans: "https://usfans.com/product/3/7657440668?ref=TX9V9N",
    tag: "537REMAKE",
    rating: 5
  },
  {
    name: "ANONYMOUS CLUB BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$97.79",
    image: "https://img.alicdn.com/bao/uploaded/i1/2210299185015/O1CN01pQEIH71muvIrWufYg_!!2210299185015.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D888375912973",
    linkUsfans: "https://usfans.com/product/2/LB6sGIHem6cIz1lh4aLt5USNffXubVuZ8lLWrQBBlUfbBXrB9DoLBQ?ref=TX9V9N",
    tag: "VOGUE",
    rating: 5
  },
  {
    name: "AMIRI BANDANA BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$61.20",
    image: "https://img.alicdn.com/bao/uploaded/i1/2516659220/O1CN01ZbScON2HyoYQpQptn_!!2516659220.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D711962132207",
    linkUsfans: "https://usfans.com/product/2/2Sr0cGg7Wd44JUn4AvdaQbzjR4cZvIM8bipocwR0p3LBrMPrlaEijg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "amiri double zipper stack boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$62.03",
    image: "https://img.alicdn.com/bao/uploaded/i3/2214183518581/O1CN01fdwwKV2DG9jEz1XKo_!!2214183518581.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D974982959105",
    linkUsfans: "https://usfans.com/product/2/AffdqM5iKno87CrcKU3bEyrYPs4xH9VzfNqUCc1NfPH9xrC4oSqEkA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RACER X NEWROCK boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$189.42",
    image: "https://img.alicdn.com/bao/uploaded/i4/2217802793950/O1CN01BSeDFxKXwHI68gFc_!!2217802793950.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1034873753837",
    linkUsfans: "https://usfans.com/product/2/I6K3wQLcBP_A8vzAh4uUiMAhm7Lf3SinnOQrBcPsHdEbp1paaBVkcFU?ref=TX9V9N",
    tag: "NIE",
    rating: 5
  },
  {
    name: "dior FW08 Mummy Boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$159.65",
    image: "https://img.alicdn.com/bao/uploaded/i3/2516659220/O1CN013www4B2Hyoertu4tj_!!2516659220.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D738039891395",
    linkUsfans: "https://usfans.com/product/2/0-VsepTTsbQyrN5TFlfI_Z6N8kzKQvoZ7U0D2mp9475i0n5WbXPalw?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "NEWROCK BOOTS",
    category: "Shoes",
    subcategory: "boots",
    price: "$71.51",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01Py12OJ20yUxIJvYZ9_!!2215076446918-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F815245647438.html",
    linkUsfans: "https://usfans.com/product/1/815245647438?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "rick owens megatooth boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$77.83",
    image: "https://img.alicdn.com/bao/uploaded/i4/783814701/O1CN01IcL3ji1kb6vbIAOVe_!!783814701.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D870384077937",
    linkUsfans: "https://usfans.com/product/2/7VRVl16vl5fwrGneOEb8Ld2M7BKKbUf9oj2pRGXdpyJOb07JZium3g?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "rick owens megatooth #2",
    category: "Shoes",
    subcategory: "boots",
    price: "$85.65",
    image: "https://img.alicdn.com/bao/uploaded/i3/3161356379/O1CN01uHZJ9d1wzdWwjcfjv_!!3161356379.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D873289734150",
    linkUsfans: "https://usfans.com/product/2/ejWPmwJXnbG12Qg9-O8unFXWOrxtfGLxYhUaGlAOQsps8kcf3fidDg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "margiela gats (white)",
    category: "Shoes",
    price: "$68.02",
    image: "https://i.pinimg.com/564x/e3/b1/e8/e3b1e8049bfc9f3894fd4d2e26b7902f.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fft%3Dt%26id%3D1081083290058",
    linkUsfans: "https://usfans.com/product/2/0wSsNVZRU1ga7R7zUfohAVurBAV4-W2KjRgDo5UuWKAmsH_S4j2tJWs?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "margiela gats (black)",
    category: "Shoes",
    price: "$68.02",
    image: "https://img.alicdn.com/bao/uploaded/i3/2223054845092/O1CN014BD6aiSkmjG2eHNi_!!2223054845092.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1083187792507",
    linkUsfans: "https://usfans.com/product/2/shQFRb-OQijWvNZRM8W7hTgcpWBl3FNCzhsPmo4ahGg6TNYu3PqQSFU?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "margiela gats (full black)",
    category: "Shoes",
    price: "$68.02",
    image: "https://img.alicdn.com/bao/uploaded/i1/2223054845092/O1CN01qJIUkUOWLjB1nX8G_!!2223054845092.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1082167341399",
    linkUsfans: "https://usfans.com/product/2/zHMQ7V1eUide67YiFkCCOkPU4JlRji2Mx58CogADPdiMOq4W58V025I?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "nike blazer off white",
    category: "Shoes",
    price: "$64.86",
    image: "https://si.geilicdn.com/open1733523732-1234478995-5c9800000193b35545fe0a8115b5_960_961.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7780529395",
    linkUsfans: "https://usfans.com/product/3/7780529395?ref=TX9V9N",
    tag: "WWTOP",
    rating: 5
  },
  {
    name: "peaceinwar haunted house jeans",
    category: "Pants",
    price: "$36.42",
    image: "https://si.geilicdn.com/wdseller1995625455-3031000001a094a5872e0a23b54f_4284_4287.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7850292615",
    linkUsfans: "https://usfans.com/product/3/7850292615?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "arcteryx beanie (budget)",
    category: "Belts",
    subcategory: "beanie",
    price: "$2.42",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01LTBFSG1h56TUw7aoL_!!2220907014225-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F985509354919.html",
    linkUsfans: "https://usfans.com/product/1/985509354919?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "Dior Homme 03ss Follow Me Clawmarks",
    category: "Pants",
    price: "$66.48",
    image: "./items/diorfollowmepants.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fe.tb.cn%2Fh.7ve1EpScs51kAz2%3Ftk%3DvmSmUlGujq8",
    linkUsfans: "https://usfans.com/product/2/CAEfM9TtRBVLa4_Yyh53dt41pvsNc9CMZYSKFQUXIjZABpMh8uf_OqE?ref=TX9V9N",
    tag: "DINI",
    rating: 5
  },
  {
    name: "ihatestars hoodie",
    category: "Hoodies",
    price: "$13.17",
    image: "https://si.geilicdn.com/wdseller1995625455-0bd90000019e15ebf1190a210247_3025_3026.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7763208968",
    linkUsfans: "https://usfans.com/product/3/7763208968?ref=TX9V9N",
    tag: "BEST / ALIEN",
    rating: 5
  },
  {
    name: "peaceinwar canada tee",
    category: "Tshirts",
    price: "$13.17",
    image: "https://si.geilicdn.com/wdseller1995625455-1e2f000001a095bef4330a240147_4284_4287.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7850400253",
    linkUsfans: "https://usfans.com/product/3/7850400253?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "BALENCIAGA BOXERS",
    category: "Underwear",
    price: "$6.49",
    image: "https://si.geilicdn.com/wdseller1553898455-412000000189e9f5c3d70a20e35c_1284_1257.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D6542818689",
    linkUsfans: "https://usfans.com/product/3/6542818689?ref=TX9V9N",
    rating: 5
  },
  {
    name: "OPIUM YVL BOXERS",
    category: "Underwear",
    price: "$4.99",
    image: "https://img.alicdn.com/bao/uploaded/i1/909482473/O1CN01iKLjf21U8gWmJTHGk_!!909482473.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D925823613689",
    linkUsfans: "https://usfans.com/product/2/pNIpYocnzsLpX7TLIXLhF0V5I4bgcSrCBwratifaoGSLBamDhkMsPw?ref=TX9V9N",
    rating: 5
  },
  {
    name: "CH SOCKS",
    category: "Underwear",
    price: "$1.82",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01u4Es3w24ucB3BdZHZ_!!2220566547451-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F978838664623.html",
    linkUsfans: "https://usfans.com/product/1/978838664623?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "ym diamond black jeans",
    category: "Pants",
    price: "$46.49",
    image: "https://si.geilicdn.com/wdseller2018810290-09190000019f4a6c2e2d0a23c1e0_1320_1760.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7807382794",
    linkUsfans: "https://usfans.com/product/3/7807382794?ref=TX9V9N",
    tag: "GODFATHER",
    rating: 5
  },
  {
    name: "exp5 multicolor hoodie",
    category: "Hoodies",
    price: "$39.66",
    image: "https://si.geilicdn.com/wdseller2018810290-4dd10000019fe1ee1f920a23b6ac_1320_1760.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7821433913",
    linkUsfans: "https://usfans.com/product/3/7821433913?ref=TX9V9N",
    tag: "GODFATHER",
    rating: 5
  },
  {
    name: "EXP5 WASHED TEE",
    category: "Tshirts",
    price: "$18.16",
    image: "https://si.geilicdn.com/wdseller2018810290-11400000019e49d12dc90a22d58f_1320_1760.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7772405728",
    linkUsfans: "https://usfans.com/product/3/7772405728?ref=TX9V9N",
    tag: "GODFATHER",
    rating: 5
  },
  {
    name: "stone island hoodies",
    category: "Hoodies",
    price: "$29.99",
    image: "https://si.geilicdn.com/pcitem1329468934-395d0000019961e360730a210256_2560_1920.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7630848358",
    linkUsfans: "https://usfans.com/product/3/7630848358?ref=TX9V9N",
    tag: "DREAMREMAKE",
    rating: 5
  },
  {
    name: "stone island sweaters",
    category: "Hoodies",
    price: "$36.66",
    image: "https://si.geilicdn.com/pcitem1329468934-0f5a0000019856021efe0a23057e-unadjust_962_764.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7627770471&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7627770471?ref=TX9V9N",
    tag: "DREAMREMAKE",
    rating: 5
  },
  {
    name: "stone island fleece hoodies",
    category: "Hoodies",
    price: "$36.66",
    image: "https://si.geilicdn.com/pcitem1329468934-31b50000019a5cd1a6b90a23038e_2560_2560.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7630909656&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7630909656?ref=TX9V9N",
    tag: "DREAMREMAKE",
    rating: 5
  },
  {
    name: "stone island soft shell jacket",
    category: "Jackets",
    price: "$43.32",
    image: "https://media.usfans.com/upload/ori/2026/10/09/102247/3197cf1e-2f17-421a-85d6-9de4801e5e4f.jpg?x-oss-process=image/auto-orient,1/watermark,image_d2F0ZXJtYXJrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSxQXzIw,g_ne,x_1,y_20",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7785789292&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7785789292?ref=TX9V9N",
    tag: "DREAMREMAKE",
    rating: 5
  },
  {
    name: "number nine fender hoodie (black)",
    category: "Hoodies",
    price: "$41.32",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01m2epc31CUyldAknO3_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D990517666261&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/14pYpw9dW2nfO78eKCIt6Ot_oreroF6tQMfzdQJcOJ-bknOmJJ7uUw?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "number nine striped jeans",
    category: "Pants",
    price: "$44.82",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01VbbXb3gWFZK1WPjS_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D903285937614&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/i42vFxO11aBXxjnFIUva-r2xKBXEYAm2M7vxME2-um-8q8adTgpk0A?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "CLOUDTILT",
    category: "Shoes",
    price: "$43.32",
    image: "https://si.geilicdn.com/pcitem901878883297-33af0000019faccb1f2e0a2396f4_1440_1440.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7817542998&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7817542998?ref=TX9V9N",
    tag: "T1",
    rating: 5
  },
  {
    name: "BAPESTA [LINK 2]",
    category: "Shoes",
    price: "$25",
    image: "https://si.geilicdn.com/pcitem902012928833-36490000019bc5f5d10f0a239846_1074_1074.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7622106470&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7622106470?ref=TX9V9N",
    tag: "C",
    rating: 5
  },
  {
    name: "AIR YEEZY 2",
    category: "Shoes",
    price: "$119.96",
    image: "./items/airyeezy2.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7334181985",
    linkUsfans: "https://usfans.com/product/3/7334181985?ref=TX9V9N",
    tag: "OWF",
    rating: 5
  },
  {
    name: "ASICS GEL KAHANA 8",
    category: "Shoes",
    price: "$28",
    image: "https://si.geilicdn.com/pcitem902045249308-2e670000019dae45836d0a8132bd_3024_3024.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7699697228&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7699697228?ref=TX9V9N",
    rating: 5
  },
  {
    name: "ASICS GEL 1130",
    category: "Shoes",
    price: "$29.66",
    image: "https://si.geilicdn.com/pcitem901870080011-5bdd0000019784c11aa00a239646_1440_1440.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7703922718&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7703922718?ref=TX9V9N",
    rating: 5
  },
  {
    name: "BALENCIAGA 10XL",
    category: "Shoes",
    price: "$61.28",
    image: "https://si.geilicdn.com/pcitem1710010242-44c1000001983716dd330a20e273_3072_3072.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7227681077&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7227681077?ref=TX9V9N",
    tag: "XA = BEST",
    rating: 5
  },
  {
    name: "BALENCIAGA STAPLER",
    category: "Shoes",
    price: "$62.93",
    image: "https://si.geilicdn.com/pcitem1710010242-3d5000000198370b0ad70a23037f_3072_3072.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7266112493&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7266112493?ref=TX9V9N",
    tag: "VG = BEST",
    rating: 5
  },
  {
    name: "NUMBERIS [BUDGET]",
    category: "Shoes",
    price: "$29.66",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN019j97uw1dCC9YpPJ55_!!2220059103699-0-cib.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F972250196381.html&affcode=archivee",
    linkUsfans: "https://usfans.com/product/1/972250196381?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "CP COMPANY GOOGLE JACKET",
    category: "Jackets",
    subcategory: "puffer",
    price: "$91.63",
    image: "./items/googlejacket.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7821447446",
    linkUsfans: "https://usfans.com/product/3/7821447446?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "gucci chateau marmont hoodie",
    category: "Hoodies",
    price: "$57.98",
    image: "https://img.alicdn.com/bao/uploaded/i4/2220863143615/O1CN01sgGbQzAMqYF3VX04_!!2220863143615.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1073540898333&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/mSt9SD2ecOWgU3iwu_868wdKrGl1fKNOurzuXqAxIxNJOQOdRyFfKes?ref=TX9V9N",
    tag: "lvcha made",
    rating: 5
  },
  {
    name: "maison margiela removable zip up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$54.82",
    image: "./items/mmrevomable.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1017193512465&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/LZwrojU2rx7t6JRm-gHk8aVo3GqYrgf0bq2T9YPOGvudgzbjTKI78aM?ref=TX9V9N",
    tag: "RICHBRO",
    rating: 5
  },
  {
    name: "revenge hoodie [budget]",
    category: "Hoodies",
    price: "$24.66",
    image: "https://img.alicdn.com/bao/uploaded/i4/2196894558/O1CN017jJZWi1jXc99YdSZv_!!2196894558.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D653778439915&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/btsy8KrhTgrg-ES_SmNUi_fzcOVtJ2wEOq6TD6dJEP3R1Yjm1t35Gg?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "denim tears hoodie",
    category: "Hoodies",
    price: "$49.65",
    image: "https://media.usfans.com/upload/ori/2026/10/08/192955/4b331f7f-7caf-4291-adbd-0f7189a4ff36.jpg?x-oss-process=image/auto-orient,1/watermark,image_d2F0ZXJtYXJrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSxQXzIw,g_ne,x_1,y_20",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1001952763181&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/3dDM9MCWgv6pCcRvZC0lNIU0Xmjr6EHd3Cd5UBzzK4WUGXPRMsoTakg?ref=TX9V9N",
    tag: "BEST / ANGELKING",
    rating: 5
  },
  {
    name: "denim tears sweatpants",
    category: "Pants",
    price: "$44.65",
    image: "./items/denimtearssweats.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1001967311797&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/QyoE3agZg2dzkY_P14gY3qVjdxVka5WHNJFs7UDOt8iD5AA8s4Pcf3A?ref=TX9V9N",
    tag: "BEST / ANGELKING",
    rating: 5
  },
  {
    name: "denim tears tee",
    category: "Tshirts",
    price: "$16.33",
    image: "https://media.usfans.com/2026/09/10/115241/91fc67ab-7dbe-48cc-b137-1ceecdee4d8c.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1002599406861&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/WkcDJEhJljmzyrxx3PioXpLok6kf1tMXkNc_CAsgYFfREY0tMd6DgFY?ref=TX9V9N",
    tag: "BEST / ANGELKING",
    rating: 5
  },
  {
    name: "denim tears shorts",
    category: "Shorts",
    price: "$28",
    image: "https://media.usfans.com/2026/08/28/145844/2a93bff6-8607-4fab-87ae-4e80fcd42573.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1004136388105&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/h4RETCvS9S2BJBRThLPUk54h4Ax0d1u8Sld-wL0RQDADbBV1T4wZYac?ref=TX9V9N",
    tag: "BEST / ANGELKING",
    rating: 5
  },
  {
    name: "ultralight washed longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$25",
    image: "https://si.geilicdn.com/wdseller2073272636-6a590000019e84ba4e210a8133cc_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7777773121&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7777773121?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "ultralight rainbow letters tee",
    category: "Tshirts",
    price: "$12.50",
    image: "https://si.geilicdn.com/wdseller2073272636-49980000019fb9c30e8f0a2394a4_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7816445873&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7816445873?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "deputy zip up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$30",
    image: "https://si.geilicdn.com/wdseller2073272636-28850000019fa2520c2b0a81347d_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7813268883&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7813268883?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "deputy script zip",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$36.66",
    image: "https://si.geilicdn.com/wdseller2073272636-328a0000019fdb22dff10a22d535_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7823700458&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7823700458?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "deputy red lips hoodie",
    category: "Hoodies",
    price: "$26.66",
    image: "./items/deputyredlips.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7812948869&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7812948869?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "mutimer ballet tee",
    category: "Tshirts",
    price: "$14.83",
    image: "https://si.geilicdn.com/wdseller2073272636-114d0000019f4d0841ea0a20e2c5_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7805019117&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7805019117?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "mutimer chair tee",
    category: "Tshirts",
    price: "$14.17",
    image: "https://si.geilicdn.com/wdseller2073272636-6cea0000019f38a5a6fa0a239646_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7804643178&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7804643178?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "vszn polo",
    category: "Tshirts",
    subcategory: "polo",
    price: "$18.16",
    image: "https://si.geilicdn.com/wdseller2088921286-5d43000001a06731892d0a23047e_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7844900143&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7844900143?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "vszn paparazzi tee",
    category: "Tshirts",
    price: "$14.17",
    image: "https://si.geilicdn.com/wdseller2088921286-7dfb0000019fb98cc1c20a2315ef_1280_1280.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7816391863&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7816391863?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "exp5 watch tee",
    category: "Tshirts",
    price: "$11.50",
    image: "https://si.geilicdn.com/pcitem2088921286-56f00000019fa882c3c90a23041a-unadjust_990_964.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7817202504&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7817202504?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "exp5 plaid button shirt",
    category: "Tshirts",
    price: "$14.17",
    image: "https://si.geilicdn.com/pcitem2088921286-33980000019fa87ea3310a23111a-unadjust_962_986.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7814186695&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7814186695?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "exp5 brick belt",
    category: "Belts",
    price: "$27.49",
    image: "https://si.geilicdn.com/pcitem2088921286-016f0000019fa889b5080a20e273-unadjust_822_838.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7814182847&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7814182847?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "reaven tears tee",
    category: "Tshirts",
    price: "$11.50",
    image: "https://si.geilicdn.com/pcitem2088921286-39b30000019fa88c4bc50a230115-unadjust_988_986.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7814060965&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7814060965?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "ESSENTIALS 25SS 24FW HOODIES",
    category: "Hoodies",
    price: "$23.66",
    image: "https://si.geilicdn.com/pcitem2077227601-64620000019ea75d97590a230115_900_1201.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784864283",
    linkUsfans: "https://usfans.com/product/3/7784864283?ref=TX9V9N",
    tag: "BEST / YISHAN",
    rating: 5
  },
  {
    name: "broken planet love u hoodie",
    category: "Hoodies",
    price: "$34.82",
    image: "https://si.geilicdn.com/wdseller211957776-21ba0000019f1ff12ce00a20e284_1204_1204.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop211957776.v.weidian.com%2Fitem.html%3FitemID%3D7801980342",
    linkUsfans: "https://usfans.com/product/3/7801980342?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "tech fleece 2025 shorts",
    category: "Shorts",
    price: "$33.16",
    image: "https://si.geilicdn.com/pcitem2065060864-15640000019f3d401ad90a23047e-unadjust_815_786.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7773108745",
    linkUsfans: "https://usfans.com/product/3/7773108745?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 26ss hoodie",
    category: "Hoodies",
    price: "$23.66",
    image: "https://si.geilicdn.com/pcitem2077227601-3a2f0000019fd6c177680a23037f_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7820251359",
    linkUsfans: "https://usfans.com/product/3/7820251359?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25SS polo Fleece",
    category: "Hoodies",
    price: "$23.66",
    image: "https://si.geilicdn.com/pcitem2077227601-4ecd0000019ea75dac110a20e7c7_900_1201.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784913809",
    linkUsfans: "https://usfans.com/product/3/7784913809?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 21ss hoodie",
    category: "Hoodies",
    price: "$21.16",
    image: "https://si.geilicdn.com/pcitem2077227601-4f080000019ea736500d0a8132bd_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787005238",
    linkUsfans: "https://usfans.com/product/3/7787005238?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25SP Hoodie metallic-logo",
    category: "Hoodies",
    price: "$23.66",
    image: "https://si.geilicdn.com/pcitem2077227601-7e900000019ea764500b0a2303ee_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784918723",
    linkUsfans: "https://usfans.com/product/3/7784918723?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 2021SS Union X FOG",
    category: "Hoodies",
    price: "$21.66",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN0143DFPB1qHJXvu18Te_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F942998213755.html",
    linkUsfans: "https://usfans.com/product/1/942998213755?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 24SS HOODIE",
    category: "Hoodies",
    price: "$23.66",
    image: "https://si.geilicdn.com/pcitem2077227601-5c350000019ea758ceb60a20e284_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784857079",
    linkUsfans: "https://usfans.com/product/3/7784857079?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 24SS Nylon Fleece Hoodie",
    category: "Hoodies",
    price: "$25.33",
    image: "https://si.geilicdn.com/pcitem2077227601-3b6f0000019ea75a06a30a231177_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784938201",
    linkUsfans: "https://usfans.com/product/3/7784938201?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 23SS HOODIE",
    category: "Hoodies",
    price: "$21.16",
    image: "https://si.geilicdn.com/pcitem2077227601-27220000019ea73349360a207569_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7782556961",
    linkUsfans: "https://usfans.com/product/3/7782556961?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 24SU HOODIE",
    category: "Hoodies",
    price: "$23.66",
    image: "https://si.geilicdn.com/pcitem2077227601-5c350000019ea758ceb60a20e284_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784857079",
    linkUsfans: "https://usfans.com/product/3/7784857079?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 23SS Black Core Collection Hoodie",
    category: "Hoodies",
    price: "$20.33",
    image: "https://si.geilicdn.com/pcitem2077227601-761f0000019ea7669ecd0a23037f_1600_2400.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7788510204",
    linkUsfans: "https://usfans.com/product/3/7788510204?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 2021SS Core HOODIE",
    category: "Hoodies",
    price: "$21.16",
    image: "https://si.geilicdn.com/pcitem2077227601-43b00000019ea73cefcd0a81347d_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787068248",
    linkUsfans: "https://usfans.com/product/3/7787068248?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 25SS 24FW Hoodie",
    category: "Hoodies",
    price: "$23.66",
    image: "https://si.geilicdn.com/pcitem2077227601-2e750000019ea75d99290a20e672_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784864283",
    linkUsfans: "https://usfans.com/product/3/7784864283?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 24FW-State Hoodie",
    category: "Hoodies",
    price: "$27",
    image: "https://si.geilicdn.com/pcitem2077227601-586d0000019ea755a8e80a210256_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7786664123",
    linkUsfans: "https://usfans.com/product/3/7786664123?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 22SS-Hoodie",
    category: "Hoodies",
    price: "$21.16",
    image: "https://si.geilicdn.com/pcitem2077227601-0be90000019ea25cfaa00a8133cc-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7781917165",
    linkUsfans: "https://usfans.com/product/3/7781917165?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 19SS HOODIE",
    category: "Hoodies",
    price: "$21.16",
    image: "https://si.geilicdn.com/pcitem2077227601-12920000019eb65023540a811411_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7786984630",
    linkUsfans: "https://usfans.com/product/3/7786984630?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 20SS hoodie",
    category: "Hoodies",
    price: "$21.16",
    image: "https://si.geilicdn.com/pcitem2077227601-48f90000019ea73ace870a2396f4_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787054196",
    linkUsfans: "https://usfans.com/product/3/7787054196?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25ss zip hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$25.33",
    image: "https://si.geilicdn.com/pcitem2077227601-0b640000019ea75c97c50a2394a4_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784819553",
    linkUsfans: "https://usfans.com/product/3/7784819553?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23fw hoodie",
    category: "Hoodies",
    price: "$23.66",
    image: "https://si.geilicdn.com/pcitem2077227601-7ad90000019ea76890930a8133cc_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7782631851",
    linkUsfans: "https://usfans.com/product/3/7782631851?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 26SS SWEATPANTS",
    category: "Pants",
    price: "$20.33",
    image: "https://si.geilicdn.com/pcitem2077227601-359e0000019fd6c1cbfb0a81347d_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7820035529",
    linkUsfans: "https://usfans.com/product/3/7820035529?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25ss nba sweatpants",
    category: "Pants",
    price: "$22.50",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01pIsm3428s6WFpS5ni_!!2216476787987-0-cib.jpg?__r__=1779345936445",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1067489366757.html",
    linkUsfans: "https://usfans.com/product/1/1067489366757?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials sp25 metalic logo sweatpants",
    category: "Pants",
    price: "$20.33",
    image: "https://si.geilicdn.com/pcitem2077227601-38220000019ea7648d3f0a20e672_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7788009804",
    linkUsfans: "https://usfans.com/product/3/7788009804?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 19SS-PatchPants",
    category: "Pants",
    price: "$21.66",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01gX2Tfh1qHJXvepbYU_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F942388634734.html",
    linkUsfans: "https://usfans.com/product/1/942388634734?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22SS-Sweatpants",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-117c0000019f02e918090a239646-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7798571124",
    linkUsfans: "https://usfans.com/product/3/7798571124?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24ss sweatpants",
    category: "Pants",
    price: "$20.33",
    image: "https://si.geilicdn.com/pcitem2077227601-0beb0000019ea75a11830a21146b_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787870792",
    linkUsfans: "https://usfans.com/product/3/7787870792?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 21SS CORE SWEATPANTS",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-44300000019ea73cf2fd0a8133cc_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787068248",
    linkUsfans: "https://usfans.com/product/3/7787068248?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24FW25SS Sweatpants",
    category: "Pants",
    price: "$20.33",
    image: "https://si.geilicdn.com/pcitem2077227601-6de90000019ea75da4010a23038e_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784901987",
    linkUsfans: "https://usfans.com/product/3/7784901987?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ESSENTIALS 24FW SWEATPANTS",
    category: "Pants",
    price: "$22.83",
    image: "https://si.geilicdn.com/pcitem2077227601-59770000019ea755ba210a230115_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7786622713",
    linkUsfans: "https://usfans.com/product/3/7786622713?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22SS SWEATPANTS",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-4d510000019ea6ce83120a210256-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784894562",
    linkUsfans: "https://usfans.com/product/3/7784894562?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23ss sweatpants",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-311c0000019ea733838b0a20e284_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7785505514",
    linkUsfans: "https://usfans.com/product/3/7785505514?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 20ss sweatpants",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-43ad0000019ea73c3f610a23047e_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784018833",
    linkUsfans: "https://usfans.com/product/3/7784018833?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 21SS SWEATPANTS",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-5f140000019eb69960900a22d1a4_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784072251",
    linkUsfans: "https://usfans.com/product/3/7784072251?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22FW SWEATPANTS",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-1b220000019ea7320c280a20e7c7_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784867592",
    linkUsfans: "https://usfans.com/product/3/7784867592?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 1977 sweatpants",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-58d20000019ea6d146a70a23047e_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784937260",
    linkUsfans: "https://usfans.com/product/3/7784937260?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22SS relaxed pants",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-5d360000019ea6ce93b60a2396f4_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7781925577",
    linkUsfans: "https://usfans.com/product/3/7781925577?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25AS sweatpants",
    category: "Pants",
    price: "$20.33",
    image: "https://si.geilicdn.com/pcitem2077227601-3ee80000019ea75c8b4f0a231177_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784839271",
    linkUsfans: "https://usfans.com/product/3/7784839271?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23fw sweatpants CLOUD",
    category: "Pants",
    price: "$20.33",
    image: "https://si.geilicdn.com/pcitem2077227601-7efb0000019ea76899d60a22d535_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7785633754",
    linkUsfans: "https://usfans.com/product/3/7785633754?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22SS-1977Sweatpants",
    category: "Pants",
    price: "$17.83",
    image: "https://si.geilicdn.com/pcitem2077227601-4fb80000019ea6d13ba40a20e284_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784958888",
    linkUsfans: "https://usfans.com/product/3/7784958888?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 26ss tee",
    category: "Tshirts",
    price: "$11.67",
    image: "https://si.geilicdn.com/pcitem2077227601-2e350000019fd6c10e490a230115_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7820271157",
    linkUsfans: "https://usfans.com/product/3/7820271157?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials nba tee",
    category: "Tshirts",
    price: "$13.33",
    image: "https://si.geilicdn.com/pcitem2077227601-698e0000019ecfbe79cf0a23038e_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7786619699",
    linkUsfans: "https://usfans.com/product/3/7786619699?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23fw v-neck",
    category: "Tshirts",
    price: "$14.67",
    image: "https://si.geilicdn.com/pcitem2077227601-7b710000019ea768f2690a23047e_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7785624274",
    linkUsfans: "https://usfans.com/product/3/7785624274?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25sp metalic tee",
    category: "Tshirts",
    price: "$11.67",
    image: "https://si.geilicdn.com/pcitem2077227601-7bfb0000019ea76406250a2396f4_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7788003972",
    linkUsfans: "https://usfans.com/product/3/7788003972?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 21ss union x fog tee",
    category: "Tshirts",
    price: "$10.83",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01jCHNdW1qHJXtoATFA_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F943525752959.html",
    linkUsfans: "https://usfans.com/product/1/943525752959?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 2019 fg tee",
    category: "Tshirts",
    price: "$10.83",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01aEsPkY1qHJXujwvAc_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F942999205665.html",
    linkUsfans: "https://usfans.com/product/1/942999205665?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 19ss tee",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-5ea30000019eb6573f990a8132bd_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7786947158",
    linkUsfans: "https://usfans.com/product/3/7786947158?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24SU tee",
    category: "Tshirts",
    price: "$16.33",
    image: "https://si.geilicdn.com/pcitem2077227601-52970000019ea758b4780a207569_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787892888",
    linkUsfans: "https://usfans.com/product/3/7787892888?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24SU BASIC TEE",
    category: "Tshirts",
    price: "$8.83",
    image: "https://si.geilicdn.com/pcitem2077227601-31ff0000019f02de6f9f0a8132bd_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7795616339",
    linkUsfans: "https://usfans.com/product/3/7795616339?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22SS tee",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-282a0000019f02e8ff300a23038e-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7798614534",
    linkUsfans: "https://usfans.com/product/3/7798614534?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23SS tee",
    category: "Tshirts",
    price: "$11.67",
    image: "https://si.geilicdn.com/pcitem2077227601-7c9c0000019ea766aa460a22d535_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7785464783",
    linkUsfans: "https://usfans.com/product/3/7785464783?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25AS tee",
    category: "Tshirts",
    price: "$11.67",
    image: "https://si.geilicdn.com/pcitem2077227601-5e110000019ea75c72f60a23057e_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784825319",
    linkUsfans: "https://usfans.com/product/3/7784825319?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25SS 24FW TEE",
    category: "Tshirts",
    price: "$11.67",
    image: "https://si.geilicdn.com/pcitem2077227601-5fd00000019ea75d8ae20a23057e_900_1201.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787811388",
    linkUsfans: "https://usfans.com/product/3/7787811388?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24SS HEAVY TEE",
    category: "Tshirts",
    price: "$16.33",
    image: "https://si.geilicdn.com/pcitem2077227601-5c590000019ea758ad120a210256_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787892888",
    linkUsfans: "https://usfans.com/product/3/7787892888?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 2022SS TEE",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-4b980000019ea6ccebd50a20e284-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7781940983",
    linkUsfans: "https://usfans.com/product/3/7781940983?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23SS TEE",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-391c0000019ea73350650a81347d_3024_3024.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7785594188",
    linkUsfans: "https://usfans.com/product/3/7785594188?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22fw tee",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-2f3f0000019ea731d9c60a20e284_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7782014471",
    linkUsfans: "https://usfans.com/product/3/7782014471?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22fw big logo",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-26260000019ea731db440a20e273-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7785275738",
    linkUsfans: "https://usfans.com/product/3/7785275738?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24ss tee",
    category: "Tshirts",
    price: "$11.67",
    image: "https://si.geilicdn.com/pcitem2077227601-6c010000019ea758aad30a2396f4_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787823514",
    linkUsfans: "https://usfans.com/product/3/7787823514?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24fw tee",
    category: "Tshirts",
    price: "$12.50",
    image: "https://si.geilicdn.com/pcitem2077227601-5adb0000019ea75070930a8133cc_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7786650313",
    linkUsfans: "https://usfans.com/product/3/7786650313?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 20ss tee",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-2fb60000019ea73a9bd10a20e273_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787008250",
    linkUsfans: "https://usfans.com/product/3/7787008250?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23fw cloud tee",
    category: "Tshirts",
    price: "$11.67",
    image: "https://si.geilicdn.com/pcitem2077227601-785b0000019ea76867860a23037f_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7782578615",
    linkUsfans: "https://usfans.com/product/3/7782578615?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 1977 2022ss tee",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-115a0000019ea6cea00d0a22d1a4-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7782027827",
    linkUsfans: "https://usfans.com/product/3/7782027827?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 21ss tee",
    category: "Tshirts",
    price: "$10.50",
    image: "https://si.geilicdn.com/pcitem2077227601-2fb60000019ea73a9bd10a20e273_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787008250",
    linkUsfans: "https://usfans.com/product/3/7787008250?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 26ss shorts",
    category: "Shorts",
    price: "$13",
    image: "https://si.geilicdn.com/pcitem2077227601-2ff00000019fd6c228640a230115_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7820283099",
    linkUsfans: "https://usfans.com/product/3/7820283099?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 1977 terry shorts",
    category: "Shorts",
    price: "$12.17",
    image: "https://si.geilicdn.com/pcitem2077227601-2d6d0000019ea73ab5650a2102c5_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7810515984",
    linkUsfans: "https://usfans.com/product/3/7810515984?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25sp metalic shorts",
    category: "Shorts",
    price: "$13",
    image: "https://si.geilicdn.com/pcitem2077227601-30590000019ea76423f80a22d1a4_3000_4652.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7787994136",
    linkUsfans: "https://usfans.com/product/3/7787994136?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24ss running shorts",
    category: "Shorts",
    price: "$13",
    image: "https://si.geilicdn.com/pcitem2077227601-75fd0000019ea758c4880a23041a_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784885093",
    linkUsfans: "https://usfans.com/product/3/7784885093?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 2022ss shorts",
    category: "Shorts",
    price: "$12.17",
    image: "https://si.geilicdn.com/pcitem2077227601-3d7c0000019f02e907c60a8132bd-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7795582799",
    linkUsfans: "https://usfans.com/product/3/7795582799?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 25as shorts",
    category: "Shorts",
    price: "$13",
    image: "https://si.geilicdn.com/pcitem2077227601-259e0000019ea75c79e00a22d1a4_2362_2362.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784876693",
    linkUsfans: "https://usfans.com/product/3/7784876693?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22fw shorts",
    category: "Shorts",
    price: "$12.17",
    image: "https://si.geilicdn.com/pcitem2077227601-05290000019ea731eb020a811411-unadjust_800_800.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7781976637",
    linkUsfans: "https://usfans.com/product/3/7781976637?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24fw shorts",
    category: "Shorts",
    price: "$15.50",
    image: "https://si.geilicdn.com/pcitem2077227601-5a500000019ea75084230a81347d_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7789575248",
    linkUsfans: "https://usfans.com/product/3/7789575248?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 21ss union x fog shorts",
    category: "Shorts",
    price: "$15",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01KcFHnS1qHJXwOoNNQ_!!2219381645470-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F943563992413.html",
    linkUsfans: "https://usfans.com/product/1/943563992413?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 22ss shorts",
    category: "Shorts",
    price: "$12.17",
    image: "https://si.geilicdn.com/pcitem2077227601-113a0000019ea6ce7d670a22d1a4_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784932792",
    linkUsfans: "https://usfans.com/product/3/7784932792?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23ss shorts",
    category: "Shorts",
    price: "$12.17",
    image: "https://si.geilicdn.com/pcitem2077227601-02af0000019ea7337b060a2304aa_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7785601876",
    linkUsfans: "https://usfans.com/product/3/7785601876?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 20ss shorts",
    category: "Shorts",
    price: "$12.17",
    image: "https://si.geilicdn.com/pcitem2077227601-2d6d0000019ea73ab5650a2102c5_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784014935",
    linkUsfans: "https://usfans.com/product/3/7784014935?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24ss shorts",
    category: "Shorts",
    price: "$13",
    image: "https://si.geilicdn.com/pcitem2077227601-32c60000019ea758bd0b0a20e2c5_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784938117",
    linkUsfans: "https://usfans.com/product/3/7784938117?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 23fw cloud shorts",
    category: "Shorts",
    price: "$13",
    image: "https://si.geilicdn.com/pcitem2077227601-01d30000019ea76876b90a2396f4_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7782610173",
    linkUsfans: "https://usfans.com/product/3/7782610173?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 2021ss shorts",
    category: "Shorts",
    price: "$12.17",
    image: "https://si.geilicdn.com/pcitem2077227601-33e40000019ea73639e70a20e284_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784009299",
    linkUsfans: "https://usfans.com/product/3/7784009299?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "essentials 24su running shorts",
    category: "Shorts",
    price: "$13",
    image: "https://si.geilicdn.com/pcitem2077227601-75fd0000019ea758c4880a23041a_800_800.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784885093",
    linkUsfans: "https://usfans.com/product/3/7784885093?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "celine fantasies crewneck",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$49.82",
    image: "https://si.geilicdn.com/wdseller1944549967-20c1000001a0d3acf6020a23b6ac_1290_1606.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7862468530",
    linkUsfans: "https://usfans.com/product/3/7862468530?ref=TX9V9N",
    tag: "?",
    rating: 5
  },
  {
    name: "hysteric glamour stoner hoodie",
    category: "Hoodies",
    price: "$49.65",
    image: "https://img.alicdn.com/bao/uploaded/i4/2222150862801/O1CN01cHDrJO8okAC1WPjS_!!2222150862801.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1075542814122",
    linkUsfans: "https://usfans.com/product/2/PhQngyLQkALOUPZObYYeMORL5NUFJgXHaazEUj0Fo-U4Cwp6rPyUlkA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "nofaith sun faded jeans",
    category: "Pants",
    price: "$39.82",
    image: "./items/nfssun.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1011512349028",
    linkUsfans: "https://usfans.com/product/2/In_CH5Kpl8VUsb5Vjshy_BBDBIwQURdDoZNl2bvMKR6i7gZE-ctQIKc?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "mm6 belt [budget]",
    category: "Belts",
    price: "$2.15",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01Q1ZHN91f7jPVuBZCe_!!2217492963960-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F833218047485.html",
    linkUsfans: "https://usfans.com/product/1/833218047485?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "hysteric glamour snake tee",
    category: "Tshirts",
    price: "$29.83",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN01Syi3Cd1RR3eB3VtxJ~crop,0,0,1280,1706~_!!2126072107.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1047234629527",
    linkUsfans: "https://usfans.com/product/2/ywrKTBtZt6j7Pqo9CgtC1zHrFYYkOCbL98EUpweoJTM6KNv9ARhiZ9w?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "lgb shorts",
    category: "Shorts",
    price: "$26.49",
    image: "https://img.alicdn.com/bao/uploaded/i3/2212554637278/O1CN01bQ3TxX23dNhs6hPrO_!!2212554637278.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1051106981587",
    linkUsfans: "https://usfans.com/product/2/hCaIE8Wa3zBTN35cakfFVc9H1RnTEJ8DHy4ssIOZ8wCNCL660VDJGcM?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "givenchy tee [budget]",
    category: "Tshirts",
    price: "$13",
    image: "https://img.alicdn.com/bao/uploaded/i1/1055132907/O1CN01m3Lsrb1XLSK69Ouyg_!!1055132907.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D803346454328",
    linkUsfans: "https://usfans.com/product/2/9HbQ0MfdeIun2QLaRsQxJ0OtQsmWqkTJren2lsl1gZKirGQypoTvug?ref=TX9V9N",
    tag: "[BUDGT]",
    rating: 5
  },
  {
    name: "peaceinwar \"light backpack\"",
    category: "Belts",
    subcategory: "backpacks",
    price: "$31.49",
    image: "https://si.geilicdn.com/wdseller1995625455-7f8c000001a12452e1fb0a23012d_1320_1760.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7869926703",
    linkUsfans: "https://usfans.com/product/3/7869926703?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peacinwar arsenal polo",
    category: "Tshirts",
    subcategory: "polo",
    price: "$19.89",
    image: "https://si.geilicdn.com/wdseller1995625455-4ec9000001a080cbdc1d0a23010f_4284_4284.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7848082749",
    linkUsfans: "https://usfans.com/product/3/7848082749?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar nwo tee",
    category: "Tshirts",
    price: "$13.17",
    image: "https://si.geilicdn.com/wdseller1995625455-30850000019ffa6b4e8b0a23b5fa_4284_4287.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7830707426",
    linkUsfans: "https://usfans.com/product/3/7830707426?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar little danmu te",
    category: "Tshirts",
    price: "$17.50",
    image: "https://si.geilicdn.com/wdseller1995625455-78430000019f654edea10a2102b1_3025_3026.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7807155889",
    linkUsfans: "https://usfans.com/product/3/7807155889?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar hand painted war te",
    category: "Tshirts",
    price: "$14.17",
    image: "https://si.geilicdn.com/wdseller1995625455-497a0000019f655082560a23c1e0_3025_3026.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7807122441",
    linkUsfans: "https://usfans.com/product/3/7807122441?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar hypebeast windbreaker",
    category: "Jackets",
    subcategory: "windbreaker",
    price: "$39.82",
    image: "https://si.geilicdn.com/wdseller1995625455-24f4000001a0b9148ace0a23b54f_1320_1760.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7854865279",
    linkUsfans: "https://usfans.com/product/3/7854865279?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar pocket war hoodie",
    category: "Hoodies",
    price: "$34.82",
    image: "https://si.geilicdn.com/wdseller1995625455-345a000001a04249700c0a23b4f4_4284_4287.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7842151478",
    linkUsfans: "https://usfans.com/product/3/7842151478?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar blossom hoodie",
    category: "Hoodies",
    price: "$34.82",
    image: "https://si.geilicdn.com/wdseller1995625455-5658000001a02895f4c50a23010f_4284_4287.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7838033888",
    linkUsfans: "https://usfans.com/product/3/7838033888?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar international hoodie",
    category: "Hoodies",
    price: "$39.82",
    image: "https://si.geilicdn.com/wdseller1995625455-20700000019f65534fdc0a23c191_3025_3026.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7810083176",
    linkUsfans: "https://usfans.com/product/3/7810083176?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar nuke sweatpants",
    category: "Pants",
    price: "$38.16",
    image: "https://si.geilicdn.com/wdseller1995625455-352a000001a0289431ed0a23138d_4284_4287.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7838075772",
    linkUsfans: "https://usfans.com/product/3/7838075772?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar canada sweatpants",
    category: "Pants",
    price: "$36.49",
    image: "https://si.geilicdn.com/wdseller1995625455-7605000001a0289836330a23b5fa_4284_4287.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7837965018",
    linkUsfans: "https://usfans.com/product/3/7837965018?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "bape tshirt (a lot of cw)",
    category: "Tshirts",
    price: "$7.51",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01iDsZUU1zbJHzkwHeU_!!2217703186732-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F817960081214.html",
    linkUsfans: "https://usfans.com/product/1/817960081214?ref=TX9V9N",
    tag: "budget",
    rating: 5
  },
  {
    name: "cdg play tee [budget]",
    category: "Tshirts",
    price: "$3.51",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01FDAlK31YhjK14jYog_!!2215788503091-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F780676363975.html",
    linkUsfans: "https://usfans.com/product/1/780676363975?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "number nine double skull (black)",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$43.11",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01lYw0zR1CUykZ1dtPe_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D967077938389",
    linkUsfans: "https://usfans.com/product/2/geSbzF9OBa0U5eyku9U5QGFcm2Ga4fsJRiG37L_ApPO5LBK5bbA6bA?ref=TX9V9N",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "ISABEL MARANT",
    category: "Shoes",
    price: "$71.73",
    image: "https://si.geilicdn.com/pcitem902087794413-4786000001a07848e9bc0a20e672_1440_1920.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7847045635",
    linkUsfans: "https://usfans.com/product/3/7847045635?ref=TX9V9N",
    tag: "GZ",
    rating: 5
  },
  {
    name: "undercover card tee",
    category: "Tshirts",
    price: "$16.54",
    image: "https://si.geilicdn.com/wdseller1744067351-50240000019f98e6b1990a20e273_1180_1572.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7812736781",
    linkUsfans: "https://usfans.com/product/3/7812736781?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "jellycat pendant",
    category: "Belts",
    price: "$2.33",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01YB9JxY1yl6Hb5ZGu9_!!2221368666618-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1016947587881.html",
    linkUsfans: "https://usfans.com/product/1/1016947587881?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "tom ford sunglasses",
    category: "Belts",
    subcategory: "glasses",
    price: "$9.36",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN011rinaB22jVJqJ6zg2_!!2217896487156-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F950518363279.html",
    linkUsfans: "https://usfans.com/product/1/950518363279?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "stone island phone case",
    category: "Belts",
    price: "$0.50",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01w8XikE2AnBLXI61gR_!!2218570258247-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F837404564540.html",
    linkUsfans: "https://usfans.com/product/1/837404564540?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "RIMOWA PHONE CASE",
    category: "Belts",
    price: "$9.02",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01oXl1lr233CNl2ejWx_!!2220920547199-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F995353028712.html",
    linkUsfans: "https://usfans.com/product/1/995353028712?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "nocta phone case",
    category: "Belts",
    price: "$0.59",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01HktNig1ui7Dn74Z4f_!!2218874636070-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F992186045488.html",
    linkUsfans: "https://usfans.com/product/1/992186045488?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "tnf phone case",
    category: "Belts",
    price: "$0.59",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01IEjcS41IEqJ5jVvOI_!!2215151140862-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F746209479716.html",
    linkUsfans: "https://usfans.com/product/1/746209479716?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "chrome hearts phone case",
    category: "Belts",
    price: "$1.31",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01VnUaFg1KLN40gqJwi_!!3585621147-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F614731778970.html",
    linkUsfans: "https://usfans.com/product/1/614731778970?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "rimowa phone case (2)",
    category: "Belts",
    price: "$2.21",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01ITlp3f1UjKJ35m7IX_!!2219977232553-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1061493283690.html",
    linkUsfans: "https://usfans.com/product/1/1061493283690?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ch trouser chain",
    category: "Belts",
    price: "$1.09",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN0111LVOD1pSTUl5fnwn_!!2217812975359-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F822249396308.html",
    linkUsfans: "https://usfans.com/product/1/822249396308?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "JOJO SCARF",
    category: "Belts",
    price: "$5.01",
    image: "https://img.alicdn.com/bao/uploaded/i3/3624541446/O1CN01monT6P1MYJbeC4gsJ_!!3624541446.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D603882869568&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/znmnGbQiLh-0arzJbJVWn0qQprbvoRJw5pOq9OWXAeHQOUMJV16MNA?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "vetements mtb zip up",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$71.65",
    image: "https://img.alicdn.com/bao/uploaded/i2/3822597683/O1CN01vRdBDb26cs1uuck87_!!3822597683.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D864277272767&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/gcUXFOSsfKM98SY38AEwedDUrDNUQj28zJ8zqjRS32nL6pq141TcqA?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Alurehope tee",
    category: "Tshirts",
    price: "$14.88",
    image: "https://si.geilicdn.com/wdseller211957776-0d7c000001a13adb1bec0a23041a_1182_1182.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7875851420&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7875851420?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ihatestars x idle time tee",
    category: "Tshirts",
    price: "$11.53",
    image: "https://si.geilicdn.com/wdseller1995625455-2614000001a12f0b73680a23012d_4284_4287.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7874606494&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7874606494?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar battlefield thermal",
    category: "Tshirts",
    price: "$23.23",
    image: "https://si.geilicdn.com/wdseller1995625455-1cd1000001a0d2a239900a23012d_4284_4287.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7862431058&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7862431058?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar windbreaker",
    category: "Jackets",
    subcategory: "windbreaker",
    price: "$39.94",
    image: "https://si.geilicdn.com/wdseller1995625455-24f4000001a0b9148ace0a23b54f_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7854865279&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7854865279?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "greer street sweats",
    category: "Pants",
    price: "$34.93",
    image: "https://si.geilicdn.com/wdseller1995625455-371b000001a0b91713910a20e273_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7858027604&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7858027604?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "alurehope uk longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$19.89",
    image: "https://si.geilicdn.com/pcitem2023274866-5d34000001a0681168420a2394a4_3024_3024.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7845018975&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7845018975?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "HCW Jeans",
    category: "Pants",
    price: "$36.60",
    image: "https://si.geilicdn.com/wdseller1995625455-58db0000019f1d0e6c4a0a23c286_2560_3413.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7798619341&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7798619341?ref=TX9V9N",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "ihatestars windbreaker",
    category: "Jackets",
    subcategory: "windbreaker",
    price: "$49.97",
    image: "https://si.geilicdn.com/wdseller1995625455-4435000001a01e00fd140a2302e6_4284_4284.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7832629193&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7832629193?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$31.59",
    image: "https://si.geilicdn.com/wdseller1995625455-21a3000001a014197fd60a2304a0_4284_4287.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7830779533&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7830779533?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ihatestars Jeans",
    category: "Pants",
    price: "$38.27",
    image: "https://si.geilicdn.com/wdseller1995625455-3f8d000001a014181d000a23b5fa_4283_4283.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7830808379&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7830808379?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar solider Sweats",
    category: "Pants",
    price: "$38.27",
    image: "https://si.geilicdn.com/wdseller1995625455-1eda000001a004a0746b0a23c1e0_2560_3413.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7832111866&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7832111866?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar world flags tee",
    category: "Tshirts",
    price: "$14.21",
    image: "https://si.geilicdn.com/wdseller1995625455-693e0000019ffa69dc380a2301af_4284_4287.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7827790681&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7827790681?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "idle time resist tee",
    category: "Tshirts",
    price: "$14.88",
    image: "https://si.geilicdn.com/wdseller1995625455-67c40000019ffa67db050a23c191_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7830733056&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7830733056?ref=TX9V9N",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "idle time rainbow skull tee",
    category: "Tshirts",
    price: "$14.88",
    image: "https://si.geilicdn.com/wdseller1995625455-65710000019ffa66f5640a240147_4284_4287.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7830752824&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7830752824?ref=TX9V9N",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "droland miller polo",
    category: "Tshirts",
    subcategory: "polo",
    price: "$30.92",
    image: "https://si.geilicdn.com/wdseller1995625455-04dd0000019ffa6569640a23b4f4_4275_4278.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7830679242&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7830679242?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "forgetraven thermal",
    category: "Tshirts",
    price: "$15.88",
    image: "https://media.usfans.com/2026/10/16/142145/5052107a-f060-4f3b-8f04-c218975e3dfc.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7805196871&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7805196871?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "peaceinwar sketch hoodie",
    category: "Hoodies",
    price: "$38.27",
    image: "https://si.geilicdn.com/wdseller1995625455-22760000019f40fc166b0a2303ea_3019_3021.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7806106126&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7806106126?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Vescartes Windbreaker",
    category: "Jackets",
    subcategory: "windbreaker",
    price: "$63.34",
    image: "https://si.geilicdn.com/wdseller1995625455-32f10000019f40c68b130a23c1e0_3025_3026.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7803034749&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7803034749?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "fyrewrld knit",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$43.11",
    image: "https://img.alicdn.com/bao/uploaded/i1/3324545123/O1CN01REXA1hFC2vG2b8G8_!!3324545123.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1056576222628&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/Qys_RWdBup_tmrbuqHsLsapAyoU3JJb8s5w3nSlVTwOVQMVdGr9go_c?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "fyrewrld blank tee",
    category: "Tshirts",
    price: "$17.13",
    image: "https://img.alicdn.com/bao/uploaded/i4/3324545123/O1CN01IoDKQa1niOBqBuQXv_!!3324545123.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055089915783&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/4RNhJUfzznpD3TdDsi7MP9aFYm9C5pW9ZvW-UOK-djW2Q_i1bTEHrKg?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "fyrewrld tank top",
    category: "Tshirts",
    price: "$13.88",
    image: "https://img.alicdn.com/bao/uploaded/i2/3324545123/O1CN01a4reoS1niOCaoQp5a_!!3324545123.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1069789755322&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/8BGfMsCcDzDv4nHlbApeAzqeKss7UN6SHfVBJoa-3ZEPWNa52PQgRFE?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "fyrewrld polo",
    category: "Tshirts",
    subcategory: "polo",
    price: "$19",
    image: "https://img.alicdn.com/bao/uploaded/i1/3324545123/O1CN01LmBMyzMRYaK2b8G8_!!3324545123.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1068335387756&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/Ff7dC-_f8xUzq2mjqSEGjkLHGxgFKg5xIPw5K2VmqSXkfwNPXl4teCk?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "AMIRI FLANNEL",
    category: "Tshirts",
    subcategory: "t-shirts",
    price: "$33.24",
    image: "./items/amiriflannel.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7451355584&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7451355584?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "supreme knit",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$21.71",
    image: "https://media.usfans.com/2026/10/21/140717/1ca8610f-9fdd-4489-9f7a-542e0656ff07.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7867101238&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7867101238?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Saint Laurent Knit",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$36.74",
    image: "./items/slnk.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7867155072&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7867155072?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ERD Ballroom Dance Knit",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$32.63",
    image: "https://img.alicdn.com/imgextra/i3/3983273761/O1CN01JXxdLV1deai9ZIPVJ_!!3983273761.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D998687457104&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/47kHNUMITUqU8fwbEzOlyNaUbvrynYOWdl2vJHTGJXffgtvlAnWKZg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "osamason beanie",
    category: "Belts",
    subcategory: "beanie",
    price: "$11.71",
    image: "https://img.alicdn.com/bao/uploaded/i2/2215791284194/O1CN017hG0lc2ArsJ4ZFCM_!!2215791284194.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1083581207267&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/-G53HwB6hUXF7C5gHinneBrJ-QfEyXTlEucEmAUNHO2lb2q-aQ1qto8?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "MCM BELT",
    category: "Belts",
    subcategory: "belts",
    price: "$36.74",
    image: "https://si.geilicdn.com/weidian1860614617-52c800000197e7c4304f0a231177_1512_2016.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7840584569&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7840584569?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "montblanc belt",
    category: "Belts",
    subcategory: "belts",
    price: "$37.58",
    image: "https://si.geilicdn.com/weidian1860614617-4c21000001906cd7d91c0a2396f4_1074_1074.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7841005349&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7841005349?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "celine leopard belt",
    category: "Belts",
    subcategory: "belts",
    price: "$18.57",
    image: "https://img.alicdn.com/bao/uploaded/i4/3575082995/O1CN01tfHwZU1XzlMHT20Gc_!!3575082995.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1054144601407&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/cb8rC6jldkmR3MHcGwss6fO39T-uCq2yH4KViK77aCTjU2oquNkAVXs?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "fyrewrld pearl belt",
    category: "Belts",
    subcategory: "belts",
    price: "$35.91",
    image: "https://si.geilicdn.com/pcitem1914636722-5181000001a067d613f00a2304aa-unadjust_1280_1280.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7806712962&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7806712962?ref=TX9V9N",
    tag: "FYREWRLD",
    rating: 5
  },
  {
    name: "Davril Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$38.05",
    image: "https://img.alicdn.com/bao/uploaded/i2/2218079599398/O1CN01LkLS8R2JILNcFLipM_!!2218079599398.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1066457238811&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/muRrpOn_ATbtHIxhDVtRxl5g3U4OcOvzUA6nvUkUJlafbQftfaTPCSQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "davril deerskin belt",
    category: "Belts",
    subcategory: "belts",
    price: "$37.57",
    image: "https://img.alicdn.com/bao/uploaded/i3/2218079599398/O1CN01vu0SQ62JILNbyRIGv_!!2218079599398.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1065637471263&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/kweiH_fl9blM2OJpKOgI9qa79dVbMZnNlDW_DMJQP6YPJwSMzAHF09w?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "gucci belt [budget]",
    category: "Belts",
    subcategory: "belts",
    price: "$4.81",
    image: "https://media.usfans.com/2026/10/24/182805/97252fa1-8f22-4c45-a105-f7c1af8759a4.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F856673243220.html",
    linkUsfans: "https://usfans.com/product/1/856673243220?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Diesel Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$22.07",
    image: "https://img.alicdn.com/bao/uploaded/i1/3690682408/O1CN01d2NQd21TeuZ0LywnI_!!3690682408.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D718874618717",
    linkUsfans: "https://usfans.com/product/2/xrBVVaU5RNHBqJH-KXLF74RGUG8iNLSPW6vnp1z7BfsP2b-h6D5HMg?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "balenciaga card holder",
    category: "Belts",
    subcategory: "wallet",
    price: "$11.71",
    image: "https://si.geilicdn.com/wdseller1487901458-227e0000019afed7aa5f0a23047e_1179_1173.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7630877280",
    linkUsfans: "https://usfans.com/product/3/7630877280?ref=TX9V9N",
    rating: 5
  },
  {
    name: "Mertra Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$32.61",
    image: "./items/mrtrabelt.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7709638038",
    linkUsfans: "https://usfans.com/product/3/7709638038?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "derschutze belt",
    category: "Belts",
    subcategory: "belts",
    price: "$24.25",
    image: "./items/dsbelt.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7689276467",
    linkUsfans: "https://usfans.com/product/3/7689276467?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Vivienne Westwood Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$11.20",
    image: "https://img.alicdn.com/bao/uploaded/i2/85071092/O1CN011u4goB1JwBSZ7SKoA_!!85071092.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D716795160027",
    linkUsfans: "https://usfans.com/product/2/m0iLaDdUKnSO_Vpt3-s2L2gSN2KXVCCg7PwjCzdrbf8gl3LHwALpHQ?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "ralph lauren wool scarf",
    category: "Belts",
    subcategory: "scarfs",
    price: "$21.41",
    image: "https://si.geilicdn.com/pcitem901993774356-7e480000019ab42f352d0a81347d_1280_1599.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7614514337",
    linkUsfans: "https://usfans.com/product/3/7614514337?ref=TX9V9N",
    tag: "REPKINGDOM",
    rating: 5
  },
  {
    name: "Supreme Ski googles",
    category: "Belts",
    price: "$23.25",
    image: "https://si.geilicdn.com/pcitem1378088195-31460000018e89af1df90a2313e0_1440_1440.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7232419238",
    linkUsfans: "https://usfans.com/product/3/7232419238?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Vivienne westwood longsleevegsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$24.92",
    image: "https://si.geilicdn.com/wdseller1756493945-5d8b000001a067a41d730a23b4f4_2560_3024.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7844939247",
    linkUsfans: "https://usfans.com/product/3/7844939247?ref=TX9V9N",
    rating: 5
  },
  {
    name: "Celine Cosmic Cruiser Hoodie",
    category: "Hoodies",
    price: "$55.41",
    image: "./items/celinecosmic.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1053953174318",
    linkUsfans: "https://usfans.com/product/2/f0eR631qumquWnP195jlqUAr4uqMIrgop3Yd6j5sJQdySOkRyNW0WaM?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Undercover zamiang tee",
    category: "Tshirts",
    price: "$26.44",
    image: "https://img.alicdn.com/bao/uploaded/i1/2222453015331/O1CN018ve51m1pFeZCyYFlq_!!2222453015331.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1049814079771",
    linkUsfans: "https://usfans.com/product/2/KRan4vQt3Tltqmw3zzJcyn0Sx9k0NS9v-ub9SVHHxl78NXWaQIJZsRk?ref=TX9V9N",
    tag: "eyes",
    rating: 5
  },
  {
    name: "bring me the horizon tee",
    category: "Tshirts",
    price: "$17.19",
    image: "https://img.alicdn.com/bao/uploaded/i4/2219766444625/O1CN01K6ucAaaBRJI49wDi_!!2219766444625.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1076489863595",
    linkUsfans: "https://usfans.com/product/2/Eyb9yuwmpPVP9eMKB6TArZ7ZBOyv_uEHKhz7EGLuI84ATNVpR5wEco4?ref=TX9V9N",
    rating: 5
  },
  {
    name: "rick owens ramones denim",
    category: "Shoes",
    price: "$79.54",
    image: "https://img.alicdn.com/bao/uploaded/i4/2073165527/O1CN01oKC6iP1qhQBQP2CwC_!!2073165527.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1029457874364",
    linkUsfans: "https://usfans.com/product/2/2ybixAzkmzBa2hXjku22gLXITtcXom0NTny623YvqVfxkUBA0VI2C5I?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Derschutze Dragon Hoodie",
    category: "Hoodies",
    price: "$31.83",
    image: "https://si.geilicdn.com/wdseller2073272636-5b820000019f797af8cf0a20e284_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7808865961",
    linkUsfans: "https://usfans.com/product/3/7808865961?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "mertra beanie",
    category: "Belts",
    subcategory: "beanie",
    price: "$10.83",
    image: "https://si.geilicdn.com/wdseller1940384309-75490000019d95240e090a2301af_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1739784557.v.weidian.com%2Fitem.html%3FitemID%3D7737007107",
    linkUsfans: "https://usfans.com/product/3/7737007107?ref=archivee",
    rating: 5
  },
  {
    name: "protect double waffle LS",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$19.27",
    image: "https://si.geilicdn.com/wdseller2073272636-54d20000019f96bf85940a2394a4_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7815564100",
    linkUsfans: "https://usfans.com/product/3/7815564100?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "protect gray denim jeans",
    category: "Pants",
    price: "$28.31",
    image: "https://si.geilicdn.com/wdseller2073272636-3d070000019f536c7d5a0a22d535_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7808475740",
    linkUsfans: "https://usfans.com/product/3/7808475740?ref=archivee",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "protect blue denim jeans",
    category: "Pants",
    price: "$28.31",
    image: "https://si.geilicdn.com/wdseller2073272636-6b950000019f4d06295d0a20e273_1320_1320.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7808056466",
    linkUsfans: "https://usfans.com/product/3/7808056466?ref=archivee",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "protect washed faded jeans",
    category: "Pants",
    price: "$28.31",
    image: "./items/img-1796864596635.webp",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7804339337",
    linkUsfans: "https://usfans.com/product/3/7804339337?ref=archivee",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "Number Nine x converse",
    category: "Shoes",
    price: "$91.91",
    image: "https://si.geilicdn.com/wdseller901910887734-2544000001a178783ebb0a23049c_1290_1290.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7883370936",
    linkUsfans: "https://usfans.com/product/3/7883370936?ref=archivee",
    tag: "ANON",
    rating: 5
  },
  {
    name: "valley dreams hoodies",
    category: "Hoodies",
    price: "$48.46",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01OZ714820Rz0elyI1Y_!!2218903556847-0-cib.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1044808574287.html",
    linkUsfans: "https://usfans.com/product/1/1044808574287?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "satoshi nakamoto hoodies",
    category: "Hoodies",
    price: "$33.09",
    image: "https://si.geilicdn.com/pcitem1375395368-59d3000001a020a837160a231177_886_886.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7833783903",
    linkUsfans: "https://usfans.com/product/3/7833783903?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "numbernine montreal tee",
    category: "Tshirts",
    price: "$27.13",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01niJHWP1CUyogTRfdq~crop,0,193,1204,1204~_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1063068618326",
    linkUsfans: "https://usfans.com/product/2/3br8a8R1UQJz8kUIXeg5GE8IIU9X2ZNMoMNFRA5Iwei24fNiz0zNihw?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "number nine double skull crewneck",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$34.04",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01iXW9mG1CUykXzkSu6_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D966580095892",
    linkUsfans: "https://usfans.com/product/2/cgC3nUc0FsyCtqx909aOOjWK94MDH1jsyYNKWlncnuE_0cFzO27jJA?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "number nine fuck you hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$45.96",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01WT99pd1CUykcyerR6_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D969429369406",
    linkUsfans: "https://usfans.com/product/2/xCnsDexm86V1Rl9XYKWop-ktX1GJGTANy2HoMxNxaHHX0TFmhKXpDg?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "beauty beast pirate crewneck",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$60.47",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01aIH58J1CUymNZAeix_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1006008119065",
    linkUsfans: "https://usfans.com/product/2/AJzRNTPa9p9tuXHUczgfcJba5i27bYLqHFzDnnGW4Kfk7XJL2PHjXP0?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "number nine crying heart hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$47.54",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN0155HJB21CUyknPOfEp_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D973736861285",
    linkUsfans: "https://usfans.com/product/2/oij0WQjU6fsDg7Z0hh9-KF3gDXIDoKBcD2ks3ikDbx2c9QFE0mW9Hg?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "umber nine hipster tee",
    category: "Tshirts",
    price: "$26.94",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01nwljrm1CUyieRQZ3A_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D920079922560",
    linkUsfans: "https://usfans.com/product/2/2GMYGmONYfVkuFFhsqyYrjCTAfioVzlXIHYvepwhyJpd_STghhCzDA?ref=archivee",
    rating: 5
  },
  {
    name: "number nine fender tee",
    category: "Tshirts",
    price: "$21.85",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01EQA2Hz1CUynEQQlZy_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1032110444970",
    linkUsfans: "https://usfans.com/product/2/hjMjoH5qE1P0dz1bH6vmQiw7NExT9vznPZ1t0mAF6rTCnGm-rnGK1sw?ref=archivee",
    rating: 5
  },
  {
    name: "raf simons poltergeist black",
    category: "Hoodies",
    price: "$51.57",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN017OeeIo1CUyld5GQ6s_!!2025450085.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D991974468311",
    linkUsfans: "https://usfans.com/product/2/0AbAO9Q-5n0uJAil8pML-eNHjjBT1Tp35jCzoZUxs6M-efOjX35plQ?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "number nine tribal hoodie",
    category: "Hoodies",
    price: "$65.08",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN012QgmF9VIglI2R3yK_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1071144403809",
    linkUsfans: "https://usfans.com/product/2/vV-PXmiuNlS6VHqgJnHSZvO3R4hR9KtKfrCEZtoez9ntiPXay-IhFtU?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "number nine shield (hongsheng)",
    category: "Hoodies",
    price: "$42.92",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01iB35R41CUylzvjwqV_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D998667101864",
    linkUsfans: "https://usfans.com/product/2/gBTVOC2-LS4S6OBI2cL4TRZVmKuEco_bH_rzkIMD0ioXuLtVX2_r9w?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "Fyredwrld slim fit jeans",
    category: "Pants",
    price: "$55.98",
    image: "https://si.geilicdn.com/pcitem1914636722-2958000001a0a54eaf7f0a23047e-unadjust_1964_1968.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7852171859",
    linkUsfans: "https://usfans.com/product/3/7852171859?ref=archivee",
    tag: "FYREDWRLD",
    rating: 5
  },
  {
    name: "evisu jeans [dragon]",
    category: "Pants",
    price: "$48.60",
    image: "https://media.usfans.com/upload/ori/2026/11/15/134520/43602f96-8722-41a5-a9e6-1bfe630c543d.jpg?x-oss-process=image/auto-orient,1/watermark,image_d2F0ZXJtYXJrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSxQXzIw,g_ne,x_1,y_20",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1094038075776",
    linkUsfans: "https://usfans.com/product/2/AbPEvYnzraiUQE00k7KnK5YuspS10sMlfZ_KsGACvNvvuoUp1_AkvUo?ref=archivee",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "Bazo 1199 Surfer Boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$117.77",
    image: "https://img.alicdn.com/bao/uploaded/i1/2221668746394/O1CN01Pv2vCbT4kuL1chua_!!2221668746394.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1085666473383",
    linkUsfans: "https://usfans.com/product/2/M_lD9ZNUIC257C3XxKM5DHweyb9UYSd5Is9r6Ura_gK4ejkjo8pyEwI?ref=archivee",
    rating: 5
  },
  {
    name: "dr martens boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$23.40",
    image: "https://si.geilicdn.com/pcitem901870080011-4d8900000198f26da8990a23057e_1440_1440.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7614451318",
    linkUsfans: "https://usfans.com/product/3/7614451318?ref=archivee",
    tag: "WX",
    rating: 5
  },
  {
    name: "Fourth3Ex slippers",
    category: "Shoes",
    subcategory: "slides",
    price: "$18.70",
    image: "https://img.alicdn.com/bao/uploaded/i1/2955307585/O1CN01QD9FPT25tzIuQTarR_!!2955307585.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1057989396450",
    linkUsfans: "https://usfans.com/product/2/hcFu3uVb3XrgawCDH7shlpF8QJXhkBYbv-ypYkXLJq9gRYmxX1sA7Eg?ref=archivee",
    rating: 5
  },
  {
    name: "flowar hoodie",
    category: "Hoodies",
    price: "$43.28",
    image: "https://si.geilicdn.com/wdseller1433625426-2fe5000001a1a0b56faf0a22c148_4284_4287.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7892022650",
    linkUsfans: "https://usfans.com/product/3/7892022650?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "flowar longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$23.23",
    image: "https://si.geilicdn.com/wdseller1433625426-1d09000001a19b697b7b0a2301ec_4284_4287.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7888230853",
    linkUsfans: "https://usfans.com/product/3/7888230853?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "ihs x idle time jeans",
    category: "Pants",
    price: "$38.27",
    image: "https://si.geilicdn.com/wdseller1995625455-6bf0000001a167ff39890a230456_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7878846837",
    linkUsfans: "https://usfans.com/product/3/7878846837?ref=archivee",
    rating: 5
  },
  {
    name: "Rueful hoodie",
    category: "Hoodies",
    price: "$36.60",
    image: "https://si.geilicdn.com/wdseller1995625455-62ff000001a167fae09f0a23c1da_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7881919830",
    linkUsfans: "https://usfans.com/product/3/7881919830?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "burberry puffer purple",
    category: "Jackets",
    subcategory: "puffer",
    price: "$141.95",
    image: "https://si.geilicdn.com/pcitem902107544161-4654000001a1433eda060a23057e-unadjust_847_846.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7877045332",
    linkUsfans: "https://usfans.com/product/3/7877045332?ref=archivee",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "burberry puffer white",
    category: "Jackets",
    subcategory: "puffer",
    price: "$141.95",
    image: "https://si.geilicdn.com/pcitem902107544161-2067000001a1433d212b0a20e7c7-unadjust_636_845.png",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7874058749",
    linkUsfans: "https://usfans.com/product/3/7874058749?ref=archivee",
    tag: "DRAGON",
    rating: 5
  },
  {
    name: "beauty beast cospa tee",
    category: "Tshirts",
    price: "$41.59",
    image: "https://si.geilicdn.com/wdseller1975591394-6e6b000001a00badea2a0a231177_1254_1254.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7832825292",
    linkUsfans: "https://usfans.com/product/3/7832825292?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ihatestars hater hoodie",
    category: "Hoodies",
    price: "$33.07",
    image: "https://si.geilicdn.com/wdseller1995625455-6cfe000001a167f65ffe0a239294_4284_4287.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7879347951",
    linkUsfans: "https://usfans.com/product/3/7879347951?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "noire leopard hoodie",
    category: "Hoodies",
    price: "$30.90",
    image: "https://si.geilicdn.com/wdseller1433625426-4aa0000001a1e31621eb0a22c148_1320_1760.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fshop1611710608.v.weidian.com%2Fitem.html%3FitemID%3D7900757803%26wfr%3Dc",
    linkUsfans: "https://usfans.com/product/3/7900757803?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "noire leopard sweats",
    category: "Pants",
    price: "$31.57",
    image: "https://si.geilicdn.com/wdseller1433625426-16bc000001a1e31b13d30a23138d_1280_1706.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7900621497",
    linkUsfans: "https://usfans.com/product/3/7900621497?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "midnight navy hoodie",
    category: "Hoodies",
    price: "$43.26",
    image: "https://si.geilicdn.com/wdseller1433625426-1938000001a1bf5bbf9c0a2301ec_2500_2502.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7896816098",
    linkUsfans: "https://usfans.com/product/3/7896816098?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "maroon dragon hoodie",
    category: "Hoodies",
    price: "$44.93",
    image: "https://si.geilicdn.com/wdseller1433625426-17c7000001a1bf5aa30f0a23049c_2500_2502.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7893797925",
    linkUsfans: "https://usfans.com/product/3/7893797925?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "wrangler hoodie",
    category: "Hoodies",
    price: "$44.93",
    image: "https://si.geilicdn.com/wdseller1433625426-0253000001a19b6ec4930a22c196_1320_1760.jpg",
    linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7891234986",
    linkUsfans: "https://usfans.com/product/3/7891234986?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "fyredwrld basic sweatpants",
    category: "Pants",
    price: "$28.65",
    image: "https://si.geilicdn.com/pcitem1914636722-729d0000019fc88ae5790a22d535-unadjust_1280_1280.png",
    linkKakobuy: "https://kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7818409151",
    linkUsfans: "https://usfans.com/product/3/7818409151?ref=archivee",
    rating: 5
  },
  {
    name: "fyredwrld plaid longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$27.64",
    image: "https://si.geilicdn.com/pcitem1914636722-0c480000019fa2191c3d0a2394a4-unadjust_1266_1213.png",
    linkKakobuy: "https://kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7733841703",
    linkUsfans: "https://usfans.com/product/3/7733841703?ref=archivee",
    tag: "FYREDWRLD",
    rating: 5
  },
  {
    name: "number nine cigarette tee",
    category: "Tshirts",
    price: "$25.69",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01mlzdfL1CUyniKSecu_!!2025450085.jpg",
    linkKakobuy: "https://kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1044809622241",
    linkUsfans: "https://usfans.com/product/2/F_dMgPCTCbMAFDn-V_75Z_QE6CAPI7nM6uuMmljKj2wXGl-prTgo0GI?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "number nine knight tee",
    category: "Tshirts",
    price: "$23.71",
    image: "https://img.alicdn.com/bao/uploaded/i2/2025450085/O1CN01pj5OwN1CUyn9IzT0m_!!2025450085.jpg",
    linkKakobuy: "https://kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1030409930532",
    linkUsfans: "https://usfans.com/product/2/Hv6I3RPZ7p-lCRk9ft9SB5Ch4A9rly6_wG8iqjvZ2im0Vf8OhH4iQRQ?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "adidas tee",
    category: "Tshirts",
    price: "$9.85",
    image: "https://si.geilicdn.com/pcitem706980371-36090000019e05e791460a210256-unadjust_1060_1080.png",
    linkKakobuy: "https://kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7756866963",
    linkUsfans: "https://usfans.com/product/3/7756866963?ref=archivee",
    rating: 5
  },
  {
    name: "jordan tee",
    category: "Tshirts",
    price: "$10.67",
    image: "https://si.geilicdn.com/pcitem706980371-25dc0000019d8f5ebb400a8132bd-unadjust_452_602.png",
    linkKakobuy: "https://kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7738820548",
    linkUsfans: "https://usfans.com/product/3/7738820548?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "alurehope portrait hoodie",
    category: "Hoodies",
    price: "$45.06",
    image: "https://si.geilicdn.com/wdseller1433625426-2c89000001a211bcda180a23b6ac_4284_4287.jpg",
    linkKakobuy: "https://kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7911383831",
    linkUsfans: "https://usfans.com/product/3/7911383831?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "undercover cross sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$38.36",
    image: "https://si.geilicdn.com/wdseller1756493945-06de000001a2043e67e70a2302e6_2560_3413.jpg",
    linkKakobuy: "https://kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7855493115",
    linkUsfans: "https://usfans.com/product/3/7855493115?ref=archivee",
    rating: 5
  },
  {
    name: "timberland x supreme",
    category: "Shoes",
    subcategory: "boots",
    price: "$60.27",
    image: "https://si.geilicdn.com/wdseller1745861162-12450000019aea7a7dd20a2315ef_1440_1442.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7780613859",
    linkUsfans: "https://usfans.com/product/3/7780613859?ref=archivee",
    rating: 5
  },
  {
    name: "timberland x supreme gz batch",
    category: "Shoes",
    subcategory: "boots",
    price: "$58.59",
    image: "https://si.geilicdn.com/pcitem2058600526-25c5000001a08d7bc6c40a2303ee_3024_3024.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7852670704",
    linkUsfans: "https://usfans.com/product/3/7852670704?ref=archivee",
    tag: "GZ",
    rating: 5
  },
  {
    name: "etheria jeans",
    category: "Pants",
    price: "$40.63",
    image: "https://img.alicdn.com/bao/uploaded/i4/3708375797/O1CN01E820Fx4FtJK68fzM~crop,378,0,2268,3024~_!!3708375797.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1088742747384",
    linkUsfans: "https://usfans.com/product/2/nqgTlT8ZFf-56mjNhGm6JgUPtgRLXDvXM0vpjMiQ-eOZUVYQkOdCkOs?ref=archivee",
    rating: 5
  },
  {
    name: "agc zoom boots",
    category: "Shoes",
    subcategory: "boots",
    price: "$38.51",
    image: "https://si.geilicdn.com/open1850717273-1234478995-7d8a000001931019f08c0a239383_1080_1080.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7614453244",
    linkUsfans: "https://usfans.com/product/3/7614453244?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Billie Eilish High",
    category: "Shoes",
    price: "$40.18",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01xguUi22Iuz44eNhh0_!!2219129869347-0-cib.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F977441831447.html",
    linkUsfans: "https://usfans.com/product/1/977441831447?ref=archivee",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "airmax tailwind x skepta",
    category: "Shoes",
    price: "$23.44",
    image: "https://si.geilicdn.com/pcitem901931162197-22510000019a6cc766940a811411_1440_1440.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7614407394",
    linkUsfans: "https://usfans.com/product/3/7614407394?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "bleeod tee #1",
    category: "Tshirts",
    price: "$12.05",
    image: "https://img.alicdn.com/bao/uploaded/i2/2212643669335/O1CN01L2q5fY2IpUPXPGzK1_!!2212643669335.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1046555570870",
    linkUsfans: "https://usfans.com/product/2/tvyC-Rrd1gWaqCOvk3LjTJco3P7Bh4odb-9rAg2Mnv-zwtnzCJQpNIA?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "bleood proganist tour tee",
    category: "Tshirts",
    price: "$12.07",
    image: "https://img.alicdn.com/bao/uploaded/i4/2212643669335/O1CN01Ij3N872IpUQ1j1kF5_!!2212643669335.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055879590520",
    linkUsfans: "https://usfans.com/product/2/LytB4AnupgJOanUIa6NkVrgc_kT6H5IDazUFktab-wjeWryGKyUX0M4?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "supreme 1994 crewneck",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$30.14",
    image: "https://media.usfans.com/upload/ori/2026/12/01/171003/0838e504-c83d-4f2b-ba00-2d6323d94fa6.jpg?x-oss-process=image/auto-orient,1/watermark,image_d2F0ZXJtYXJrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSxQXzIw,g_ne,x_1,y_20",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7909391447",
    linkUsfans: "https://usfans.com/product/3/7909391447?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "supreme horizontal knit",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$30.14",
    image: "https://kk-oss-wh-hk.kakobyy.com/whg/202612/02/2a69113606754e6424bce49acf583fb3.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7912363322",
    linkUsfans: "https://usfans.com/product/3/7912363322?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "rick owens sweater [budget]",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$34.82",
    image: "https://si.geilicdn.com/wdseller416138091-3fa2000001a0386fa1c50a20e273_1200_1200.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7840672486",
    linkUsfans: "https://usfans.com/product/3/7840672486?ref=archivee",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "supreme puffer",
    category: "Jackets",
    subcategory: "puffer",
    price: "$72.30",
    image: "./items/sppuffer.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1101248651362",
    linkUsfans: "https://usfans.com/product/2/zxoyQBr6h8H2rnxjCy--NsTBu9ZhMWduXSzvvCwV5nTr4sZcEWccFFI?ref=archivee",
    rating: 5
  },
  {
    name: "Ucantbelikeme puffer",
    category: "Jackets",
    price: "$118.25",
    image: "https://img.alicdn.com/bao/uploaded/i1/2213014476800/O1CN01vnbZkGNklCI2R3yK_!!2213014476800.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1081220075212",
    linkUsfans: "https://usfans.com/product/2/GNWtefAgF_Nr6idZtPAiI27GAc8otz-ajgiAowsrrFnBUlhyWFAanbc?ref=archivee",
    rating: 5
  },
  {
    name: "pccvision puffer",
    category: "Jackets",
    subcategory: "puffer",
    price: "$111.97",
    image: "https://img.alicdn.com/bao/uploaded/i4/321670946/O1CN012YxQ5XCkutD8hIWS_!!321670946.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1085283395952",
    linkUsfans: "https://usfans.com/product/2/lFQZN0Eb3_qVVLHMWJxWoY_t1ld8nnWZluL3D3bZ3IFLfuRm07FUgbQ?ref=archivee",
    tag: "PCCVISION",
    rating: 5
  },
  {
    name: "protocol index jacket",
    category: "Jackets",
    price: "$56.21",
    image: "https://img.alicdn.com/bao/uploaded/i4/2215792313733/O1CN01Ie1peE1dRldJ9XQkg_!!2215792313733.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1016977748981",
    linkUsfans: "https://usfans.com/product/2/jRraGRbRZWr3mz7y23qzntYfWjANPAz8Bgnt5eniE16rhuK0MHTACOg?ref=archivee",
    tag: "TABBER",
    rating: 5
  },
  {
    name: "ERL Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$33.44",
    image: "https://img.alicdn.com/bao/uploaded/i4/4075313101/O1CN01CfB8nW1YmJHb9Yu6p_!!4075313101.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D966291213474",
    linkUsfans: "https://usfans.com/product/2/eLlnC1ksrag1ttM_F7jn-zBnfGbgRCrIpd6YqEYefKvYAO7ZGytmGQ?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Chanel reversible belt",
    category: "Belts",
    subcategory: "belts",
    price: "$34.26",
    image: "https://img.alicdn.com/bao/uploaded/i3/3550899246/O1CN01t15xGKM33BH2RogB~crop,177,0,852,1137~_!!3550899246.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1073963814524",
    linkUsfans: "https://usfans.com/product/2/hys7RsILQrBMiDBZe309va0ExJnhGrBYN_q7a_Jt_Gu094VcrrmNSV4?ref=archivee",
    tag: "APEXMADE",
    rating: 5
  },
  {
    name: "fyredwrld red belt",
    category: "Belts",
    subcategory: "belts",
    price: "$30.43",
    image: "https://img.alicdn.com/bao/uploaded/i4/3324545123/O1CN01cqARvr1niOB29da8r_!!3324545123.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1040584147933",
    linkUsfans: "https://usfans.com/product/2/G6r7JzELB5YQzKuYcQ-dvHiYsvjDNhKB266-yUxYmDYJHqDoozIGQvs?ref=archivee",
    tag: "FYREDWRLD",
    rating: 5
  },
  {
    name: "prada socks (38-46)",
    category: "Underwear",
    price: "$4.27",
    image: "https://si.geilicdn.com/open1847561709-1234478995-474900000196395a92a20a22d249_800_800.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7615230993",
    linkUsfans: "https://usfans.com/product/3/7615230993?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "balenciaga track #2",
    category: "Shoes",
    price: "$66.92",
    image: "https://si.geilicdn.com/wdseller1745861162-0b270000019d88c16ea90a23057e_1176_1568.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7783511012",
    linkUsfans: "https://usfans.com/product/3/7783511012?ref=archivee",
    tag: "VG = BEST",
    rating: 5
  },
  {
    name: "margiela future furry",
    category: "Shoes",
    price: "$133.68",
    image: "https://si.geilicdn.com/wdseller1512790670-4424000001a0c832a9050a23038e_1206_1698.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7860989992",
    linkUsfans: "https://usfans.com/product/3/7860989992?ref=archivee",
    tag: "VOVO",
    rating: 5
  },
  {
    name: "maison margiela cuban chain links",
    category: "Shoes",
    subcategory: "boots",
    price: "$111.92",
    image: "https://img.alicdn.com/bao/uploaded/i2/1101571305/O1CN010ob7c5OIkwE2jBrn_!!1101571305.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1102278844036",
    linkUsfans: "https://usfans.com/product/2/NMg-QmIND7vaX5W08_xEUVgQb3foUHVWQkpv3lUcnCq1Hxyv0FlctRw?ref=archivee",
    rating: 5
  },
  {
    name: "burberry polo",
    category: "Tshirts",
    subcategory: "polo",
    price: "$30.10",
    image: "./items/brbrpolo.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7918343998",
    linkUsfans: "https://usfans.com/product/3/7918343998?ref=archivee",
    rating: 5
  },
  {
    name: "Shinka jeans",
    category: "Pants",
    price: "$60.20",
    image: "https://si.geilicdn.com/pcitem2112068226-7066000001a1ede25baf0a23c3d8_1206_1178.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7904410153",
    linkUsfans: "https://usfans.com/product/3/7904410153?ref=archivee",
    rating: 5
  },
  {
    name: "maison margiela jeans",
    category: "Pants",
    price: "$55.75",
    image: "https://img.alicdn.com/bao/uploaded/i1/1101571305/O1CN01hGc5oU1LVjhr3jfxP_!!1101571305.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D718406302167",
    linkUsfans: "https://usfans.com/product/2/N2Lng_A77T8OhciNVQWZDpkmZB_9eLw3gHRQ9TwYMt2HLOrIIJ22BA?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "exp5 camo shorts",
    category: "Shorts",
    price: "$29.93",
    image: "https://si.geilicdn.com/wdseller211957776-5f04000001a16445b8790a23012d_2560_2560.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7878421475",
    linkUsfans: "https://usfans.com/product/3/7878421475?ref=archivee",
    tag: "HOTDOG",
    rating: 5
  },
  {
    name: "nike x stussy shorts",
    category: "Shorts",
    price: "$15.05",
    image: "./items/nkxs.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7710951380",
    linkUsfans: "https://usfans.com/product/3/7710951380?ref=archivee",
    rating: 5
  },
  {
    name: "alurehope skull hoodie",
    category: "Hoodies",
    price: "$36.62",
    image: "https://si.geilicdn.com/wdseller211957776-7386000001a1f48161890aa10350_1179_1179.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7906210429",
    linkUsfans: "https://usfans.com/product/3/7906210429?ref=archivee",
    tag: "HOTDOG",
    rating: 5
  },
  {
    name: "whateenv hoodie",
    category: "Hoodies",
    price: "$38.29",
    image: "https://si.geilicdn.com/wdseller1433625426-6565000001a22bff0d450a22c174_2600_2602.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7920995160",
    linkUsfans: "https://usfans.com/product/3/7920995160?ref=archivee",
    rating: 5
  },
  {
    name: "rick owens gimp hoodie",
    category: "Hoodies",
    price: "$56.73",
    image: "./items/rgh.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1074440670382",
    linkUsfans: "https://usfans.com/product/2/a9o3vJiFrMhwqneqVVA5l26PEImOqLhyz8at0wbTf1F7D4MrWyQpGqw?ref=archivee",
    tag: "BEST/RICHBRO",
    rating: 5
  },
  {
    name: "protect dyt hoodie",
    category: "Hoodies",
    price: "$26.74",
    image: "./items/img-1797603275145.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7815913440",
    linkUsfans: "https://usfans.com/product/3/7815913440?ref=archivee",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "stainless knitted hoodie",
    category: "Hoodies",
    price: "$50.28",
    image: "https://img.alicdn.com/bao/uploaded/i4/2210283781838/O1CN01f3IUoSPMnoF4USbp_!!2210283781838.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1081993405997",
    linkUsfans: "https://usfans.com/product/2/XGUBUzBvNEsaqlRXt0byJf5IsfeqV3uPBm0Vjp2xdFzScVpePeaz5DM?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "mertra zip up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$43.45",
    image: "https://si.geilicdn.com/wdseller2088921286-32f9000001a1f3cd62700a230573_1280_1280.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7905964495",
    linkUsfans: "https://usfans.com/product/3/7905964495?ref=archivee",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "mertra letter longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$30.92",
    image: "https://si.geilicdn.com/wdseller2088921286-7eee000001a1d02963ec0a81330f_1280_1280.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fshop1793959511.v.weidian.com%2Fitem.html%3FitemID%3D7900360434",
    linkUsfans: "https://usfans.com/product/3/7900360434?ref=archivee",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "mertra wings tee",
    category: "Tshirts",
    price: "$16.37",
    image: "https://si.geilicdn.com/wdseller2088921286-7f77000001a1d02b66b70a2104e1_1280_1280.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fshop1793959511.v.weidian.com%2Fitem.html%3FitemID%3D7900215406",
    linkUsfans: "https://usfans.com/product/3/7900215406?ref=archivee",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "mertra cat tee",
    category: "Tshirts",
    price: "$16.37",
    image: "https://si.geilicdn.com/wdseller2088921286-2353000001a1c59aac000a2394ee_1280_1280.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7897978222",
    linkUsfans: "https://usfans.com/product/3/7897978222?ref=archivee",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "mertra gray hoodie",
    category: "Hoodies",
    price: "$38.41",
    image: "https://si.geilicdn.com/wdseller2088921286-2a83000001a1549497e90a2302e6_2048_2048.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7875963965",
    linkUsfans: "https://usfans.com/product/3/7875963965?ref=archivee",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "derschutze ny waffle longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$22.55",
    image: "https://si.geilicdn.com/wdseller2088921286-38a0000001a2037ef0220a22c196_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7908474937",
    linkUsfans: "https://usfans.com/product/3/7908474937?ref=archivee",
    tag: "PENGREPS / BEST",
    rating: 5
  },
  {
    name: "Saint Laurent Sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$44.90",
    image: "https://si.geilicdn.com/wdseller2028523631-05ea000001a2377310eb0a23c34e_768_1024.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7919581141&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7919581141?ref=TX9V9N",
    rating: 5
  },
  {
    name: "Undercover Arts & Crafts Skull Tee",
    category: "Tshirts",
    price: "$21.54",
    image: "https://si.geilicdn.com/wdseller1744067351-5f03000001a23284b1930aa103d6_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7886084827&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7886084827?ref=TX9V9N",
    rating: 5
  },
  {
    name: "Burberry Black Label Hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$58.42",
    image: "./items/img-1796998456486.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7918067995&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7918067995?ref=TX9V9N",
    rating: 5
  },
  {
    name: "ERD Pin Hoodie",
    category: "Hoodies",
    price: "$49.42",
    image: "https://si.geilicdn.com/wdseller1399882362-783c000001990e3447840a20e273_1200_1200.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7540140445&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7540140445?ref=TX9V9N",
    tag: "暗号made / BEST",
    rating: 5
  },
  {
    name: "ERD Gray Hoodie",
    category: "Hoodies",
    price: "$49.42",
    image: "https://si.geilicdn.com/wdseller1399882362-771b0000019b50aa6dfb0a20e273_1179_1461.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7642226899&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7642226899?ref=TX9V9N",
    tag: "暗号made / BEST",
    rating: 5
  },
  {
    name: "tabbic straight black jeans",
    category: "Pants",
    price: "$28.61",
    image: "https://img.alicdn.com/bao/uploaded/i2/2222255986096/O1CN01PKbuI3vnw4D2BxHU~crop,135,0,810,1080~_!!2222255986096.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1049941720556&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/gcLwWYISDOONqMaz5jZ1E0BJ76jCPWTNyrTWIdR77j6-bIby4LJk3_k?ref=archivee",
    tag: "TABBIC",
    rating: 5
  },
  {
    name: "tabbic blue jeans",
    category: "Pants",
    price: "$32.28",
    image: "./items/img-1796998788123.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1056397217437&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/KXOQqzpMTQ2gBffXq7U6oc26hns3AiRoyfv8QtCEb9K_74Y4XGavJP4?ref=archivee",
    tag: "TABBIC",
    rating: 5
  },
  {
    name: "20471120 Sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$67.78",
    image: "https://img.alicdn.com/bao/uploaded/i1/2218614576827/O1CN01emOABa20Ip678NXn3_!!2218614576827.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1069222711557&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/CkW41sAjMAPLJ0V-SHEQ1ZfdZVA2EoaWIG-9EEnI_1vqs-DR3Uko-38?ref=archivee",
    rating: 5
  },
  {
    name: "NUMBER NINE SHIELD [HONGSHENG]",
    category: "Hoodies",
    price: "$42.02",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN015lJho61CUykyAaaxp_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D976866643758&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/V6npDvgj225H5F7-qNUFXoD-l-naa9q3_hXoFJQYn7PCVA6TUwpqLg?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "NUMBER NINE SHIELD GRAY",
    category: "Hoodies",
    price: "$46.49",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01p2BMo01CUymHui8SI_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1003603919095&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/1BzuDnw8RtDSV0Fv7STJ8uh-4RzZYa2awhBJ-MmZZ_ywSnCqvxTcLRQ?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "Number Nine Knight (HONGSHENG)",
    category: "Hoodies",
    price: "$46.22",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01ecbFUg1CUylJml7K2_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D978755328028&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/2hpZWoxZW-NCBTNZ2QCw24k-KmVMmLi64JOkkqA7loRxNTcWz8Ei3w?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "Garms zip-up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$30.05",
    image: "https://si.geilicdn.com/wdseller2088921286-1840000001a24ab1fd100a23113d_1290_1290.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7915310458&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7915310458?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "Garms Blank Hoodie",
    category: "Hoodies",
    price: "$25.04",
    image: "https://si.geilicdn.com/wdseller2088921286-3455000001a1f3c78f090a81330f_1280_1280.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7906021761&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7906021761?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "Wofen Zip-Up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$38.39",
    image: "https://si.geilicdn.com/wdseller2088921286-66c6000001a212dbaad40a230573_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7912195263&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7912195263?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "Wofen Gray Hoodie",
    category: "Hoodies",
    price: "$43.40",
    image: "https://si.geilicdn.com/wdseller2088921286-259b000001a247bf522d0a8130ce_1416_1416.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7924929590&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7924929590?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "Suvene Waffle zip-up",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$40.06",
    image: "https://si.geilicdn.com/wdseller2088921286-3817000001a042a0ba510a231177_1320_1320.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fshop1793959511.v.weidian.com%2Fitem.html%3FitemID%3D7842572396&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7842572396?ref=TX9V9N",
    tag: "PENGREPS",
    rating: 5
  },
  {
    name: "LoseControlEdge Puffer Jacket",
    category: "Jackets",
    subcategory: "puffer",
    price: "$90.22",
    image: "https://img.alicdn.com/bao/uploaded/i3/2217948390058/O1CN01gGWJbZwXBEL2vHAO_!!2217948390058.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1098598995262&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/cGzmIwGEIlYRrJ34BedPFj54aKLn5oi6wZhXahSyje73jOtyNFcCOlw?ref=archivee",
    rating: 5
  },
  {
    name: "Tom Ford Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$36.72",
    image: "https://si.geilicdn.com/weidian1860614617-191f000001956953f9710a20e284_1080_1080.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7843830738&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7843830738?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Louboutin Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$38.39",
    image: "https://si.geilicdn.com/weidian1860614617-2a520000019a2af5dfb00a207569_1080_1080.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7841417069&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7841417069?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Chrome Hearts x Rolling Stones Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$51.41",
    image: "https://si.geilicdn.com/weidian1981261735-160d000001a19ad7d86b0a22d1a4_1080_1080.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7841033059&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7841033059?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Chrome Hearts Gunslinger Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$43.40",
    image: "https://si.geilicdn.com/weidian1981261735-52d2000001a1ecb8e7700a230425_1024_1024.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7840820683&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7840820683?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Etheria HorseHair Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$30.56",
    image: "https://img.alicdn.com/bao/uploaded/i2/3708375797/O1CN01fO8BZkssOPD5JwcM~crop,328,0,1965,2621~_!!3708375797.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1092143143029&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/-ZsehjHVoIwn-PuWfHKhh_2C6e3Z3u5K4Hwy18fYxwBtJcrxp-98ciY?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Protocol Index Moscow Hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$28.88",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01YTGm1N230uPNEhcqg_!!2213007237194-0-cib.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F1003087329573.html&affcode=archivee",
    linkUsfans: "https://usfans.com/product/1/1003087329573?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "CDG COMEE DES GARCONS HOODIE",
    category: "Hoodies",
    price: "$27.80",
    image: "./items/img-1797104267639.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1038168989166&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/fiwzSm9btkJhcTYJA99M_UppRlsnOu4XflOhpiqwq2lRrqAY7hqcTrc?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Balenciaga Be Different Hoodie",
    category: "Hoodies",
    price: "$53.16",
    image: "https://si.geilicdn.com/wdseller1350023534-3970000001841a00dbbf0a2313a2_1284_1693.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D5743711885&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/5743711885?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Celine poem hoodie white",
    category: "Hoodies",
    price: "$49.91",
    image: "https://si.geilicdn.com/wdseller1944549967-540b000001a0f2c573fa0a22d535_1042_1389.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7865633055&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7865633055?ref=TX9V9N",
    tag: "YITONG",
    rating: 5
  },
  {
    name: "Alurehope uk star hoodie",
    category: "Hoodies",
    price: "$33.22",
    image: "https://si.geilicdn.com/wdseller1433625426-50b0000001a21bea0d260a2302e6_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7917653116&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7917653116?ref=TX9V9N",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "Gucci Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$38.39",
    image: "https://si.geilicdn.com/weidian1860614617-4872000001979fea07c80a23047e_1080_1080.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7840615895&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7840615895?ref=TX9V9N",
    tag: "BEST / K8",
    rating: 5
  },
  {
    name: "STRIKE BOOTS [ANON]",
    category: "Shoes",
    price: "$166.74",
    image: "https://si.geilicdn.com/wdseller901910887734-19310000019fcd3017fb0a23c191_1290_1290.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7822117322&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7822117322?ref=TX9V9N",
    tag: "ANON",
    rating: 5
  },
  {
    name: "Balenciaga Paris Liberty Hoodie",
    category: "Hoodies",
    price: "$63.09",
    image: "./items/img-1797167492544.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7767819266",
    linkUsfans: "https://usfans.com/product/3/7767819266?ref=archivee",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "Burberry Logo Hoodie",
    category: "Hoodies",
    price: "$43.07",
    image: "./items/img-1797176040562.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7707366910%26spider_token%3D1dcf",
    linkUsfans: "https://usfans.com/product/3/7707366910?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Celine Loose Hoodie",
    category: "Hoodies",
    price: "$61.59",
    image: "./items/img-1797187838286.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D5504348314&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/5504348314?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Celine Zip-Up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$66.60",
    image: "./items/img-1797187974558.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D5932798441&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/5932798441?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Chrome Hearts Monogram Jacket",
    category: "Jackets",
    subcategory: "puffer",
    price: "$114.83",
    image: "./items/img-1797188322932.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7658560280&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7658560280?ref=archivee",
    tag: "THUNDER",
    rating: 5
  },
  {
    name: "HBA Double Zipper Tee",
    category: "Tshirts",
    price: "$28.43",
    image: "https://img.alicdn.com/bao/uploaded/i4/82460901/O1CN010Gyyls1IWhuiZaW97_!!82460901.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D916708826740",
    linkUsfans: "https://usfans.com/product/2/qGJSF7byqp9tKWr8ob59BpQIA6ViMsHrN0CJQ-Yxj0CYb8FQ0NGKzg?ref=archivee",
    tag: "GD",
    rating: 5
  },
  {
    name: "HBA Double Zipper tee (white)",
    category: "Tshirts",
    price: "$28.79",
    image: "https://img.alicdn.com/bao/uploaded/i1/82460901/O1CN01ZfxmU01IWhuyxIa7K_!!82460901.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D926634260254",
    linkUsfans: "https://usfans.com/product/2/iQAnJPUNdvGp5m4QnISpYrjG9fLOx_-bFv08i76bdQyHj_-46-ogqQ?ref=archivee",
    tag: "GD",
    rating: 5
  },
  {
    name: "Undercover Fucked Up Tee",
    category: "Tshirts",
    price: "$23",
    image: "https://img.alicdn.com/bao/uploaded/i3/1885602090/O1CN01VJKnNUPbMmB8hIWS~hdr~_!!1885602090.heic",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1086142223362",
    linkUsfans: "https://usfans.com/product/2/AVrfsCFUltJrkf0w2JcAioBZsvvDsgeH7HaVt4MQ6x2tbHVeHkoh4K8?ref=archivee",
    rating: 5
  },
  {
    name: "Beauty Beast Gundam Tee",
    category: "Tshirts",
    price: "$39.27",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN01RzQFH91RR3d7HAP2y~crop,0,27,1242,1656~_!!2126072107.png",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1014215327652",
    linkUsfans: "https://usfans.com/product/2/FG6BtTqxJ2gI_dptp2ZFMGciuGUVHSJbR-UnbFN-ZLCfwlpG8VoQh9Y?ref=archivee",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Junya Watanabe \"Bee in Chrome Hive\" tee",
    category: "Tshirts",
    price: "$14.84",
    image: "https://si.geilicdn.com/wdseller2107291128-3e27000001a197f324560a20e7c7_1179_1179.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7887575375&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7887575375?ref=archivee",
    rating: 5
  },
  {
    name: "Undercover 0SS Tee",
    category: "Tshirts",
    price: "$11.92",
    image: "https://img.alicdn.com/bao/uploaded/i4/2652892586/O1CN01IzZctV1UyRHstslZk_!!2652892586.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D921010532632",
    linkUsfans: "https://usfans.com/product/2/7aJstQRDIIZSfqbupKedtIvHaPmYYyF0Oy9-3Jwlkb5VL0mrW4F6TA?ref=archivee",
    rating: 5
  },
  {
    name: "Alurehope \"hopes\" zip up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$39.82",
    image: "https://si.geilicdn.com/wdseller211957776-675c000001a238df5caf0a20e273_1179_1179.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7919831083",
    linkUsfans: "https://usfans.com/product/3/7919831083?ref=archivee",
    tag: "HOTDOG",
    rating: 5
  },
  {
    name: "Nike x Supreme Socks",
    category: "Underwear",
    price: "$3.84",
    image: "https://si.geilicdn.com/pcitem1234071531-5c3e000001858725ccd60a2301a5_1276_1276.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7592626537&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7592626537?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Burberry Socks",
    category: "Underwear",
    price: "$4.84",
    image: "https://si.geilicdn.com/pcitem1944479080-411c00000197c0d2b9410a81347d_3024_3024.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7500938152&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7500938152?ref=archivee",
    rating: 5
  },
  {
    name: "Balenciaga  x Gucci Socks",
    category: "Underwear",
    price: "$4.84",
    image: "https://si.geilicdn.com/open1847561709-1234478995-58e2000001963957e07d0a23b4de_1080_1080.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7449111696&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7449111696?ref=archivee",
    rating: 5
  },
  {
    name: "Vivienne Westwood Socks",
    category: "Underwear",
    price: "$1.83",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01e0tlod1RHRHaT2hOR_!!2220176752086-0-cib.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F976411092926.html&affcode=archivee",
    linkUsfans: "https://usfans.com/product/1/976411092926?ref=archivee",
    rating: 5
  },
  {
    name: "Ami Socks",
    category: "Underwear",
    price: "$4.99",
    image: "https://si.geilicdn.com/pcitem1234071531-11cb0000019ad335f7e60a20e7c7_1276_1276.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7620300075&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7620300075?ref=archivee",
    rating: 5
  },
  {
    name: "Undercover Chuut Sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$23.60",
    image: "https://img.alicdn.com/bao/uploaded/i3/2652892586/O1CN01NAr1Ln1UyRJVQoWnS_!!2652892586.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D973428788087&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/C7ULiuqP82eVJ4NcZhW3Q_BA6ke7zbOBIsUoQaZY-NT0Me3HnCfXFA?ref=archivee",
    rating: 5
  },
  {
    name: "Undercover CindyShermen crewneck",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$24.04",
    image: "https://img.alicdn.com/bao/uploaded/i4/2652892586/O1CN01NZXP5Y1UyRAA7XbZe_!!2652892586.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D775465673805&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/xfoxeAZLI2EYhyafZCGBU0fv1sVRnM_RHWN71btY1KJu9DDcIgV83g?ref=archivee",
    rating: 5
  },
  {
    name: "Vivienne westwood \"Too fast to live\" tee",
    category: "Tshirts",
    price: "$16.89",
    image: "https://img.alicdn.com/bao/uploaded/i3/3926619803/O1CN01n2nb8SIfqJC2vHAO_!!3926619803.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1057729766988&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/go7dJoHGU7483EDtpOO3lvZ2TGhQjlQRNK6SK9NWtneKBi1DeBdez7U?ref=archivee",
    rating: 5
  },
  {
    name: "Hysteric Glamour Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$9.08",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01h6j6zf1RR3bslTIJ5_!!2126072107.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D990111196122&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/yecDJdMRZ4vcNM8UG-18hfYf3jZzI_76U_4ktm4XJIJv_FYUI04pKg?ref=archivee",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Hysteric Glamour Johnny Thunders tee",
    category: "Tshirts",
    price: "$22.02",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01RAXHPI2mWaE4PQBp_!!2126072107.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1096817362976&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/EIjqm4CafBXu5LV_uPwdPClDETb1tIc90PH1Ijw3yB2Ou-ua-wrgU9Y?ref=archivee",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Hysteric Glamour Hagi Jeans",
    category: "Pants",
    price: "$67.33",
    image: "https://img.alicdn.com/bao/uploaded/i1/2126072107/O1CN014ODVaQvnudG68gFc_!!2126072107.heic",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D988104391140&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/Codqe-62kDQ26hv0Fmo87VXoO2AyNV_v3tqVltemY1utB3E92sbO8w?ref=archivee",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Dior Glitter Jeans",
    category: "Pants",
    price: "$155.97",
    image: "./items/img-1797466148033.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7824610063&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7824610063?ref=archivee",
    tag: "ATM / BEST",
    rating: 5
  },
  {
    name: "Vivienne Westwood Necklace",
    category: "Belts",
    price: "$27.41",
    image: "https://si.geilicdn.com/open1650744058-1234478995-78ff0000018dd532135b0a232357_1280_1280.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7222862598&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7222862598?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Raf Simons Riot Sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$33.96",
    image: "./items/img-1797466700334.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1104410631326&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/xH4TqD3lWS4m7AulvhdRfJCFQHtr6s49z022d8rYk5j_kGMsU63FL7U?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "LV Cashmere Scarf",
    category: "Belts",
    subcategory: "scarfs",
    price: "$13.13",
    image: "./items/img-1797521471321.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7900963902&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7900963902?ref=archivee",
    tag: "BAYMAX",
    rating: 5
  },
  {
    name: "Stussy Boxers 3PACK",
    category: "Underwear",
    price: "$21.44",
    image: "https://si.geilicdn.com/pcitem1234071531-1df20000019632a742530a811411_1080_1080.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7428794417&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7428794417?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ERD Taboo Girl Sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$47.87",
    image: "./items/img-1797522360228.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7641075455&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7641075455?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Hysteric Glamour Ramones Hoodie",
    category: "Hoodies",
    price: "$56.21",
    image: "https://img.alicdn.com/bao/uploaded/i1/2025450085/O1CN01VMiu511CUylzyeYRQ_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D997869174587&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/D7cu2jZDVwtFQ97mKX0LjCwBeg4UV833Fdtqd5hADxDtaAiCT5zDzA?ref=archivee",
    tag: "HONGSHENG",
    rating: 5
  },
  {
    name: "Number Nine \"Noir\" Jeans",
    category: "Pants",
    price: "$41.39",
    image: "./items/img-1797529247797.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7924412123&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7924412123?ref=archivee",
    tag: "KKY7",
    rating: 5
  },
  {
    name: "Number Nine \"Note\" Tee",
    category: "Tshirts",
    price: "$23.11",
    image: "https://si.geilicdn.com/wdseller1744067351-0d38000001a1ea18c6f80a239678_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7886213823&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7886213823?ref=archivee",
    tag: "KKY7",
    rating: 5
  },
  {
    name: "SLP GRAY JEANS",
    category: "Pants",
    price: "$45.93",
    image: "./items/img-1797556596723.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1087869436378&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/CF3sIYU-GH_3bDCATb9MexUks0bgueGz28f6XY2tFCtbSd914q4OCi0?ref=archivee",
    rating: 5
  },
  {
    name: "Tabbic White Jeans",
    category: "Pants",
    price: "$26.72",
    image: "./items/img-1797603740096.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1066522910978&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/9q4tlRSnvJCPvIH_OdNDbTScFO4MUqaeSZZORIBKaq6yEQzb4Im5Atg?ref=archivee",
    tag: "TABBIC",
    rating: 5
  },
  {
    name: "Tabbic Feather Blue Jeans",
    category: "Pants",
    price: "$31.63",
    image: "./items/img-1797603999521.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1049944720078&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/QP81T7syoCwtUN5T0fHaFQjzdQMFPOt9NRN_XtOE3VTi1b9bCQ2MPDg?ref=archivee",
    tag: "TABBIC",
    rating: 5
  },
  {
    name: "Tabbic \"Storm Black\" Jeans",
    category: "Pants",
    price: "$31.82",
    image: "./items/img-1797604098881.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1050090192296&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/_7Y_gvB2uda7cFTTR4u_r9Ek9LMHWou5b8nVnb4My2lQIK6Qxa6OyTc?ref=archivee",
    tag: "TABBIC",
    rating: 5
  },
  {
    name: "Tabbic Black Waxed Jeans",
    category: "Pants",
    price: "$32.20",
    image: "https://img.alicdn.com/bao/uploaded/i2/2222255986096/O1CN01vUpvpY1uu1YpX4p3t_!!2222255986096.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1048090558161&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/VmAKtTG1hHvilWBkoJrHFzCuudQJ8O2BHLNwpKcFrZHDA3W6hlGCBXw?ref=archivee",
    tag: "TABBIC",
    rating: 5
  },
  {
    name: "No E Mosen Jeans",
    category: "Pants",
    price: "$55.76",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214662668840/O1CN01d6sVan2FAmHFFA9fo_!!2214662668840.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D776842151892&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/Jb_sg1ANb5yXGQQV59GVtxwkqkdy9lF47w1KItPruA5XjbBDcEvnng?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ERD Patch Jeans",
    category: "Pants",
    price: "$65.54",
    image: "./items/img-1797628418303.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D899001889060&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/PuC_WfnSay1M1PD7wzggdeGTd4hboYMjt2nKjjHDjCwTqZckNZVYPw?ref=archivee",
    tag: "BDSJ",
    rating: 5
  },
  {
    name: "Mowalola Cuffed Sweats",
    category: "Pants",
    price: "$29.72",
    image: "./items/img-1797628901638.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D970955320865&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/GPHImBzKAsWCi9es51fIKA60twL7IgbsXEHgDQ1MgIFg7xEO6et3Ww?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Mowalola Zip-Up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$36.76",
    image: "./items/img-1797629002469.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D970955320865&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/GPHImBzKAsWCi9es51fIKA60twL7IgbsXEHgDQ1MgIFg7xEO6et3Ww?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Belvet Sweatpants",
    category: "Pants",
    price: "$31.44",
    image: "./items/img-1797629147513.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7873004062&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7873004062?ref=archivee",
    tag: "ALIENSTUDIO",
    rating: 5
  },
  {
    name: "Supreme Satin Applique Hoodie",
    category: "Hoodies",
    price: "$42.56",
    image: "./items/img-1797635145567.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1037213558758&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/G7PQR8XG8nvjb0_p_G95a52HU0zwic2NX3bt1a5rn5r_5fS6NRANDaY?ref=archivee",
    tag: "DRAGONREP",
    rating: 5
  },
  {
    name: "Undercover wormhole hoodie",
    category: "Hoodies",
    price: "$32.38",
    image: "https://img.alicdn.com/bao/uploaded/i3/2652892586/O1CN01YJOqdn1UyRI7L3cy8_!!2652892586.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D941210696687&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/mkCozuw1SRpQCm7p__eX3gn4UJ7U1ylgEOBFM_T2EOmAst-r24-J3Q?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Chrome Hearts Zip-Up hoodie (black)",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$48.07",
    image: "./items/img-1797815416727.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7842470102&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7842470102?ref=archivee",
    tag: "TOPHOT",
    rating: 5
  },
  {
    name: "Celine Sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$24.77",
    image: "https://si.geilicdn.com/ch2052373231-127f000001a14a8699be0a81347d_1179_1162.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7874876321&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7874876321?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Undercover Razor Blade tee",
    category: "Tshirts",
    price: "$22.42",
    image: "https://img.alicdn.com/bao/uploaded/i1/3578229930/O1CN01EVkw9fgVCVC1dy1y_!!3578229930.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1093560027388&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/0QmP2UR1bYzpGOoibXx6Koe5pVdSGVQTAOh9FDvEQC3JiD9EMqeiVTs?ref=archivee",
    rating: 5
  },
  {
    name: "Undercover Arts & Crafts Skull Jeans",
    category: "Pants",
    price: "$71.30",
    image: "https://si.geilicdn.com/wdseller2016232935-48af000001a2414f032c0a2301ec_1206_1608.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7918728221&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7918728221?ref=archivee",
    tag: "537Cute",
    rating: 5
  },
  {
    name: "Undercover AW02 Velvet jeans",
    category: "Pants",
    price: "$71.18",
    image: "./items/img-1797884487689.webp",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7897091410",
    linkUsfans: "https://usfans.com/product/3/7897091410?ref=archivee",
    tag: "Kairos",
    rating: 5
  },
  {
    name: "Levis 511 Pure Black Slim",
    category: "Pants",
    price: "$23.12",
    image: "https://si.geilicdn.com/wdseller1932420774-186b0000019a8cfae9d60a230449_1200_1200.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7606207011&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7606207011?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Levis 505 gray washed",
    category: "Pants",
    price: "$26.45",
    image: "https://si.geilicdn.com/wdseller1932420774-01f80000019cfd00f7250a230246_1206_1608.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7712937096&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7712937096?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Levis 505 Blue jeans",
    category: "Pants",
    price: "$26.28",
    image: "https://si.geilicdn.com/wdseller1932420774-20870000019a9f49c80b0a23c191_1206_1608.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7611692005&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7611692005?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Levis 501 Black",
    category: "Pants",
    price: "$26.45",
    image: "https://si.geilicdn.com/wdseller1932420774-4191000001a12b9222e80a23921d_1206_1608.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7874396612&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7874396612?ref=archivee",
    rating: 5
  },
  {
    name: "Levis 501 Pure Black Jeans",
    category: "Pants",
    price: "$27.44",
    image: "https://si.geilicdn.com/wdseller1932420774-76eb000001a1f36f21890a81330f_1206_1206.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7905829447&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7905829447?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Flowar Blueberry & strawberry hoodie's",
    category: "Hoodies",
    price: "$43.08",
    image: "https://si.geilicdn.com/wdseller1433625426-3c4e000001a2881827760a130066_1320_1760.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7932603207&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7932603207?ref=archivee",
    tag: "ALIEN",
    rating: 5
  },
  {
    name: "Beauty Beast Tee",
    category: "Tshirts",
    price: "$16.91",
    image: "https://img.alicdn.com/bao/uploaded/i4/2217833886419/O1CN01v7S8VvqcVGF8hI9Q~hdr~_!!2217833886419.heic",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1079938292126&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/7Ak1DkUy5XLLCDuAQzrT4Py4fweJ2wJlvf96BYUji3VqMZyhBxJz7zU?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "beauty beast ss00 dark knight tink tee",
    category: "Tshirts",
    price: "$48.07",
    image: "https://si.geilicdn.com/wdseller1975591394-0b9b000001a00bc13dc10a21146b_1254_1254.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7602014433&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7602014433?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Beauty Beast 97ss tee",
    category: "Tshirts",
    price: "$18.39",
    image: "https://img.alicdn.com/imgextra/i2/2217833886419/O1CN01CcUdMx1xHxV7p5Pki_!!2217833886419.heic",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1067844578100&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/OJgfprTd7gayF3S1oCPlHB_nU-R-0aWuQ9aeBNzoIOFXrvTr6woK7f4?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Beauty Beast SS99 Tee",
    category: "Tshirts",
    price: "$39.75",
    image: "https://si.geilicdn.com/wdseller1975591394-1ce8000001a00ba76eea0a2103bd_1254_1254.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7815480870&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7815480870?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Undercover Groupie Hoodie",
    category: "Hoodies",
    price: "$61.37",
    image: "https://si.geilicdn.com/wdseller1975591394-0a3c000001a0723b28740a2394a4_1254_1254.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7849426514&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7849426514?ref=archivee",
    tag: "BEST / KEFINE",
    rating: 5
  },
  {
    name: "Dior Let's Rock tee",
    category: "Tshirts",
    price: "$16.47",
    image: "https://si.geilicdn.com/weidian1990386733-336e0000019fddf71ba20a2303ee_2142_2856.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7821154285&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7821154285?ref=archivee",
    tag: "Kairos",
    rating: 5
  },
  {
    name: "20471120 Kises Longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$34.11",
    image: "https://img.alicdn.com/bao/uploaded/i2/2216391452427/O1CN01QrfNsd08C2I2Rogk_!!2216391452427.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1047228569527&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/UOLbjnM8ctjLukHK3d8ZXbzOYEMaDnJacSFUxNX-BEofvRIi7VZo-Ok?ref=archivee",
    rating: 5
  },
  {
    name: "Beauty Beast blue-purple hoodie",
    category: "Hoodies",
    price: "$76.48",
    image: "https://img.alicdn.com/bao/uploaded/i1/2216391452427/O1CN01oQ2z481TncNaiFrNz_!!2216391452427.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1031757993361&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/wZCRTtZ7fSIoc_L9wfdhalu5ajqNStc446w-E7qN10bqrRWpd9jtIao?ref=archivee",
    rating: 5
  },
  {
    name: "Junya Watanabe 2003 sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$48.07",
    image: "https://si.geilicdn.com/wdseller2107291128-44c9000001a1e083b8d30a813617_1179_1572.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7903176988&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7903176988?ref=archivee",
    tag: "BubuCute",
    rating: 5
  },
  {
    name: "Beauty Beast \"More Faster\" Hoodie",
    category: "Hoodies",
    price: "$56.28",
    image: "https://img.alicdn.com/bao/uploaded/i4/2201218017987/O1CN01IDFDAqq3I7H2b8G8~crop,160,0,960,1280~_!!2201218017987.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1080447805663&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/OTXzFR5hAABoiKaAvwYYEReQZozrqOYzOdwOKRkupdXy30V8Aj3eqqI?ref=archivee",
    tag: "NightMoonL",
    rating: 5
  },
  {
    name: "Beauty Beast Playboy Tee",
    category: "Tshirts",
    price: "$25.34",
    image: "https://img.alicdn.com/bao/uploaded/i2/2201218017987/O1CN01kVb47w28s6WSnaeVf~crop,150,0,900,1200~_!!2201218017987.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1058242016997&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/z69oZkZ2Zdbg_AiggYhsEt9kuyCD2T_ZMhvFqTX_lOIHXO-4rhaM8yM?ref=archivee",
    tag: "NightMoonL",
    rating: 5
  },
  {
    name: "Beauty Beast \"Sweet Blood Honey\" Hoodie",
    category: "Hoodies",
    price: "$45.79",
    image: "https://img.alicdn.com/bao/uploaded/i1/2201218017987/O1CN015fDeTxaGxoC1IZBV_!!2201218017987.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1073547403516&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/ZjLSv_TDE3BKeliZfqeO9jSuahDShmXYrNgRU6bbs0Y-67RKdfjDt_w?ref=archivee",
    tag: "NightMoonL",
    rating: 5
  },
  {
    name: "Beauty:Beast 99AW nurse blood honey",
    category: "Hoodies",
    price: "$46.11",
    image: "https://img.alicdn.com/bao/uploaded/i2/2201218017987/O1CN01wrvPLnhn4uL2R3yK_!!2201218017987.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1075430145067&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/Gpisr4G8qCG7cXAh4_5sz71D_OGhDujffPmOLgC4t5Vnn8QaQ6mbD2Y?ref=archivee",
    tag: "NightMoonL",
    rating: 5
  },
  {
    name: "Gucci Mare Gothicum sweatshirt",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$49.73",
    image: "https://si.geilicdn.com/wdseller1744067351-513b000001a18e55069b0a23038e_1320_1729.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7889209830&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7889209830?ref=archivee",
    tag: "KKY7",
    rating: 5
  },
  {
    name: "Ne-Net Bunny Sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$29.77",
    image: "https://si.geilicdn.com/wdseller1744067351-75c3000001a28d710c100a2394e1_1320_1761.jpg",
    linkKakobuy: "https://item3.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7924247055&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7924247055?ref=archivee",
    tag: "KKY7",
    rating: 5
  },
  {
    name: "Bape Hoodie's",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$34.20",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01iFjehy1ZHS6GRZqtF_!!2217972983169-0-cib.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F809032413448.html&affcode=archivee",
    linkUsfans: "https://usfans.com/product/1/809032413448?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Grailz London Zip-Up",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$24",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01m2OIPo1nsSpKabSBs_!!2215853495145-0-cib.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F945024230673.html&affcode=archivee",
    linkUsfans: "https://usfans.com/product/1/945024230673?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Balenciaga Luxury Fur Hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$65.67",
    image: "./items/img-1798213073726.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1055599312046&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/flo8qx86M_Wq17wveE1SZbg_43KDXn4fjK8r45N1uAxdPlMBR3mmgKQ?ref=archivee",
    tag: "APEXMADE / BEST",
    rating: 5
  },
  {
    name: "Supreme x mm6 Eagle Hoodie",
    category: "Hoodies",
    price: "$59.89",
    image: "https://si.geilicdn.com/wdseller1983159826-6ccf000001a230f13a0c0a23724b_1320_1308.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7907683688&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7907683688?ref=TX9V9N",
    tag: "718 / BEST",
    rating: 5
  },
  {
    name: "Resident Evil tee",
    category: "Tshirts",
    price: "$26.53",
    image: "https://si.geilicdn.com/wdseller2028523631-6937000001a18cd9bbf10a2304aa_768_1024.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7888781674&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7888781674?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "LGB Tee",
    category: "Tshirts",
    price: "$11.97",
    image: "./items/img-1798213192695.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1010157028001&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/xppznPUuA1LBshaDGnH-UX-FkqH3ZDwptTsthY9UCyNLzeGOz3B0AGE?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Gucci Demna Jeans",
    category: "Pants",
    price: "$58.22",
    image: "./items/img-1798213298149.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7875269500&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7875269500?ref=TX9V9N",
    tag: "718 / BEST",
    rating: 5
  },
  {
    name: "Balenciaga Luxury Hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$48.21",
    image: "https://si.geilicdn.com/wdseller1969611897-1df4000001a0188147d00a207569_1320_1110.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7875320424&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7875320424?ref=TX9V9N",
    tag: "718 / BEST",
    rating: 5
  },
  {
    name: "Bazo Bracelet",
    category: "Belts",
    price: "$5.18",
    image: "https://img.alicdn.com/bao/uploaded/i1/2207609022452/O1CN016JckLN1Tz4Ib9zZR8_!!2207609022452.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1056771950307&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/rIGIuE45tNuSzsfV_oQPPtFkAggMxUQfoxkGt6UJ1Voo1OOKvaKuXEY?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Blessed Bracelet",
    category: "Belts",
    price: "$3.45",
    image: "https://img.alicdn.com/bao/uploaded/i2/2217628695348/O1CN01Zn2FRM1pNRCpEdC1b_!!2217628695348.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D906197698141&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/88_kii3ZeUJS_jhtBbEemgwmPQ71Sx5gl-QaTt87Thn1mvVo4MCckg?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Chrome Hearts Celtic Talon Belt",
    category: "Belts",
    subcategory: "belts",
    price: "$50.04",
    image: "https://si.geilicdn.com/weidian1860614617-0ca10000019cd80b5bdc0a23037f_1080_1080.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7844015404&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7844015404?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Celine Unlock Your Fantasies",
    category: "Hoodies",
    price: "$49.88",
    image: "./items/img-1798403144477.webp",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7883304990?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7883304990?ref=archivee",
    tag: "537cute",
    rating: 5
  },
  {
    name: "Balenciaga NYC Hoodie",
    category: "Hoodies",
    price: "$77.18",
    image: "./items/img-1798238807177.webp",
    linkKakobuy: "https://item3.kakobuy.com/taobao/product/850325222190?affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/88AWYnOweVUtH5U07pqxe94bFsLNrHSQjfb6_EC0AVVkBJXdRuVCTQ?ref=archivee",
    tag: "BEST / SWAGMADE",
    rating: 5
  },
  {
    name: "NumbAsia Jacket",
    category: "Jackets",
    price: "$93.75",
    image: "https://img.alicdn.com/bao/uploaded/i4/2221940821665/O1CN01WsbqOHgZTGF3daWO_!!2221940821665.png",
    linkKakobuy: "https://item3.kakobuy.com/taobao/product/1085752880873?affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/xqMl2elBUely8m1FmuIpRiBGNmYMuFhiBPqRG3c3XRsIMPfnF6Ld0Hg?ref=archivee",
    rating: 5
  },
  {
    name: "Beauty Beast Ascii Longsleeve",
    category: "Tshirts",
    price: "$41.41",
    image: "https://si.geilicdn.com/wdseller1944549967-5f29000001a20c4605730a23b4e0_1205_1205.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7912822290&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7912822290?ref=TX9V9N",
    tag: "eyes",
    rating: 5
  },
  {
    name: "Celine My Worst Enemy sweater",
    category: "Hoodies",
    price: "$54.72",
    image: "https://si.geilicdn.com/wdseller1944549967-78c9000001a1938aba3d0a231316_1290_1720.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7890169920&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7890169920?ref=TX9V9N",
    rating: 5
  },
  {
    name: "Balmain AW2015 sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$61.55",
    image: "https://si.geilicdn.com/wdseller1944549967-1de8000001a20c3c97bb0a2302e6_1290_1700.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7909803659&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7909803659?ref=TX9V9N",
    tag: "eyes",
    rating: 5
  },
  {
    name: "Gucci Low Tops",
    category: "Shoes",
    price: "$90.63",
    image: "./items/img-1798403523077.webp",
    linkKakobuy: "https://item3.kakobuy.com/taobao/product/1075861014111?affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/NsGC5p6JiPZ2s8HPy9dkp6z8w7xRQ6tSQV91ji7r-jYJPK9tvJbESog?ref=archivee",
    tag: "makemood",
    rating: 5
  },
  {
    name: "Diesel x Adidas Forum Sneakers",
    category: "Shoes",
    price: "$149.51",
    image: "https://si.geilicdn.com/wdseller1512790670-5a4a000001a2479d65ba0a210247_3618_4509.jpg",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7925066464?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7925066464?ref=archivee",
    rating: 5
  },
  {
    name: "Cindervein x Converse",
    category: "Shoes",
    price: "$90.56",
    image: "https://img.alicdn.com/bao/uploaded/i4/2221301785103/O1CN01E8ieMS1nZEGY5osaR~crop,250,0,1500,2000~_!!2221301785103.jpg",
    linkKakobuy: "https://item3.kakobuy.com/taobao/product/1052808406043?affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/ykdYmbpGlcjh03iiNQNLd0qBSmqf9vZAGO5-qJYiTIRrINh9UJHWKjc?ref=archivee",
    rating: 5
  },
  {
    name: "ERD Don Van Vliet Longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$29.86",
    image: "https://si.geilicdn.com/wdseller1399882362-31fc0000018ecff4ea8b0a2301f1_1170_1321.jpg",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7234491140?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7234491140?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ERD Jeans",
    category: "Pants",
    price: "$47.38",
    image: "https://si.geilicdn.com/wdseller1399882362-7ea10000019dbfd53ec00a23038e_1206_1206.jpg",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7747970756?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7747970756?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ERD Boxy Tee",
    category: "Tshirts",
    price: "$16.52",
    image: "https://si.geilicdn.com/wdseller1399882362-092600000196e2bddf630a23111a_1206_1591.jpg",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7469387375?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7469387375?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Erd \"Shining Jack\" Longsleeve",
    category: "Tshirts",
    subcategory: "longsleeve",
    price: "$26.19",
    image: "./items/img-1798573808517.webp",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7801063213?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7801063213?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ERD Zip Up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$59.89",
    image: "https://si.geilicdn.com/wdseller1399882362-61e2000001971cc250ba0a20e7c7_1206_1194.jpg",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7480513411?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7480513411?ref=archivee",
    rating: 5
  },
  {
    name: "ERD Madonna Zip-Up Hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$59.89",
    image: "https://si.geilicdn.com/wdseller1399882362-09410000019bf9af25d90a81347d_1320_1727.jpg",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7675923912?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7675923912?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ERD Goth Girl Hoodie",
    category: "Hoodies",
    price: "$48.04",
    image: "https://si.geilicdn.com/wdseller1399882362-3b3c0000019b161f39eb0a23037f_1206_1802.jpg",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7634573172?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7634573172?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "ERD God's Order For The Family Hoodie",
    category: "Hoodies",
    price: "$64.39",
    image: "https://si.geilicdn.com/wdseller1399882362-1311000001a153888c410a22d535_1320_1320.jpg",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7878826252?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7878826252?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "SP5DER Hoodie's [BUDGET]",
    category: "Hoodies",
    price: "$20.93",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01vOdq5920RysJU8duJ_!!2218903556847-0-cib.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F854971939801.html&affcode=archivee",
    linkUsfans: "https://usfans.com/product/1/854971939801?ref=TX9V9N",
    tag: "BUDGET",
    rating: 5
  },
  {
    name: "Tech fleece 2023 Black",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$42.69 - $41.02",
    image: "./items/img-1798682912624.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7879637367&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7879637367?ref=TX9V9N",
    tag: "BEST / HUSKY",
    rating: 5
  },
  {
    name: "TNF  1996 NUPTSE [HUSKY]",
    category: "Jackets",
    subcategory: "puffer",
    price: "$75",
    image: "./items/img-1798683303197.webp",
    linkKakobuy: "https://item3.kakobuy.com/weidian/product/7882935702?affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7882935702?ref=archivee",
    tag: "BEST / HUSKY",
    rating: 5
  },
  {
    name: "Raf Simons VC Sweater",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$66.13",
    image: "./items/img-1798736969455.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D994217483421&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/Xysb5qTypWZz3fysGWTDFldwud5bx6fQ32pUIF8iSW3u76_Jw4uadw?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Undercover MadStore Longsleeve",
    category: "Tshirts",
    price: "$20.46",
    image: "https://img.alicdn.com/bao/uploaded/i3/2219806430381/O1CN018PoImy1EgY20Hbla3_!!2219806430381.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D937659466629&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/jS-dx4xRRd15bCxKfGdFs7aZdOgUKvBpSYOLBMvwBTnY_-oZijZRsw?ref=archivee",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "Raf Simons Christiane F tee",
    category: "Tshirts",
    price: "$22.13",
    image: "https://img.alicdn.com/bao/uploaded/i4/2214611811533/O1CN01LDWVW21NCAGrYBD4q_!!2214611811533.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D992420092211&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/7fP1k64grGRUXi9sms3r6TsVk0Ql5S-HZfCNZDJKDgxF_heX5q8WoA?ref=archivee",
    rating: 5
  },
  {
    name: "Raf Simons Christiane F zip up",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$62.78",
    image: "https://img.alicdn.com/bao/uploaded/i1/2214611811533/O1CN01koW1TYwQATG2RJTg_!!2214611811533.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D960031439882&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/4OfKenFgGFY_2egJnxQrmOb9r7JcvN2W9S4rs-uOzeGv2-2-_nGabQ?ref=archivee",
    rating: 5
  },
  {
    name: "nike x stussy sweatpants budget",
    category: "Pants",
    price: "$21.74",
    image: "https://si.geilicdn.com/pcitem1420898802-4eb90000018a419b07470a210349_640_640.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D4525408735&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/4525408735?ref=TX9V9N",
    tag: "RANDOM",
    rating: 5
  },
  {
    name: "givenchy shirt",
    category: "Tshirts",
    price: "$45.98",
    image: "https://si.geilicdn.com/wdseller1765659495-5e88000001a099d457600a2315ef_1200_1194.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7850764023&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7850764023?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Rick Owens Gimp Cherry",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$56.69",
    image: "https://si.geilicdn.com/wdseller1765659495-1f4b000001a2addee6cc0a13027d_1320_1760.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7940191506&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7940191506?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Number Nine \"Noir\" Cardigan",
    category: "Hoodies",
    subcategory: "sweaters",
    price: "$66.72",
    image: "https://si.geilicdn.com/wdseller1765659495-761a000001a07124c7730a2303ee_1170_1170.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7846430447&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7846430447?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Rick Owens Aircuts Waxed Single Layer",
    category: "Pants",
    price: "$75.08",
    image: "./items/img-1798898517748.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7848809489&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7848809489?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Diesel Mohawk Zip-Up hoodie",
    category: "Hoodies",
    subcategory: "zip-ups",
    price: "$50",
    image: "https://si.geilicdn.com/wdseller1765659495-39ec000001a23f9c486a0a23c17b_1320_1761.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7923986118&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7923986118?ref=TX9V9N",
    tag: "BDSS",
    rating: 5
  },
  {
    name: "Gucci Chateu Marmont tee",
    category: "Tshirts",
    price: "$31.61",
    image: "https://si.geilicdn.com/wdseller1975591394-2583000001a201451a440aa10469_1254_1254.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7907841053&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7907841053?ref=TX9V9N",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Number Nine Musical Note Tee",
    category: "Tshirts",
    price: "$21.57",
    image: "https://si.geilicdn.com/wdseller2028523631-3fe00000019f0dbc1b8b0a21146b_1288_1288.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7799581340&affcode=archivee",
    linkUsfans: "https://usfans.com/product/3/7799581340?ref=TX9V9N",
    rating: 5
  },
  {
    name: "Number Nine Napoleon Jacket",
    category: "Jackets",
    price: "$94.49",
    image: "https://img.alicdn.com/bao/uploaded/i4/2210534265651/O1CN01D59RKY1rcDHGizFWj_!!2210534265651.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D999797350055&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/-LBAS5TXFnfxtIDGfE-J5PWzUgizgwR1vp8n7Az2FRrRqjxd6PNVlw?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Number Nine Disco Sucks Tee",
    category: "Tshirts",
    price: "$27.42",
    image: "https://img.alicdn.com/bao/uploaded/i4/2025450085/O1CN01Z3TgUu1CUyn1hKCtQ_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1024393334296&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/0hZZft3qQOcWT1VLaLKf4qmjwAxg1D-KTlO9zOqUejLEECq4X0Rqq0Q?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Number Nine Touch Me im Sick",
    category: "Tshirts",
    price: "$27.36",
    image: "https://img.alicdn.com/bao/uploaded/i2/2126072107/O1CN01kYiKm71RR3dGn6e4c_!!2126072107.heic",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1020732464065&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/f8JjWv8FOb7YW5-sUHYcuT9wgT71SmbLydxmDIQO3MwhXnRcCwQHiao?ref=archivee",
    tag: "BEST",
    rating: 5
  },
  {
    name: "Beauty Beast Airzone Deer",
    category: "Hoodies",
    price: "$57.82",
    image: "https://img.alicdn.com/bao/uploaded/i3/2025450085/O1CN01xlEiue1CUylcl2ffH_!!2025450085.jpg",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D989955739248&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/lLZTtRxtwsxAsuvW9915EkzvdjFgi0sFzMdpBGYuYsQUTpLw7jXKug?ref=archivee",
    tag: "HongSheng",
    rating: 5
  },
  {
    name: "Beauty Beast Anime girl Tee",
    category: "Tshirts",
    price: "$25.22",
    image: "./items/img-1798899231480.webp",
    linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1046625068544&affcode=archivee",
    linkUsfans: "https://usfans.com/product/2/np-tYXzSqV9-sYW_epHhHeoRx5NcDqBansKEPV7CH5ZM9dqQA7-r-pU?ref=archivee",
    tag: "NightMoonL",
    rating: 5
  },
];

// ============================================
// 👕 OUTFITY - GOTOWE ZESTAWY DO LOSOWANIA
// ============================================
const outfits = [
  {
    id: "ballhog-fit",
    title: "Ballhog Fit",
    image: "https://cdn.doppel.fit/CxNnORhUFeDwaqetaYtJXfDTk7LIEyAFB-kiJObIybE/rs:fill:1920/q:85/f:webp/b3V0Zml0cy9mMzFmYzQzMy03YWYzLTQ3NzYtODExZS1iMDQzYjY4YmM2NWIvMC9pbWFnZS53ZWJw",
    tags: ["Ballhog","DRIP"],
    items: [
      {
        name: "HYOMA SWEATER",
        price: "$66.38",
        image: "https://si.geilicdn.com/wdseller1977061622-19940000019f4702a0770a2304aa_765_1024.jpg",
        category: "Hoodies",
        linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fusfans.com%2Fproduct%2F3%2F7804251369%3Fref%3DTX9V9N",
        linkUsfans: "https://usfans.com/product/3/7804251369?ref=TX9V9N"
      },
      {
        name: "HYSTERIC GLAMOUR HAGI JEANS",
        price: "$66.32",
        image: "https://img.alicdn.com/bao/uploaded/i4/2126072107/O1CN01tERa2d1RR3btdMNtq~hdr~livephoto~_!!2126072107.heic",
        category: "Pants",
        linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D988104391140",
        linkUsfans: "https://usfans.com/product/2/TF3ue6PPpeH978yy_IeVkuWVn4WKWJxlUSrgmhDrBcO3qe6qJjG9bQ?ref=TX9V9N"
      },
      {
        name: "RICK OWENS VANS",
        price: "$127.65",
        image: "https://si.geilicdn.com/pcitem1727599812-52cd0000018c25d6edf10a231179_1279_1486.jpg",
        category: "Shoes",
        linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D6561387515",
        linkUsfans: "https://usfans.com/product/3/6561387515?ref=TX9V9N"
      },
    ]
  },
  {
    id: "1791844248847",
    title: "CALM FIT",
    image: "https://cdn.doppel.fit/pZfS_fYmBpBqA-l_I01ch3hLXJHizaRmX-MXxX1A1ic/rs:fill:1920/q:85/f:webp/b3V0Zml0cy9kM2MyMjc0Ni04Y2QxLTQ0ZGUtOTA2OS04MDk5YjNkMTEwY2YvMC9pbWFnZS53ZWJw",
    tags: ["CALM","BAPE"],
    items: [
      {
        name: "BAPE T-SHIRTS",
        price: "$8",
        image: "https://cbu01.alicdn.com/img/ibank/O1CN01KSTgYG24yjjaG6mlO_!!2220333237460-0-cib.jpg",
        category: "Tshirts",
        linkKakobuy: "https://ikako.vip/cvutw",
        linkUsfans: "https://usfans.com/product/1/965138963696?ref=TX9V9N"
      },
      {
        name: "ASICS GEL KAYANO 14",
        price: "$37.61 ",
        image: "https://si.geilicdn.com/wdseller1845163825-6813000001930325d8200a8134f0_1179_1179.jpg",
        category: "Shoes",
        linkKakobuy: "https://ikako.vip/m2avv",
        linkUsfans: "https://usfans.com/product/3/7614280923?ref=TX9V9N"
      },
      {
        name: "SUVENE SWEATPANTS",
        price: "$22.43",
        image: "https://media.usfans.com/2026/08/26/111310/cc3944e9-c3eb-4af2-a4ed-3464b394a6d9.jpg",
        category: "Pants",
        linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7817206562",
        linkUsfans: "https://usfans.com/product/3/7817206562?ref=TX9V9N"
      },
      {
        name: "SUPREME BEANIE",
        price: "$16",
        image: "https://si.geilicdn.com/pcitem1848650374-33f50000019ab4d09ec40a2301b4_1276_1276.jpg",
        category: "Belts",
        linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7617676948%26spider_token%3D9792&affcode=archivee",
        linkUsfans: "https://usfans.com/product/3/7617676948?ref=TX9V9N"
      },
    ]
  },
  {
    id: "1791844440566",
    title: "DENIM TEARS FIT",
    image: "https://cdn.doppel.fit/x6aC8kkwmbW89aMU2LDO1achxuKHoZ1iN0lnlOPfB7U/rs:fill:1920/q:85/f:webp/b3V0Zml0cy9jNzA3MjRmZC1jODlkLTRlZDQtOWVkYS03NDc4MzU4NDhjNDYvMC9pbWFnZS53ZWJw",
    tags: ["DENIM TEARS"],
    items: [
      {
        name: "denim tears hoodie",
        price: "$49.65",
        image: "https://media.usfans.com/upload/ori/2026/10/08/192955/4b331f7f-7caf-4291-adbd-0f7189a4ff36.jpg?x-oss-process=image/auto-orient,1/watermark,image_d2F0ZXJtYXJrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSxQXzIw,g_ne,x_1,y_20",
        category: "Hoodies",
        linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1001952763181&affcode=archivee",
        linkUsfans: "https://usfans.com/product/2/3dDM9MCWgv6pCcRvZC0lNIU0Xmjr6EHd3Cd5UBzzK4WUGXPRMsoTakg?ref=TX9V9N"
      },
      {
        name: "denim tears sweatpants",
        price: "$44.65",
        image: "https://media.usfans.com/2026/10/08/104648/21e56f20-69fc-41a7-ad7d-d46ac624dd4a.jpg",
        category: "Pants",
        linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D1001967311797&affcode=archivee",
        linkUsfans: "https://usfans.com/product/2/QyoE3agZg2dzkY_P14gY3qVjdxVka5WHNJFs7UDOt8iD5AA8s4Pcf3A?ref=TX9V9N"
      },
      {
        name: "Goyard Belvedere Messenger Bag",
        price: "$172.02",
        image: "https://si.geilicdn.com/pcitem1717663958-45420000018f104827720a2102c5_1080_1080.jpg",
        category: "Belts",
        linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D6215999200",
        linkUsfans: "https://usfans.com/product/3/6215999200?ref=TX9V9N"
      },
      {
        name: "NIKE SOCKS 3 PAIR",
        price: "$5.49",
        image: "https://si.geilicdn.com/open1847561709-1234478995-571d000001978909a5ee0a22d249_2560_1920.jpg",
        category: "Underwear",
        linkKakobuy: "https://ikako.vip/nvxcm",
        linkUsfans: "https://usfans.com/product/3/7495699974?ref=TX9V9N"
      },
    ]
  },
  {
    id: "1791844664295",
    title: "SUMMER FIT",
    image: "https://cdn.doppel.fit/gjgZjn_hSGhAUT3XS9iVPJRJGOP_d0Jg69Bvc1bN868/rs:fill:1920/q:85/f:webp/b3V0Zml0cy9hNGZkYWIxNi0wNjdjLTQyYTgtOTUxOC1hMTRjYmU1NmIyZjQvMC9pbWFnZS53ZWJw",
    tags: ["SUMMER FIT","SUMMER"],
    items: [
      {
        name: "CR7 TEE",
        price: "$7.71",
        image: "https://cbu01.alicdn.com/img/ibank/O1CN019bVsMs1Yz8GIp9uvL_!!2217950923129-0-cib.jpg",
        category: "Tshirts",
        linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fdetail.1688.com%2Foffer%2F816615191785.html",
        linkUsfans: "https://usfans.com/product/1/816615191785?ref=TX9V9N"
      },
      {
        name: "ESSENTIALS FW23 SHORTS",
        price: "$12.78",
        image: "https://media.usfans.com/2026/05/30/095138/f2a5e65d-c0c1-4cd6-8a49-5281c271982f.jpg",
        category: "Shorts",
        linkKakobuy: "https://ikako.vip/2t9sb",
        linkUsfans: "https://usfans.com/product/1/944187286551?ref=TX9V9N"
      },
      {
        name: "YEEZY SLIDE",
        price: "$18.63",
        image: "https://si.geilicdn.com/open1733523732-1234478995-3ea90000019379c005df0a8133b5_960_961.jpg",
        category: "Shoes",
        linkKakobuy: "https://ikako.vip/mqtj6",
        linkUsfans: "https://usfans.com/product/3/7780610003?ref=TX9V9N"
      },
    ]
  },
  {
    id: "1791845602948",
    title: "ESSENTIALS GREY FIT",
    image: "https://cdn.doppel.fit/Rbupq83Ax5LluuvxJNPsN9G3k9yAmab_lbf9utPRFQ0/rs:fill:1920/q:85/f:webp/b3V0Zml0cy9mYmQwMTk0YS03YWU4LTQ4NjctYmRiZi0zYzdiMjQ5YzAzNTQvMC9pbWFnZS53ZWJw",
    tags: ["ESSENTIALS"],
    items: [
      {
        name: "ESSENTIALS 25SS 24FW HOODIES",
        price: "$23.66",
        image: "https://si.geilicdn.com/pcitem2077227601-64620000019ea75d97590a230115_900_1201.jpg",
        category: "Hoodies",
        linkKakobuy: "https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7784864283",
        linkUsfans: "https://usfans.com/product/3/7784864283?ref=TX9V9N"
      },
      {
        name: "ESSENTIALS 22SS SHORTS",
        price: "$11.66",
        image: "https://si.geilicdn.com/pcitem2077227601-113a0000019ea6ce7d670a22d1a4_800_800.jpg",
        category: "Shorts",
        linkKakobuy: "https://ikako.vip/97u7w",
        linkUsfans: "https://usfans.com/product/3/7784932792?ref=TX9V9N"
      },
      {
        name: "CHANEL RUNNER",
        price: "$86.35",
        image: "https://si.geilicdn.com/wdseller1725607234-3b8c0000019d079ef8480a20e2c5_1277_1640.jpg",
        category: "Shoes",
        linkKakobuy: "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7714763378&affcode=archivee",
        linkUsfans: "https://usfans.com/product/3/7714763378?ref=TX9V9N"
      },
    ]
  },
  {
    id: "1791846569714",
    title: "RICK OWENS FIT",
    image: "https://cdn.doppel.fit/PnWQ2zh1gcCg6GfPkYOmqkJFo6HzVLqdRhCuDNdeNes/rs:fill:1920/q:85/f:webp/b3V0Zml0cy9iZTg4ZjY2My04OGVlLTRiZGMtODM5ZS01NTA4NzdmNmJhMGYvMC9pbWFnZS53ZWJw",
    tags: ["RICK OWENS"],
    items: [
      {
        name: "RICK OWENS VANS",
        price: "$56.89",
        image: "https://img.alicdn.com/bao/uploaded/i3/2073165527/O1CN01tc3z221qhPwJH7aLk_!!2073165527.jpg",
        category: "Shoes",
        linkKakobuy: "https://item.kakobuy.com/item/details?url=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D742716692574",
        linkUsfans: "https://usfans.com/product/2/vyak_E-glKVaGmgCQySUZ79bs49WDuu8waSHlbm2pfXGkUi3bjIOVA?ref=TX9V9N"
      },
      {
        name: "RICK OWENS WIZARD HOODIE",
        price: "$41",
        image: "https://img.alicdn.com/bao/uploaded/i4/62314016/O1CN01acQlrm1fXNTge4elY_!!62314016.jpg",
        category: "Hoodies",
        linkKakobuy: "https://ikako.vip/7a3v6",
        linkUsfans: "https://usfans.com/product/2/JeG1kP8TjnRhYASM6S7qJ_38h03289uo1_AHO7dvTwMwFYjXYSqEkw?ref=TX9V9N"
      },
    ]
  },
];


// ============================================
// 🏷️ PROMOCJE - WKLEJ TUTAJ SWOJE
// ============================================
const promotions = [
  {
    name: "DERSCHUTZE & OTHER",
    price: "$18.83",
    pricePLN: "≈ 71 zł",
    batch: "BEST",
    expiry: "-",
    rating: 9,
    image: "https://si.geilicdn.com/wdseller1940384309-16070000019a4b06df420a230417_2560_2560.jpg",
    link: "https://pengreps.x.yupoo.com/categories/5074803",
    tag: "PENGREPS",
    category: "All"
  },
  {
    name: "AIRMAX 95",
    price: "$35",
    pricePLN: "133",
    batch: "BEST [GX]",
    expiry: "-",
    rating: 10,
    image: "https://si.geilicdn.com/wdseller2075681620-07a6000001a1451f1cf00a210256_960_962.jpg",
    link: "https://usfans.com/product/3/7877381142?ref=TX9V9N",
    tag: "WWTOP",
    category: "Shoes"
  },
];

// ============================================
// 🏪 SPRZEDAWCY - WKLEJ TUTAJ SWOICH
// ============================================
const sellers = [
  {
    name: "HotDog",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na broken planet",
    link: "https://hotdog-official.x.yupoo.com/",
    rating: 9.5,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "GOAT666",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy seller na trapstara",
    link: "https://goat-official666.x.yupoo.com/",
    rating: 9.2,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Pengreps",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Dershutze i Mertra",
    link: "http://pengreps.x.yupoo.com/",
    rating: 9.2,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Goat",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Corteiz",
    link: "https://goat-official.x.yupoo.com/",
    rating: 9.8,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "ScarlettLuxury",
    category: "luxury",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na luksusowe Torebki,Portfele,Plecaki",
    link: "https://scarlettluxury.x.yupoo.com/",
    rating: 8.5,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "TopHot",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Casablanca , Chrome Hearts",
    link: "https://tophotfashion.x.yupoo.com/categories/4639789",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Pika",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Sp5der, Hellstar, Eric Emmanuel",
    link: "https://pikachushop.x.yupoo.com/categories/4695853",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Husky",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Tech Fleece",
    link: "https://huskyreps.x.yupoo.com/categories/5071768",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "AlienStudio",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na PeaceInWar",
    link: "https://alienstudio.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "SharkBreeder",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na obuwie Off-White, oraz kurtki TNF (TOP BATCH)",
    link: "https://shark-breeder.x.yupoo.com/categories/4510356",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "MVT",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Acne Studios, Balenciaga Strike Boots oraz Margiela Gats",
    link: "https://mvt-shop01.x.yupoo.com/search/album?uid=1&sort=&q=acne",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "NeonRG",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na obuwie Loubutin",
    link: "https://weidian.com/?userid=927881720&p=iphone&wfr=BuyercopyURL&share_relation=abed070e2cc9bf60_927881720_1",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Thunder",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca odzieży high fashion oraz na marki typu: BURBERRY, BALENCIAGA",
    link: "https://thethunder.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "CVW",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na sneakersy Travis",
    link: "https://weidian.com/?userid=1801401190",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Elepant",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Syna World",
    link: "https://elephant-factory.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "1to1",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Jeden z lepszych sprzedawców na itemy CELINE",
    link: "https://1to1.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Kevin",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na buty DIOR B23",
    link: "https://13160805690.x.yupoo.com/categories/734649?isSubCate=true",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "SurvivalSource",
    category: "Luxury",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na bransoletki wykonane z naprawde trwałych materiałów.",
    link: "hhttps://www.survivalworld1.top/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "OGWave",
    category: "All",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na czapki oraz szaliki",
    link: "https://ogwave.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "BackStudio",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Givenchy",
    link: "https://backstudio.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "BaymaxSocks",
    category: "All",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na bielizne",
    link: "https://baymaxsocks.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Naisan",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na obuwie Lanvin, Hasło: Hinaisan , żeby zakupic przedmiot trzeba napisac do niego na whatsappie",
    link: "https://naisan23.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "HengyuClub",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na spodnie Purple Brand",
    link: "https://hengyuclub.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "BigD",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na ciuchy Ksubi",
    link: "https://shop315027087.world.taobao.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Jieyi",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na kurtki MONCLER",
    link: "https://jieyi168.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "AngelKing",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Denim Tears",
    link: "https://angelking47.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Koala",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na buty DIOR B22",
    link: "https://item.taobao.com/item.htm?id=765005637664",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "DreamRemake",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na kurtki Arcteryx",
    link: "https://west42.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "K8",
    category: "Luxury",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na paski/belty",
    link: "https://weidian.com/?userid=1621840505",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "Judx",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na Stone Island",
    link: "https://shop1735775997.v.weidian.com/?userid=1735775997&wfr=BuyercopyURL&share_relation=fac77d2b317052fe_1202650183_1&spider_token=8893&tabType=new",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "UnionKingdom",
    category: "Luxury",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na blank ubrania",
    link: "https://unionkingdom.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "KOG",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na kurtki Canada Goose",
    link: "https://kog001.x.yupoo.com/",
    rating: 10,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "REPBROS",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na CDG,AMI",
    link: "https://repbros.x.yupoo.com/albums",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "YOLO",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Jeden z lepszych sprzedawców na obuwie. Przed zakupem polecam sprawdzic jaki batch na dany item",
    link: "https://yolo66.x.yupoo.com/categories",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "WWTOP",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Jeden z lepszych sprzedawców na obuwie. Przed zakupem polecam sprawdzic jaki batch na dany item",
    link: "https://wwfake100.x.yupoo.com/albums?tab=gallery",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "EVGA",
    category: "shoes",
    badge: "Najwyżej oceniany",
    description: "Jeden z lepszych sprzedawców na obuwie (BALENCIAGA) Przed zakupem polecam sprawdzic jaki batch na dany item",
    link: "https://evga.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "GODMALL",
    category: "Luxury",
    badge: "Najwyżej oceniany",
    description: "BEST BUDGET NA TORBKI, WE RECOMMEND TAKE ITEMS WITH LETTER A E.G P580A",
    link: "https://godmall.x.yupoo.com/",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
  {
    name: "CipherMade (BOWER",
    category: "clothing",
    badge: "Najwyżej oceniany",
    description: "Najlepszy sprzedawca na ERD",
    link: "https://doppel.fit/sellers/611-aJJ57elvCy2umoX3Pg",
    rating: 9,
    image: "https://cdn-icons-png.freepik.com/512/168/168814.png"
  },
];

// ============================================
// 🔥 PRODUKTY W "POPULARNE" (opcjonalne)
// ============================================
const featuredProducts = [];

/* ============================================================
   ARCHIVEREPSS — script.js (v13 — SMOOTH QC)
   ============================================================
   - BEZ preload checkingu (chujowe było)
   - Max 40 QC w galerii
   - Load more: 6 kolejnych po kliknięciu "+"
   - Shimmer animacja podczas ładowania
   - Auto-remove zepsutych (ciche, bez migotania)
   - Płynne ładowanie jak w v10
   ============================================================ */

'use strict';


/* ============================================================
   ARCHIVEREPSS — script.js (FINAL v14 — OUTFITS v2 + MODAL v2)
   ============================================================ */



// ============================================
// KONFIGURACJA
// ============================================
const CONFIG = ({
  QC_PROXY_URL: 'https://linkchechker.buzzbrief80.workers.dev/',
  IMAGE_PROXY: 'https://wsrv.nl/?url=',
  QC_MAX_IMAGES: 40,
  QC_INITIAL_IMAGES: 12,
  QC_LOAD_MORE: 6,
  QC_CACHE_TTL: 30 * 60 * 1000,
  QC_CACHE_MAX_ENTRIES: 30,
  QC_FETCH_TIMEOUT: 12000,
  QC_MAX_CONCURRENT: 4,
  QC_MAX_RESPONSE_BYTES: 2 * 1024 * 1024,
  QC_MIN_DIMENSION: 20,
  QC_IMAGE_TIMEOUT: 5000,
  PRODUCTS_PER_PAGE: 40,
  SLIDER_ITEMS: 30,
  USD_TO_PLN: 3.62,
  RATE_ADJUST: 1.02, // mnożnik do dopasowania do kursu agenta (np. 1.03 = o 3% wyższy kurs)
  SEARCH_DEBOUNCE: 250,
  FILTER_DEBOUNCE: 120,
  EAGER_IMAGE_COUNT: 6,
  EAGER_QC_COUNT: 8,
  IMAGE_RETRY_DELAY: 1500,
  IMAGE_MAX_RETRIES: 2,
  HERO_ROTATION_INTERVAL: 6500,
  HOME_REVEAL_STAGGER: 150,
  FILTER_CACHE_MAX: 50
});

const PLACEHOLDER_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
  '<rect width="400" height="300" fill="#19191b"/>' +
  '<text x="50%" y="50%" font-family="sans-serif" font-size="14" fill="#66666c" text-anchor="middle" dominant-baseline="middle">Brak podglądu</text>' +
  '</svg>'
);

// ============================================
// STAN APLIKACJI
// ============================================
const state = {
  currentCategory: 'All',
  currentSubcategory: null,
  searchQuery: '',
  currentLanguage: localStorage.getItem('selectedLanguage') || 'pl',
  preferredAgent: localStorage.getItem('preferredAgent') || null,
  isFirstVisit: !localStorage.getItem('hasVisited'),
  currentSellerCategory: 'all',
  currentView: 'home',
  currentSlide: 0,
  slidesPerView: 4,
  filteredProducts: [],
  renderedCount: 0,
  currentOutfit: { tshirt: null, pants: null, hoodie: null, shoes: null },
  heroSlideIndex: 0,
  heroTimer: null,
  heroFeaturedProduct: null,
  latestShownNames: new Set()
};

let savedOutfits = [];
try {
  savedOutfits = JSON.parse(localStorage.getItem('savedOutfits') || '[]');
  if (!Array.isArray(savedOutfits)) savedOutfits = [];
} catch { savedOutfits = []; }

const qcState = {
  allImages: [], loadedCount: 0, imagesList: [], currentIndex: 0,
  zoom: 1, rotation: 0, panX: 0, panY: 0,
  isDragging: false, startX: 0, startY: 0, lastPanX: 0, lastPanY: 0,
  abortController: null, minZoom: 0.5, maxZoom: 3, rafPending: false
};

// ============================================
// FILTER CACHE
// ============================================
const filterCache = {
  _map: new Map(),
  _keys: [],
  key(cat, sub, search, min, max, sort) {
    return cat + '|' + (sub || '') + '|' + search + '|' + min + '|' + max + '|' + sort;
  },
  get(key) { return this._map.get(key); },
  set(key, val) {
    if (this._map.size >= CONFIG.FILTER_CACHE_MAX && !this._map.has(key)) {
      const oldest = this._keys.shift();
      if (oldest) this._map.delete(oldest);
    }
    this._map.set(key, val);
    this._keys = this._keys.filter(k => k !== key);
    this._keys.push(key);
  },
  invalidate() { this._map.clear(); this._keys = []; }
};

// ============================================
// POMOCNICZE
// ============================================
const $ = (id) => document.getElementById(id);
const $$ = (sel, root = document) => root.querySelectorAll(sel);

function parsePrice(priceStr) {
  if (!priceStr) return 0;
  const clean = String(priceStr).replace(/\$/g, '').trim();
  if (clean.includes('-')) {
    const parts = clean.split('-');
    const a = parseFloat(parts[0]), b = parseFloat(parts[1]);
    if (isNaN(a) || isNaN(b)) return 0;
    return (a + b) / 2;
  }
  return parseFloat(clean) || 0;
}

function usdToPln(priceStr) {
  const usd = parsePrice(priceStr);
  return isNaN(usd) ? 0 : Math.round(usd * CONFIG.USD_TO_PLN);
}

function formatPrice(priceStr) {
  const str = String(priceStr);
  if (str.includes('-')) {
    const parts = str.replace(/\$/g, '').split('-');
    const minPln = Math.round(parseFloat(parts[0]) * CONFIG.USD_TO_PLN);
    const maxPln = Math.round(parseFloat(parts[1]) * CONFIG.USD_TO_PLN);
    return { usd: str, pln: minPln + ' - ' + maxPln + ' PLN' };
  }
  return { usd: str, pln: '≈ ' + usdToPln(priceStr) + ' PLN' };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function sanitizeUrl(url) {
  if (!url) return '';
  const s = String(url).trim();
  if (!s || s === '#') return s;
  if (/^(https?|mailto|tel):/i.test(s)) return s;
  if (/^(\/|\.\/|\.\.\/)/.test(s)) return s;
  return '';
}

function debounce(fn, wait) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

function rafThrottle(fn) {
  let pending = false;
  let lastArgs;
  return function (...args) {
    lastArgs = args;
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      fn.apply(this, lastArgs);
    });
  };
}

function sortByName(items) {
  return items.slice().sort((a, b) => a.name.localeCompare(b.name));
}

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ============================================
// IMAGE HELPERS
// ============================================
function setImageSrc(img, originalUrl, opts = {}) {
  if (!img || !originalUrl) { if (img) img.src = PLACEHOLDER_SVG; return; }
  const safeUrl = sanitizeUrl(originalUrl);
  if (!safeUrl) { img.src = PLACEHOLDER_SVG; return; }
  img.referrerPolicy = 'no-referrer';
  if (opts.crossOrigin) img.crossOrigin = 'anonymous';
  let attempt = 0;
  const maxAttempts = CONFIG.IMAGE_MAX_RETRIES;
  const onError = () => {
    attempt++;
    if (attempt === 1) {
      img.src = CONFIG.IMAGE_PROXY + encodeURIComponent(safeUrl);
    } else if (attempt <= maxAttempts) {
      setTimeout(() => {
        img.src = safeUrl + (safeUrl.includes('?') ? '&' : '?') + '_r=' + attempt;
      }, CONFIG.IMAGE_RETRY_DELAY);
    } else {
      img.src = PLACEHOLDER_SVG;
      img.style.opacity = '0.7';
      img.removeEventListener('error', onError);
    }
  };
  img.addEventListener('error', onError);
  img.src = safeUrl;
}

function createImg(src, alt, opts = {}) {
  const img = document.createElement('img');
  img.alt = alt || '';
  img.loading = 'eager';
  img.decoding = 'async';
  if (opts.eager) img.fetchPriority = 'high';
  if (opts.className) img.className = opts.className;
  img.style.opacity = '0';
  img.style.transition = 'opacity 0.4s ease-in-out';
  const markLoaded = () => {
    img.style.opacity = '1';
    img.setAttribute('data-loaded', '1');
  };
  const loadImage = () => {
    setImageSrc(img, src, opts);
    img.addEventListener('load', markLoaded, { once: true });
    if (img.complete) markLoaded();
  };
  if (opts.eager) {
    loadImage();
  } else {
    img.dataset.src = src;
    img._customLoad = loadImage;
    getImageLazyObserver().observe(img);
  }
  return img;
}

// ============================================
// LAZY OBSERVER
// ============================================
let imageLazyObserver = null;
function getImageLazyObserver() {
  if (!imageLazyObserver) {
    imageLazyObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (typeof img._customLoad === 'function') img._customLoad();
          imageLazyObserver.unobserve(img);
        }
      }
    }, { rootMargin: '400px', threshold: 0.01 });
  }
  return imageLazyObserver;
}

// ============================================
// TŁUMACZENIA
// ============================================
const translations = {
  pl: { spreadsheet: "Produkty", sellers: "Sprzedawcy", searchPlaceholder: "Szukaj produktów...", all: "All", shoes: "Buty", tshirts: "Koszulki", hoodies: "Bluzy", shorts: "Spodenki", pants: "Spodnie", jackets: "Kurtki", underwear: "Bielizna", belts: "Akcesoria", roomDecor: "Dekoracje", girls: "Girls", sorting: "Sortowanie", defaultSort: "Domyślne", priceAsc: "Cena: od najniższej", priceDesc: "Cena: od najwyższej", priceFilter: "Filtr cenowy (PLN)", min: "Min", max: "Max", clearFilter: "Wyczyść filtr", agentPopupTitle: "Wybierz Agenta", agentPopupDesc: "Wybierz preferowanego agenta do zakupów przedmiotów.", langPopupTitle: "Wybierz język", langPopupDesc: "Select your preferred language", langConfirm: "Kontynuuj →", items: "itemów" },
  en: { spreadsheet: "Products", sellers: "Sellers", searchPlaceholder: "Search products...", all: "All", shoes: "Shoes", tshirts: "T-shirts", hoodies: "Hoodies", shorts: "Shorts", pants: "Pants", jackets: "Jackets", underwear: "Underwear", belts: "Belts", roomDecor: "Room Decor", girls: "Girls", sorting: "Sorting", defaultSort: "Default", priceAsc: "Price: Low to High", priceDesc: "Price: High to Low", priceFilter: "Price Filter (PLN)", min: "Min", max: "Max", clearFilter: "Clear Filter", agentPopupTitle: "Select Agent", agentPopupDesc: "Choose your preferred shipping agent for items.", langPopupTitle: "Select Language", langPopupDesc: "Wybierz preferowany język", langConfirm: "Continue →", items: "items" }
};

const categoryMapping = [
  { techName: "All", translationKey: "all" }, { techName: "Shoes", translationKey: "shoes" },
  { techName: "Hoodies", translationKey: "hoodies" }, { techName: "Underwear", translationKey: "underwear" },
  { techName: "Tshirts", translationKey: "tshirts" }, { techName: "Shorts", translationKey: "shorts" },
  { techName: "Pants", translationKey: "pants" }, { techName: "Jackets", translationKey: "jackets" },
  { techName: "Belts", translationKey: "belts" }, { techName: "RoomDecor", translationKey: "roomDecor" },
  { techName: "Girls", translationKey: "girls" }
];

const agentConfig = {
  kakobuy: { name: 'Kakobuy', codeLabel: 'Kod referencyjny:', code: 'archiverepss', headline: 'Zapłać mniej za wysyłkę w Kakobuy!', desc: 'Zarejestruj się przez nasz link, a później w Kuponach wpisz kod <strong>archiverepss</strong> i odbierz bonusy powitalne.', btnText: 'Zarejestruj się i odbierz bonusy', btnUrl: 'https://www.kakobuy.com/register/?affcode=archivee', footer: 'Bez zobowiązań · Bonusy działają tylko przez ten link' },
  usfans: { name: 'USFans', codeLabel: 'Kod referencyjny:', code: 'CARE40', headline: 'Kup taniej w USFans — kod CARE40', desc: 'Zarejestruj się przez nasz link, później w Kuponach wpisz kod <strong>CARE40</strong> i otrzymaj kupony, które możesz łączyć!', btnText: 'Zarejestruj się i odbierz bonusy', btnUrl: 'https://usfans.com/register?ref=archivee', footer: 'Bez zobowiązań · Bonusy działają tylko przez ten link' }
};

// ============================================
// QC — CACHE
// ============================================
const qcCache = {
  _keys: [],
  _load() { try { const raw = sessionStorage.getItem('qc:index'); this._keys = raw ? JSON.parse(raw) : []; } catch { this._keys = []; } },
  _save() { try { sessionStorage.setItem('qc:index', JSON.stringify(this._keys)); } catch {} },
  get(key) {
    try {
      const raw = sessionStorage.getItem('qc:' + key);
      if (!raw) return null;
      const { data, ts } = JSON.parse(raw);
      if (Date.now() - ts > CONFIG.QC_CACHE_TTL) {
        sessionStorage.removeItem('qc:' + key);
        this._keys = this._keys.filter(k => k !== key);
        this._save();
        return null;
      }
      this._keys = this._keys.filter(k => k !== key);
      this._keys.push(key);
      this._save();
      return data;
    } catch { return null; }
  },
  set(key, data) {
    try {
      if (this._keys.length >= CONFIG.QC_CACHE_MAX_ENTRIES && !this._keys.includes(key)) {
        const oldest = this._keys.shift();
        if (oldest) sessionStorage.removeItem('qc:' + oldest);
      }
      sessionStorage.setItem('qc:' + key, JSON.stringify({ data, ts: Date.now() }));
      this._keys = this._keys.filter(k => k !== key);
      this._keys.push(key);
      this._save();
    } catch {}
  }
};
qcCache._load();

// ============================================
// QC — KOLEJKA
// ============================================
const qcQueue = {
  queue: [], active: 0,
  add(url, signal) { return new Promise(resolve => { this.queue.push({ url, resolve, signal }); this.process(); }); },
  process() {
    while (this.active < CONFIG.QC_MAX_CONCURRENT && this.queue.length > 0) {
      const item = this.queue.shift();
      this.active++;
      this.fetchWithTimeout(item.url, item.signal)
        .then(d => item.resolve(d))
        .catch(() => item.resolve(null))
        .finally(() => { this.active--; if (this.queue.length > 0) this.process(); });
    }
  },
  async fetchWithTimeout(url, signal, timeout = CONFIG.QC_FETCH_TIMEOUT) {
    const cached = qcCache.get(url);
    if (cached) return cached;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    const onAbort = () => controller.abort();
    if (signal) signal.addEventListener('abort', onAbort, { once: true });
    try {
      const fullUrl = CONFIG.QC_PROXY_URL + '?url=' + encodeURIComponent(url);
      const response = await fetch(fullUrl, { signal: controller.signal, cache: 'no-store', headers: { 'Accept': 'application/json' } });
      clearTimeout(timeoutId);
      if (!response.ok) return null;
      const ct = response.headers.get('content-type') || '';
      if (!ct.includes('application/json')) return null;
      const reader = response.body.getReader();
      const chunks = [];
      let total = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.length;
        if (total > CONFIG.QC_MAX_RESPONSE_BYTES) { reader.cancel(); return null; }
        chunks.push(value);
      }
      const all = new Uint8Array(total);
      let pos = 0;
      for (const c of chunks) { all.set(c, pos); pos += c.length; }
      const result = JSON.parse(new TextDecoder().decode(all));
      if (result && result.success === true && result.qcGroups) { qcCache.set(url, result); return result; }
      return null;
    } catch { return null; }
    finally { clearTimeout(timeoutId); if (signal) signal.removeEventListener('abort', onAbort); }
  }
};

function extractQCImages(result) {
  const images = [];
  if (!result || !result.qcGroups) return images;
  for (const source in result.qcGroups) {
    const groups = result.qcGroups[source];
    if (Array.isArray(groups)) {
      for (const group of groups) {
        if (group.photos && Array.isArray(group.photos)) {
          for (const photo of group.photos) {
            let url = photo.url;
            if (url && url.startsWith('//')) url = 'https:' + url;
            if (url) images.push(url);
          }
        }
      }
    }
  }
  return images.slice(0, CONFIG.QC_MAX_IMAGES);
}

// ============================================
// QC ITEM
// ============================================
function createQCItem(imgUrl, index, eager) {
  const container = document.createElement('div');
  container.className = 'qc-image-item qc-loading';
  container.dataset.qcIndex = String(index);
  const img = document.createElement('img');
  img.alt = 'QC ' + (index + 1);
  img.loading = eager ? 'eager' : 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.style.opacity = '0';
  img.style.transition = 'opacity 0.4s ease';
  img.dataset.src = imgUrl;
  let removed = false, loadAttempts = 0, timeoutId = null;
  const clearTimer = () => { if (timeoutId) { clearTimeout(timeoutId); timeoutId = null; } };
  const safeRemove = () => {
    if (removed) return;
    removed = true;
    clearTimer();
    if (container.parentNode) {
      container.remove();
      if (typeof qcVirtualizer !== 'undefined' && qcVirtualizer) {
        qcVirtualizer.allImages = qcVirtualizer.allImages.filter(u => u !== imgUrl);
        qcState.imagesList = qcVirtualizer.allImages.slice();
        qcVirtualizer.updateBadge();
        qcVirtualizer.updatePlusTile();
      }
    }
  };
  const startTimeout = () => { clearTimer(); timeoutId = setTimeout(() => { if (!removed && img.style.opacity === '0') safeRemove(); }, CONFIG.QC_IMAGE_TIMEOUT); };
  const onLoaded = () => {
    clearTimer();
    if (img.naturalWidth < CONFIG.QC_MIN_DIMENSION || img.naturalHeight < CONFIG.QC_MIN_DIMENSION) { safeRemove(); return; }
    container.classList.remove('qc-loading');
    container.classList.add('qc-loaded');
    img.style.opacity = '1';
    img.removeEventListener('error', onImgError);
  };
  const onImgError = () => {
    loadAttempts++;
    if (loadAttempts === 1) { img.src = CONFIG.IMAGE_PROXY + encodeURIComponent(imgUrl); startTimeout(); }
    else { img.removeEventListener('error', onImgError); safeRemove(); }
  };
  img.addEventListener('error', onImgError, { once: false });
  img.addEventListener('load', onLoaded, { once: true });
  if (eager) { img.src = imgUrl; startTimeout(); }
  else { img._customLoad = () => { img.src = imgUrl; startTimeout(); }; getImageLazyObserver().observe(img); }
  container.appendChild(img);
  container.addEventListener('click', (e) => {
    e.stopPropagation();
    if (container.classList.contains('qc-plus-overlay-wrapper')) return;
    const idx = parseInt(container.dataset.qcIndex, 10);
    if (!isNaN(idx)) openQCLightbox(idx);
  }, { passive: true });
  return container;
}

// ============================================
// QC VIRTUALIZER
// ============================================
const qcVirtualizer = {
  allImages: [], renderedCount: 0, observer: null, gallery: null, badge: null,
  init(galleryEl, badgeEl) {
    this.gallery = galleryEl;
    this.badge = badgeEl;
    this.allImages = [];
    this.renderedCount = 0;
    if (!this.observer) {
      this.observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const img = entry.target.querySelector('img');
          if (!img) continue;
          if (entry.isIntersecting) {
            const src = img.dataset.src;
            if (src && !img.src) {
              if (typeof img._customLoad === 'function') img._customLoad();
              else img.src = src;
            }
          }
        }
      }, { rootMargin: '400px', threshold: 0 });
    }
  },
  _appendToDom(images) {
    if (!this.gallery || !images || images.length === 0) return;
    const startIdx = this.renderedCount;
    const fragment = document.createDocumentFragment();
    images.forEach((imgUrl, i) => {
      const idx = startIdx + i;
      const isEager = idx < CONFIG.EAGER_QC_COUNT;
      const el = createQCItem(imgUrl, idx, isEager);
      fragment.appendChild(el);
      if (this.observer) this.observer.observe(el);
    });
    const oldPlus = this.gallery.querySelector('.qc-plus-overlay-wrapper');
    if (oldPlus) oldPlus.remove();
    this.gallery.appendChild(fragment);
    this.renderedCount += images.length;
    this.updateImagesList();
  },
  loadMore() {
    const start = this.renderedCount;
    const end = Math.min(start + CONFIG.QC_LOAD_MORE, this.allImages.length);
    if (start >= end) return;
    this._appendToDom(this.allImages.slice(start, end));
    this.updateBadge();
    this.updatePlusTile();
  },
  updatePlusTile() {
    if (!this.gallery) return;
    const oldPlus = this.gallery.querySelector('.qc-plus-overlay-wrapper');
    if (oldPlus) oldPlus.remove();
    const remaining = this.allImages.length - this.renderedCount;
    if (remaining <= 0) return;
    const plusOverlay = document.createElement('div');
    plusOverlay.className = 'qc-image-item qc-plus-overlay-wrapper';
    plusOverlay.innerHTML = '<div class="qc-plus-overlay-content"><span class="qc-plus-icon">＋</span><span class="qc-plus-text">' + remaining + '</span></div>';
    plusOverlay.addEventListener('click', (e) => { e.stopPropagation(); this.loadMore(); }, { passive: true });
    this.gallery.appendChild(plusOverlay);
  },
  updateImagesList() { qcState.imagesList = this.allImages.slice(); qcState.loadedCount = this.renderedCount; },
  updateBadge() {
    if (!this.badge) return;
    const shown = this.renderedCount, total = this.allImages.length;
    if (total === 0) { this.badge.textContent = 'Brak QC'; this.badge.style.background = 'rgba(255, 71, 87, 0.2)'; this.badge.style.color = '#ff4757'; }
    else if (shown < total) { this.badge.textContent = shown + ' / ' + total; this.badge.style.background = 'rgba(46, 204, 113, 0.2)'; this.badge.style.color = '#2ecc71'; }
    else { this.badge.textContent = total + ' zdjęć'; this.badge.style.background = 'rgba(46, 204, 113, 0.2)'; this.badge.style.color = '#2ecc71'; }
  },
  cleanup() {
    if (this.observer) { this.observer.disconnect(); this.observer = null; }
    this.allImages = []; this.renderedCount = 0; this.gallery = null; this.badge = null;
  }
};

// ============================================
// QC — POBIERANIE
// ============================================
async function fetchQCImages(productUrl) {
  const loading = $('qcLoading'), gallery = $('qcImagesGrid'), badge = $('qcBadge'), linkBtn = $('qcLinkBtn');
  const productName = $('qcProductTitle')?.textContent || '';
  const foundProduct = products.find(p => p.name === productName);
  let urlsToTry = [];
  if (foundProduct) {
    if (foundProduct.linkUsfans) urlsToTry.push(foundProduct.linkUsfans);
    if (foundProduct.linkKakobuy) urlsToTry.push(foundProduct.linkKakobuy);
  } else if (productUrl) urlsToTry.push(productUrl);
  urlsToTry = [...new Set(urlsToTry)].filter(Boolean);
  if (urlsToTry.length === 0) {
    if (loading) loading.style.display = 'none';
    if (gallery) gallery.innerHTML = '<div class="qc-no-images">Brak linku do produktu</div>';
    return;
  }
  if (badge) { badge.textContent = 'Ładowanie...'; badge.style.background = 'rgba(255, 165, 0, 0.2)'; badge.style.color = '#ffa500'; }
  qcState.abortController = new AbortController();
  const signal = qcState.abortController.signal;
  let allImages = [];
  for (const url of urlsToTry) {
    if (signal.aborted) return;
    const result = await qcQueue.add(url, signal);
    if (result) {
      const images = extractQCImages(result);
      if (images.length > 0) { allImages = images; break; }
    }
  }
  if (signal.aborted) return;
  if (loading) loading.style.display = 'none';
  if (allImages.length === 0) {
    if (badge) { badge.textContent = 'Brak QC'; badge.style.background = 'rgba(255, 71, 87, 0.2)'; badge.style.color = '#ff4757'; }
    if (gallery) gallery.innerHTML = '<div class="qc-no-images">Brak zdjęć QC dla tego produktu.</div>';
    return;
  }
  if (gallery) gallery.innerHTML = '';
  qcVirtualizer.init(gallery, badge);
  qcVirtualizer.allImages = allImages;
  const initial = allImages.slice(0, CONFIG.QC_INITIAL_IMAGES);
  qcVirtualizer._appendToDom(initial);
  qcVirtualizer.renderedCount = initial.length;
  qcVirtualizer.updateImagesList();
  qcVirtualizer.updateBadge();
  qcVirtualizer.updatePlusTile();
  if (linkBtn) linkBtn.style.display = 'none';
}

// ============================================
// QC — WYSZUKIWANIE
// ============================================
async function searchQC() {
  const input = $('qcSearchInput'), result = $('qcSearchResult'), loading = $('qcSearchLoading'), gallery = $('qcSearchGallery');
  const query = input.value.trim();
  if (!query) { alert('Wpisz nazwę produktu lub wklej link!'); return; }
  result.style.display = 'block';
  loading.style.display = 'flex';
  gallery.innerHTML = '';
  const isUrl = /^https?:\/\//.test(query) || query.includes('usfans.com') || query.includes('kakobuy.com') || query.includes('weidian.com') || query.includes('taobao.com');
  if (isUrl) {
    const res = await qcQueue.add(query);
    loading.style.display = 'none';
    displayQCResults(extractQCImages(res), gallery);
    return;
  }
  const matched = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  if (matched.length === 0) { loading.style.display = 'none'; gallery.innerHTML = '<div style="grid-column:1/-1;">Nie znaleziono produktu</div>'; return; }
  const product = matched[0];
  const urls = [product.linkUsfans, product.linkKakobuy].filter(Boolean);
  if (urls.length === 0) { loading.style.display = 'none'; gallery.innerHTML = '<div style="grid-column:1/-1;">Brak linków</div>'; return; }
  const results = await Promise.all(urls.map(u => qcQueue.add(u)));
  loading.style.display = 'none';
  let allImages = [];
  for (const r of results) {
    const imgs = extractQCImages(r);
    if (imgs.length > 0) { allImages = imgs; break; }
  }
  displayQCResults(allImages, gallery);
}

const qcSearchVirtualizer = {
  inner: null,
  init(galleryEl) {
    if (!this.inner) { this.inner = Object.create(qcVirtualizer); this.inner.observer = null; }
    this.inner.init(galleryEl, null);
  }
};

function displayQCResults(images, gallery) {
  const displayImages = (images || []).slice(0, CONFIG.QC_MAX_IMAGES);
  if (displayImages.length === 0) { gallery.innerHTML = '<div style="grid-column:1/-1;">Brak zdjęć QC</div>'; return; }
  qcSearchVirtualizer.init(gallery);
  qcSearchVirtualizer.inner.allImages = displayImages;
  const initial = displayImages.slice(0, CONFIG.QC_INITIAL_IMAGES);
  qcSearchVirtualizer.inner._appendToDom(initial);
  qcSearchVirtualizer.inner.renderedCount = initial.length;
  qcSearchVirtualizer.inner.updateImagesList();
  qcSearchVirtualizer.inner.updatePlusTile();
  qcState.imagesList = displayImages.slice();
}

// ============================================
// QC — LIGHTBOX
// ============================================
function resetQCView() {
  qcState.zoom = 1; qcState.rotation = 0; qcState.panX = 0; qcState.panY = 0; qcState.lastPanX = 0; qcState.lastPanY = 0;
  const img = $('qcLightboxImg');
  if (img) { img.style.transform = 'scale(1) rotate(0deg)'; img.style.transition = 'none'; }
  updateCursor();
}
function openQCLightbox(index) {
  if (!qcState.imagesList || qcState.imagesList.length === 0 || index < 0 || index >= qcState.imagesList.length) return;
  qcState.currentIndex = index;
  resetQCView();
  const overlay = $('qcLightboxOverlay'), img = $('qcLightboxImg'), counter = $('qcLightboxCounter');
  if (!overlay || !img) return;
  img.referrerPolicy = 'no-referrer';
  setImageSrc(img, qcState.imagesList[index]);
  if (counter) counter.textContent = (index + 1) + ' / ' + qcState.imagesList.length;
  const prevBtn = $('qcPrevImage'), nextBtn = $('qcNextImage');
  if (prevBtn) prevBtn.style.display = index > 0 ? 'flex' : 'none';
  if (nextBtn) nextBtn.style.display = index < qcState.imagesList.length - 1 ? 'flex' : 'none';
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeQCLightbox() { const overlay = $('qcLightboxOverlay'); if (!overlay) return; overlay.classList.remove('active'); document.body.style.overflow = ''; resetQCView(); }
function qcZoomIn() { if (qcState.zoom < qcState.maxZoom) { qcState.zoom = Math.min(qcState.zoom + 0.15, qcState.maxZoom); applyQCTransform(); updateCursor(); } }
function qcZoomOut() { if (qcState.zoom > qcState.minZoom) { qcState.zoom = Math.max(qcState.zoom - 0.15, qcState.minZoom); if (qcState.zoom === 1) { qcState.panX = 0; qcState.panY = 0; qcState.lastPanX = 0; qcState.lastPanY = 0; } applyQCTransform(); updateCursor(); } }
function qcRotate() { qcState.rotation = (qcState.rotation + 90) % 360; applyQCTransform(); }
function qcToggleFullscreen() { const img = $('qcLightboxImg'); if (!img) return; if (!document.fullscreenElement) (img.requestFullscreen || img.webkitRequestFullscreen).call(img); else (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
function applyQCTransform() {
  if (qcState.rafPending) return;
  qcState.rafPending = true;
  requestAnimationFrame(() => {
    qcState.rafPending = false;
    const img = $('qcLightboxImg');
    if (!img) return;
    img.style.transform = 'translate3d(' + qcState.panX + 'px, ' + qcState.panY + 'px, 0) scale(' + qcState.zoom + ') rotate(' + qcState.rotation + 'deg)';
  });
}
function updateCursor() { const wrapper = $('qcLightboxWrapper'); if (wrapper) wrapper.style.cursor = qcState.zoom > 1 ? 'grab' : 'default'; }
function qcInitDrag(e) {
  if (qcState.zoom <= 1) return;
  qcState.isDragging = true;
  const wrapper = $('qcLightboxWrapper');
  if (wrapper) wrapper.style.cursor = 'grabbing';
  const cx = e.clientX || e.touches[0].clientX, cy = e.clientY || e.touches[0].clientY;
  qcState.startX = cx - qcState.lastPanX;
  qcState.startY = cy - qcState.lastPanY;
  e.preventDefault();
}
function qcMoveDrag(e) {
  if (!qcState.isDragging) return;
  const cx = e.clientX || e.touches[0].clientX, cy = e.clientY || e.touches[0].clientY;
  qcState.panX = cx - qcState.startX;
  qcState.panY = cy - qcState.startY;
  qcState.lastPanX = qcState.panX;
  qcState.lastPanY = qcState.panY;
  applyQCTransform();
  e.preventDefault();
}
function qcEndDrag() { if (qcState.isDragging) { qcState.isDragging = false; const wrapper = $('qcLightboxWrapper'); if (wrapper) wrapper.style.cursor = qcState.zoom > 1 ? 'grab' : 'default'; } }
function openQCPopup(productUrl, productName, productImage, productPrice) {
  const overlay = $('qcPopupOverlay');
  if (!overlay) return;
  const thumb = $('qcProductThumb');
  if (thumb) { thumb.loading = 'eager'; thumb.referrerPolicy = 'no-referrer'; setImageSrc(thumb, productImage); }
  const title = $('qcProductTitle'); if (title) title.textContent = productName || 'Produkt';
  const price = $('qcProductPrice'); if (price) price.textContent = productPrice || '';
  const loading = $('qcLoading'), gallery = $('qcImagesGrid');
  qcVirtualizer.cleanup();
  qcState.allImages = []; qcState.imagesList = []; qcState.loadedCount = 0; qcState.currentIndex = 0;
  if (gallery) gallery.innerHTML = '';
  if (loading) loading.style.display = 'flex';
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  if (!productUrl) { if (loading) loading.style.display = 'none'; if (gallery) gallery.innerHTML = '<div class="qc-no-images">Brak linku</div>'; return; }
  fetchQCImages(productUrl);
}
function closeQCPopup() {
  const overlay = $('qcPopupOverlay');
  if (!overlay) return;
  if (qcState.abortController) { qcState.abortController.abort(); qcState.abortController = null; }
  qcVirtualizer.cleanup();
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  qcState.allImages = []; qcState.imagesList = []; qcState.loadedCount = 0; qcState.currentIndex = 0;
}

// ============================================
// KARTY PRODUKTÓW
// ============================================
let eagerImageCounter = 0;

function buildProductCard(p, cardClass) {
  const finalLink = sanitizeUrl(state.preferredAgent === "kakobuy" ? p.linkKakobuy : p.linkUsfans);
  const catMap = categoryMapping.find(c => c.techName === p.category);
  const localizedCat = catMap ? translations[state.currentLanguage][catMap.translationKey] : p.category;
  const priceData = formatPrice(p.price);
  const qcUrl = sanitizeUrl(p.linkUsfans || p.linkKakobuy || '');
  let tagClass = 'product-tag';
  if (p.tag && p.tag.toUpperCase().includes('PROMOTED')) tagClass += ' promoted';
  else if (p.tag && p.tag.toUpperCase().includes('BEST')) tagClass += ' best';
  else if (p.tag && p.tag.toUpperCase().includes('BUDGET')) tagClass += ' budget';
  else if (p.tag && p.tag.toUpperCase().includes('NEW')) tagClass += ' new';
  const safeImage = sanitizeUrl(p.image) || '';
  const safeName = p.name || 'Produkt';
  const isEager = eagerImageCounter < CONFIG.EAGER_IMAGE_COUNT;
  if (isEager) eagerImageCounter++;

  const card = document.createElement('div');
  card.className = cardClass || 'product-card';
  card.dataset.link = finalLink || '';
  card.dataset.qcUrl = qcUrl;
  card.dataset.name = safeName;
  card.dataset.image = safeImage;
  card.dataset.price = priceData.usd;
  card.dataset.zoom = safeImage;
  card._product = p;

  card.innerHTML =
    '<div class="zoom-icon" data-action="zoom"><svg viewBox="0 0 24 24" fill="none" stroke="#0b0b0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg></div>' +
    '<div class="qc-icon" data-action="qc"><svg viewBox="0 0 24 24" fill="none" stroke="#0b0b0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div>' +
    (p.tag ? '<div class="' + tagClass + '">' + escapeHtml(p.tag) + '</div>' : '') +
    '';

  const media = document.createElement('div');
  media.className = 'card-media';
  media.innerHTML = card.innerHTML;
  card.innerHTML = '<div class="product-title">' + escapeHtml(safeName) + '</div>' +
    '<div class="card-foot"><div class="card-price"><span class="product-price-usd">' + escapeHtml(priceData.usd) + '</span><span class="product-price-pln">' + escapeHtml(priceData.pln) + '</span></div><span class="product-category-label">' + escapeHtml(localizedCat) + '</span></div>';
  card.prepend(media);

  const img = createImg(safeImage, safeName, { className: 'product-image', eager: isEager });
  media.prepend(img);
  return card;
}

document.addEventListener('click', (e) => {
  const actionEl = e.target.closest('[data-action]');
  if (actionEl) {
    const card = actionEl.closest('.product-card, .featured-card, .slider-item');
    if (!card) return;
    e.stopPropagation();
    e.preventDefault();
    if (actionEl.dataset.action === 'zoom') openLightbox(card.dataset.zoom || '');
    else if (actionEl.dataset.action === 'qc') openQCPopup(card.dataset.qcUrl || '', card.dataset.name || '', card.dataset.image || '', card.dataset.price || '');
    return;
  }
  const card = e.target.closest('.product-card, .featured-card, .slider-item');
  if (card && card._product) { openProductDetail(card._product); return; }
  if (card && card.dataset.link && card.dataset.link !== '#') {
    const safe = sanitizeUrl(card.dataset.link);
    if (safe) window.open(safe, '_blank', 'noopener,noreferrer');
  }
}, { passive: false });

// Środkowy przycisk myszy (scroll-klik) na produkcie -> szczegóły produktu w nowej karcie
document.addEventListener('mousedown', (e) => {
  if (e.button !== 1) return;
  if (e.target.closest('.product-card, .featured-card, .slider-item')) e.preventDefault(); // wyłącza kółko autoscrolla
}, { passive: false });
document.addEventListener('auxclick', (e) => {
  if (e.button !== 1) return;
  if (e.target.closest('[data-action]')) return;
  const card = e.target.closest('.product-card, .featured-card, .slider-item');
  if (!card || !card._product) return;
  e.preventDefault();
  const url = location.href.split('#')[0] + pdHashFor(card._product);
  window.open(url, '_blank', 'noopener');
}, { passive: false });

// ============================================
// LAZY RENDER PRODUKTÓW
// ============================================
const gridSentinel = $('gridSentinel');
let gridObserver = null;

function setupGridObserver() {
  if (!gridSentinel) return;
  if (gridObserver) gridObserver.disconnect();
  gridObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && state.renderedCount < state.filteredProducts.length) {
        renderNextProductBatch();
      }
    }
  }, { rootMargin: '600px', threshold: 0 });
  gridObserver.observe(gridSentinel);
}

function renderNextProductBatch() {
  const grid = $('grid');
  if (!grid) return;
  const start = state.renderedCount;
  const end = Math.min(start + CONFIG.PRODUCTS_PER_PAGE, state.filteredProducts.length);
  if (start >= end) return;
  const fragment = document.createDocumentFragment();
  for (let i = start; i < end; i++) {
    fragment.appendChild(buildProductCard(state.filteredProducts[i], 'product-card'));
  }
  grid.appendChild(fragment);
  state.renderedCount = end;
}

function renderGrid(items) {
  const grid = $('grid');
  if (!grid) return;
  const itemCount = $('itemCount');
  if (itemCount) itemCount.textContent = items.length + ' ' + (translations[state.currentLanguage].items || 'itemów');
  state.filteredProducts = items;
  state.renderedCount = 0;
  eagerImageCounter = 0;
  grid.innerHTML = '';
  if (items.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#71717a;">Brak produktów.</div>';
    return;
  }
  renderNextProductBatch();
}

function applyFiltersAndSort() {
  const minPrice = parseFloat($('priceMin')?.value) || 0;
  const maxPrice = parseFloat($('priceMax')?.value) || Infinity;
  const sortValue = $('sortSelect')?.value || 'default';

  const cacheKey = filterCache.key(state.currentCategory, state.currentSubcategory, state.searchQuery, minPrice, maxPrice, sortValue);
  const cached = filterCache.get(cacheKey);
  if (cached) {
    renderGrid(cached);
    return;
  }

  let filtered = products.filter(p => {
    const pricePLN = usdToPln(p.price);
    const matchesCategory = (state.currentCategory === "All" || p.category === state.currentCategory);
    const matchesSubcategory = !state.currentSubcategory || p.subcategory === state.currentSubcategory;
    const matchesSearch = !state.searchQuery || p.name.toLowerCase().includes(state.searchQuery);
    const matchesPrice = pricePLN >= minPrice && pricePLN <= maxPrice;
    return matchesCategory && matchesSubcategory && matchesSearch && matchesPrice;
  });

  if (sortValue === "asc") {
    filtered.sort((a, b) => usdToPln(a.price) - usdToPln(b.price));
  } else if (sortValue === "desc") {
    filtered.sort((a, b) => usdToPln(b.price) - usdToPln(a.price));
  } else {
    filtered = sortByName(filtered);
  }

  filterCache.set(cacheKey, filtered);
  renderGrid(filtered);
}

const applyFiltersDebounced = debounce(applyFiltersAndSort, CONFIG.FILTER_DEBOUNCE);

const handleSearch = debounce(() => {
  const main = $('search')?.value || '';
  const global = $('globalSearch')?.value || '';
  state.searchQuery = (main || global).toLowerCase().trim();
  applyFiltersAndSort();
}, CONFIG.SEARCH_DEBOUNCE);

window.handleSearch = handleSearch;
window.applyFiltersAndSort = applyFiltersAndSort;

function clearPriceFilters() {
  const min = $('priceMin'); if (min) min.value = "";
  const max = $('priceMax'); if (max) max.value = "";
  state.currentSubcategory = null;
  const subContainer = $('subcategoriesContainer');
  if (subContainer) {
    $$('.subcategory-chip', subContainer).forEach(b => b.classList.remove('active'));
  }
  applyFiltersAndSort();
}
window.clearPriceFilters = clearPriceFilters;

function quickGoToCategory(cat) {
  state.currentCategory = cat;
  state.currentSubcategory = null;
  renderCategories();
  switchView('products');
  applyFiltersAndSort();
}
window.quickGoToCategory = quickGoToCategory;

function renderLiveResults(query) {
  const container = $('liveSearchResults');
  if (!container) return;
  const q = (query || '').trim().toLowerCase();
  if (q.length < 2) { container.classList.remove('active'); container.innerHTML = ''; return; }
  const matches = products.filter(p => p.name.toLowerCase().includes(q)).slice(0, 8);
  if (matches.length === 0) {
    container.innerHTML = '<div class="live-search-empty">Brak wyników dla "' + escapeHtml(query) + '"</div>';
    container.classList.add('active');
    return;
  }
  const fragment = document.createDocumentFragment();
  matches.forEach(p => {
    const catMap = categoryMapping.find(c => c.techName === p.category);
    const localizedCat = catMap ? translations[state.currentLanguage][catMap.translationKey] : p.category;
    const priceData = formatPrice(p.price);
    const row = document.createElement('div');
    row.className = 'live-search-item';
    row.innerHTML = '<div class="live-search-thumb"></div><div class="live-search-info"><div class="live-search-name">' + escapeHtml(p.name) + '</div><div class="live-search-cat">' + escapeHtml(localizedCat) + '</div></div><div class="live-search-price">' + escapeHtml(priceData.usd) + '</div>';
    const thumb = row.querySelector('.live-search-thumb');
    if (thumb) { const img = createImg(p.image, p.name); thumb.appendChild(img); }
    row.addEventListener('click', () => {
      const link = sanitizeUrl(state.preferredAgent === 'kakobuy' ? p.linkKakobuy : p.linkUsfans);
      if (typeof openProductDetail === 'function') openProductDetail(p);
      else if (link && link !== '#') window.open(link, '_blank', 'noopener,noreferrer');
      else {
        state.searchQuery = p.name.toLowerCase();
        const mainSearch = $('search'); if (mainSearch) mainSearch.value = p.name;
        const homeSearch = $('homeSearch'); if (homeSearch) homeSearch.value = p.name;
        switchView('products'); applyFiltersAndSort();
      }
      container.classList.remove('active');
    });
    fragment.appendChild(row);
  });
  container.innerHTML = '';
  container.appendChild(fragment);
  container.classList.add('active');
}

const handleHomeSearch = debounce((val) => {
  state.searchQuery = (val || '').toLowerCase().trim();
  const mainSearch = $('search'); if (mainSearch) mainSearch.value = val || '';
  renderLiveResults(val);
}, 150);
window.handleHomeSearch = handleHomeSearch;

function submitHomeSearch() {
  const val = $('homeSearch')?.value?.trim() || '';
  const container = $('liveSearchResults');
  if (container) container.classList.remove('active');
  if (!val) return;
  state.searchQuery = val.toLowerCase();
  const mainSearch = $('search'); if (mainSearch) mainSearch.value = val;
  switchView('products');
  applyFiltersAndSort();
}
window.submitHomeSearch = submitHomeSearch;

document.addEventListener('click', (e) => {
  const container = $('liveSearchResults');
  const wrapper = document.querySelector('.home-search-wrapper');
  if (!container || !wrapper) return;
  if (!wrapper.contains(e.target)) container.classList.remove('active');
});

// ============================================
// HERO CAROUSEL
// ============================================
const HERO_SLIDES = [
  {
    id: 'favourite',
    variant: 'purple',
    type: 'featured',
    badge: 'FIND NA DZIŚ',
    title: 'Twój nowy<br>favourite czeka.',
    sub: 'Mały detal. Duża zmiana w Twoim outfcie.',
    btnText: 'Zobacz finda',
    btnAction: 'products'
  },
  {
    id: 'care40',
    variant: 'deal',
    type: 'promo',
    badge: 'OFERTA DLA NOWYCH UŻYTKOWNIKÓW',
    title: 'Do <span class="hero-highlight">-40%</span><br>na wysyłkę',
    sub: 'Załóż konto w USFans z linku ArchiveReps i odbierz pakiet startowy.',
    btnText: 'Odbieram',
    btnAction: 'register',
    product: { text: '-40%', label: '2KG FREE' }
  }
];

function pickHeroProduct() {
  if (products.length === 0) return null;
  const bestPool = products.filter(p => p.tag && p.tag.toUpperCase().includes('BEST'));
  const heroPool = bestPool.length >= 5 ? bestPool : products;
  return heroPool[Math.floor(Math.random() * heroPool.length)];
}

function buildHeroSlides() {
  const card = $('homeFeaturedCard');
  if (!card) return;
  card.querySelectorAll('.home-featured-slide').forEach(s => s.remove());
  const dotsContainer = $('homeFeaturedDots');
  if (dotsContainer) dotsContainer.innerHTML = '';

  state.heroFeaturedProduct = pickHeroProduct();

  const fragment = document.createDocumentFragment();
  HERO_SLIDES.forEach((slide, i) => {
    const el = document.createElement('div');
    el.className = 'home-featured-slide slide-' + slide.variant + (i === 0 ? ' active' : '');
    el.dataset.slideIndex = String(i);
    el.dataset.slideId = slide.id;
    if (slide.type === 'featured') {
      const productImg = state.heroFeaturedProduct?.image || '';
      const productTag = (state.heroFeaturedProduct?.tag || 'R1').toUpperCase();
      const productName = state.heroFeaturedProduct?.name || 'Produkt';
      el.innerHTML =
        '<div class="home-featured-bg"></div>' +
        '<div class="home-featured-content">' +
          '<div class="home-featured-badge"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg><span>' + slide.badge + '</span></div>' +
          '<h2 class="home-featured-title">' + slide.title + '</h2>' +
          '<p class="home-featured-sub">' + slide.sub + '</p>' +
          '<button class="home-featured-btn" data-hero-action="' + slide.btnAction + '"><span>' + slide.btnText + '</span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>' +
        '</div>' +
        '<div class="home-featured-product" data-hero-product>' +
          '<div class="home-featured-product-img"></div>' +
          '<div class="home-featured-product-label"><span>' + productTag + '</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></div>' +
        '</div>';
      const imgSlot = el.querySelector('.home-featured-product-img');
      if (imgSlot && productImg) {
        const img = createImg(productImg, productName, { eager: true });
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        imgSlot.appendChild(img);
      }
      const productBox = el.querySelector('[data-hero-product]');
      if (productBox && state.heroFeaturedProduct) {
        productBox.style.cursor = 'pointer';
        productBox.addEventListener('click', (e) => {
          e.stopPropagation();
          openProductDetail(state.heroFeaturedProduct);
        }, { passive: true });
      }
    } else {
      el.innerHTML =
        '<div class="home-featured-bg"></div>' +
        '<div class="home-featured-content">' +
          '<div class="home-featured-badge"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg><span>' + slide.badge + '</span></div>' +
          '<h2 class="home-featured-title">' + slide.title + '</h2>' +
          '<p class="home-featured-sub">' + slide.sub + '</p>' +
          '<button class="home-featured-btn" data-hero-action="' + slide.btnAction + '"><span>' + slide.btnText + '</span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>' +
        '</div>' +
        '<div class="home-featured-product">' +
          '<div class="home-featured-product-img">' + slide.product.text + '</div>' +
          '<div class="home-featured-product-label"><span>' + slide.product.label + '</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></div>' +
        '</div>';
    }
    el.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hero-action]');
      if (!btn) return;
      handleHeroAction(btn.dataset.heroAction);
    }, { passive: true });
    fragment.appendChild(el);
    if (dotsContainer) {
      const dot = document.createElement('span');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.dataset.dotIndex = String(i);
      dot.addEventListener('click', () => goToHeroSlide(i), { passive: true });
      dotsContainer.appendChild(dot);
    }
  });
  card.appendChild(fragment);
  state.heroSlideIndex = 0;
  startHeroRotation();
}

function goToHeroSlide(index) {
  const slides = document.querySelectorAll('.home-featured-slide');
  if (!slides.length) return;
  const total = slides.length;
  index = ((index % total) + total) % total;
  slides.forEach((s, i) => {
    s.classList.remove('active', 'exit-left');
    if (i === index) s.classList.add('active');
    else if (i < index) s.classList.add('exit-left');
  });
  document.querySelectorAll('.home-featured-dots .dot').forEach((d, i) => d.classList.toggle('active', i === index));
  state.heroSlideIndex = index;
}
function nextHeroSlide() { goToHeroSlide(state.heroSlideIndex + 1); }
function startHeroRotation() { stopHeroRotation(); state.heroTimer = setInterval(nextHeroSlide, CONFIG.HERO_ROTATION_INTERVAL); }
function stopHeroRotation() { if (state.heroTimer) { clearInterval(state.heroTimer); state.heroTimer = null; } }

function handleHeroAction(action) {
  if (action === 'register') {
    window.open('https://usfans.com/register?ref=archivee', '_blank', 'noopener,noreferrer');
    showToast('Otwieram rejestrację USFans...');
  } else if (action === 'copy') {
    copyCode();
    showToast('Skopiowano kod: CARE40');
  } else if (action === 'products') {
    switchView('products');
  } else if (action === 'agent') {
    showAgentPopup();
  }
}

function renderHomeFeatured() { buildHeroSlides(); }

// ============================================
// NAJNOWSZE FINDY
// ============================================
let homeRevealObserver = null;

function setupHomeReveal() {
  const grid = $('homeLatestGrid');
  if (!grid) return;
  if (homeRevealObserver) { homeRevealObserver.disconnect(); }
  else {
    homeRevealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          setTimeout(() => {
            card.classList.add('revealed');
            setTimeout(() => { card.style.willChange = 'auto'; }, 1000);
          }, i * CONFIG.HOME_REVEAL_STAGGER);
          homeRevealObserver.unobserve(card);
        }
      });
    }, { rootMargin: '0px 0px -80px 0px', threshold: 0.15 });
  }
  grid.querySelectorAll('.product-card').forEach(card => {
    card.classList.remove('revealed');
    card.style.willChange = 'opacity, transform';
    homeRevealObserver.observe(card);
  });
}

function renderHomeLatest() {
  const grid = $('homeLatestGrid');
  if (!grid) return;
  if (products.length === 0) return;
  const heroName = state.heroFeaturedProduct?.name;
  const heroImage = state.heroFeaturedProduct?.image;
  let pool = products.filter(p => {
    if (heroName && p.name === heroName) return false;
    if (heroImage && p.image === heroImage) return false;
    return true;
  });
  if (pool.length < 4) pool = products.slice();
  const latest = shuffleArray(pool).slice(0, 4);
  state.latestShownNames = new Set(latest.map(p => p.name));
  const fragment = document.createDocumentFragment();
  latest.forEach(p => fragment.appendChild(buildProductCard(p, 'product-card')));
  grid.innerHTML = '';
  grid.appendChild(fragment);
  requestAnimationFrame(() => setupHomeReveal());
}

function renderHomeSellers() {
  const row = $('homeSellersRow');
  if (!row) return;
  if (sellers.length === 0) return;
  const top = sellers.slice().sort((a, b) => b.rating - a.rating).slice(0, 4);
  const fragment = document.createDocumentFragment();
  top.forEach(s => {
    const link = document.createElement('a');
    link.className = 'home-seller-mini';
    link.href = sanitizeUrl(s.link);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.innerHTML = '<div class="home-seller-mini-avatar">' + escapeHtml(s.name.charAt(0).toUpperCase()) + '</div><div class="home-seller-mini-info"><div class="home-seller-mini-name">' + escapeHtml(s.name) + '</div><div class="home-seller-mini-rating">★ ' + escapeHtml(String(s.rating)) + '/10</div></div>';
    fragment.appendChild(link);
  });
  row.innerHTML = '';
  row.appendChild(fragment);
}

// ============================================
// KATEGORIE + TAGI
// ============================================
let lastRenderedCategory = null;
let lastRenderedSubcategory = null;

function renderCategories() {
  const container = $('categoriesContainer');
  const subContainer = $('subcategoriesContainer');
  const subGroup = $('subcategoryFilterGroup');
  if (!container) return;

  if (lastRenderedCategory === state.currentCategory && container.children.length > 0) {
    $$('.category-chip', container).forEach((btn, i) =>
      btn.classList.toggle('active', categoryMapping[i].techName === state.currentCategory)
    );
  } else {
    lastRenderedCategory = state.currentCategory;
    const fragment = document.createDocumentFragment();
    categoryMapping.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "category-chip" + (state.currentCategory === cat.techName ? " active" : "");
      if (cat.techName === "Girls") btn.classList.add("category-girls");
      btn.textContent = translations[state.currentLanguage][cat.translationKey] || cat.techName;
      btn.addEventListener("click", () => {
        state.currentCategory = cat.techName;
        state.currentSubcategory = null;
        lastRenderedSubcategory = null;
        renderCategories();
        applyFiltersAndSort();
      }, { passive: true });
      fragment.appendChild(btn);
    });
    container.innerHTML = '';
    container.appendChild(fragment);
  }

  if (!subContainer || !subGroup) return;
  const subs = subcategoryConfig[state.currentCategory];
  
  if (!subs || subs.length === 0) {
    subContainer.innerHTML = '';
    subGroup.style.display = 'none';
    lastRenderedSubcategory = null;
    return;
  }
  
  subGroup.style.display = 'flex';

  if (lastRenderedSubcategory === state.currentCategory && subContainer.children.length > 0) {
    $$('.subcategory-chip', subContainer).forEach(btn =>
      btn.classList.toggle('active', btn.dataset.sub === state.currentSubcategory)
    );
    return;
  }
  lastRenderedSubcategory = state.currentCategory;
  const subFragment = document.createDocumentFragment();
  subs.forEach(sub => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'subcategory-chip' + (state.currentSubcategory === sub.key ? ' active' : '');
    btn.dataset.sub = sub.key;
    btn.textContent = sub.label;
    btn.addEventListener('click', () => {
      state.currentSubcategory = (state.currentSubcategory === sub.key) ? null : sub.key;
      $$('.subcategory-chip', subContainer).forEach(b =>
        b.classList.toggle('active', b.dataset.sub === state.currentSubcategory)
      );
      applyFiltersAndSort();
    }, { passive: true });
    subFragment.appendChild(btn);
  });
  subContainer.innerHTML = '';
  subContainer.appendChild(subFragment);
}

// ============================================
// SPRZEDAWCY
// ============================================
function renderSellers() {
  const grid = $('sellersGrid');
  if (!grid) return;
  const search = ($('sellerSearch')?.value || '').toLowerCase();
  const filtered = sellers.filter(s => {
    const matchCat = state.currentSellerCategory === 'all' || s.category === state.currentSellerCategory;
    const matchSearch = !search || s.name.toLowerCase().includes(search) || s.description.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  if (filtered.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#71717a;">Brak sprzedawców.</div>';
    return;
  }
  const fragment = document.createDocumentFragment();
  filtered.forEach(s => {
    const stars = '★'.repeat(Math.floor(s.rating / 2)) + '☆'.repeat(5 - Math.floor(s.rating / 2));
    const card = document.createElement('div');
    card.className = 'seller-card';
    card.innerHTML = '<div class="seller-card-header"><span class="seller-card-name">' + escapeHtml(s.name) + '</span><span class="seller-card-badge best">' + escapeHtml(s.badge) + '</span></div><p class="seller-card-desc">' + escapeHtml(s.description) + '</p><div class="seller-card-footer"><div class="seller-card-rating"><span class="stars">' + stars + '</span><span>' + escapeHtml(String(s.rating)) + '/10</span></div><a href="' + escapeHtml(sanitizeUrl(s.link)) + '" target="_blank" rel="noopener noreferrer" class="seller-card-btn">Zobacz →</a></div>';
    fragment.appendChild(card);
  });
  grid.innerHTML = '';
  grid.appendChild(fragment);
}

function filterSellers() { renderSellers(); }
function filterSellersByCategory(cat) {
  state.currentSellerCategory = cat;
  $$('.seller-filter-chip').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  renderSellers();
}
window.filterSellers = filterSellers;
window.filterSellersByCategory = filterSellersByCategory;

// ============================================
// SLIDER
// ============================================
function renderSlider() {
  const track = $('sliderTrack');
  if (!track) return;
  const items = products.slice().reverse().slice(0, CONFIG.SLIDER_ITEMS);
  const fragment = document.createDocumentFragment();
  items.forEach(p => fragment.appendChild(buildProductCard(p, 'slider-item')));
  track.innerHTML = '';
  track.appendChild(fragment);
  updateSlidesPerView();
  updateSlider();
}
function updateSlidesPerView() {
  const w = window.innerWidth;
  state.slidesPerView = w < 480 ? 2 : w < 768 ? 3 : w < 992 ? 4 : w < 1200 ? 5 : 6;
}
function updateSlider() {
  const track = $('sliderTrack');
  if (!track) return;
  const total = track.children.length;
  const maxSlide = Math.max(0, total - state.slidesPerView);
  if (state.currentSlide > maxSlide) state.currentSlide = maxSlide;
  const itemW = track.children[0]?.offsetWidth || 0;
  track.style.transform = 'translate3d(-' + state.currentSlide * (itemW + 16) + 'px, 0, 0)';
  const prev = $('sliderPrev'), next = $('sliderNext');
  if (prev) prev.disabled = state.currentSlide === 0;
  if (next) next.disabled = state.currentSlide >= maxSlide;
}
function slidePrev() { if (state.currentSlide > 0) { state.currentSlide--; updateSlider(); } }
function slideNext() {
  const track = $('sliderTrack');
  if (!track) return;
  const maxSlide = Math.max(0, track.children.length - state.slidesPerView);
  if (state.currentSlide < maxSlide) { state.currentSlide++; updateSlider(); }
}

// ============================================
// PROMO
// ============================================
function renderPromotions() {
  const grid = $('promoGrid');
  if (!grid) return;
  if (promotions.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#71717a;">Brak promocji.</div>';
    return;
  }
  const fragment = document.createDocumentFragment();
  promotions.forEach((p, idx) => {
    let tagClass = 'promo-card-v2-tag';
    if (p.tag && p.tag.toUpperCase().includes('BEST')) tagClass += ' best';
    else if (p.tag && p.tag.toUpperCase().includes('PROMO')) tagClass += ' promo';
    const card = document.createElement('div');
    card.className = 'promo-card-v2';
    card.dataset.promoIndex = String(idx);
    card.innerHTML = '<div class="' + tagClass + '">' + escapeHtml(p.tag || 'PROMO') + '</div><div class="promo-card-v2-batch">' + escapeHtml(p.batch || 'BATCH') + '</div><div class="promo-card-v2-overlay"><div class="promo-card-v2-bottom"><div class="promo-card-v2-meta"><div class="promo-card-v2-title">' + escapeHtml(p.name) + '</div><div class="promo-card-v2-price">' + escapeHtml(p.pricePLN || p.price) + '</div></div></div></div>';
    const img = createImg(p.image, p.name, { className: 'promo-card-v2-img' });
    card.insertBefore(img, card.firstChild);
    card.addEventListener('click', () => openPromoDetails(idx), { passive: true });
    fragment.appendChild(card);
  });
  grid.innerHTML = '';
  grid.appendChild(fragment);
}

function openPromoDetails(index) {
  const promo = promotions[index];
  if (!promo) return;
  const overlay = $('promoDetailsOverlay');
  if (!overlay) return;
  const img = $('promoDetailsImage'), hero = $('promoDetailsHero');
  if (img && hero) {
    const url = sanitizeUrl(promo.image);
    if (url) { setImageSrc(img, url); hero.style.display = 'block'; }
    else hero.style.display = 'none';
  }
  const title = $('promoDetailsTitle'); if (title) title.textContent = promo.name || 'Promocja';
  const price = $('promoDetailsPrice'); if (price) price.textContent = promo.pricePLN || promo.price || '';
  const batch = $('promoDetailsBatch'); if (batch) batch.textContent = promo.batch || 'BATCH';
  const list = $('promoDetailsList');
  if (list) {
    list.innerHTML = '';
    const stars = '★'.repeat(Math.floor((promo.rating || 10) / 2));
    const info = document.createElement('div');
    info.className = 'outfit-details-item';
    info.innerHTML = '<div class="outfit-details-item-image" style="display:flex;align-items:center;justify-content:center;font-size:22px;">🏷️</div><div class="outfit-details-item-info"><div class="outfit-details-item-tag">' + escapeHtml(promo.tag || 'promo') + '</div><div class="outfit-details-item-name">' + escapeHtml(promo.name) + '</div><div class="outfit-details-item-price">' + stars + ' ' + escapeHtml(String(promo.rating || 10)) + '/10</div></div>';
    list.appendChild(info);
    const linkRow = document.createElement('div');
    linkRow.className = 'outfit-details-item';
    linkRow.innerHTML = '<div class="outfit-details-item-image" style="display:flex;align-items:center;justify-content:center;font-size:22px;">🔗</div><div class="outfit-details-item-info"><div class="outfit-details-item-tag">link</div><div class="outfit-details-item-name">Przejdź do oferty</div><div class="outfit-details-item-price">' + escapeHtml(promo.pricePLN || promo.price) + '</div></div>';
    list.appendChild(linkRow);
    list._promoLink = sanitizeUrl(promo.link);
  }
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closePromoDetails() {
  const overlay = $('promoDetailsOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}
window.closePromoDetails = closePromoDetails;
function addPromoToCart() {
  const list = $('promoDetailsList');
  if (list && list._promoLink && list._promoLink !== '#') window.open(list._promoLink, '_blank', 'noopener,noreferrer');
  closePromoDetails();
}
window.addPromoToCart = addPromoToCart;

// ============================================
// OUTFITY
// ============================================
const OUTFIT_SLOTS = { tshirt: ['Tshirts'], pants: ['Pants', 'Shorts'], hoodie: ['Hoodies', 'Jackets'], shoes: ['Shoes'] };
const OUTFIT_SLOT_LABELS = { hoodie: 'BLUZA', tshirt: 'KOSZULKA', pants: 'SPODNIE', shoes: 'BUTY' };
let outfitMachineOpen = false;
let currentGeneratedOutfit = {};

function renderOutfitsGrid() {
  const grid = $('outfitsGrid'), countLabel = $('outfitsCountLabel');
  if (!grid) return;
  const hardcodedIds = new Set(outfits.map(o => String(o.id)));
  const all = [...outfits, ...savedOutfits];
  if (countLabel) countLabel.textContent = all.length + '+';
  if (all.length === 0) {
    grid.innerHTML = '<div class="outfits-empty"><p>Brak outfitów</p><span>Wylosuj outfit w Outfit Machine albo dodaj własny w kodzie</span></div>';
    return;
  }
  const fragment = document.createDocumentFragment();
  all.forEach(outfit => {
    const items = outfit.items || [];
    const total = items.reduce((s, i) => s + parsePrice(i.price), 0);
    const totalPLN = Math.round(total * CONFIG.USD_TO_PLN);
    const image = sanitizeUrl(outfit.image || (items[0] && items[0].image) || '');
    const isHardcoded = hardcodedIds.has(String(outfit.id));
    const card = document.createElement('div');
    card.className = 'outfit-card' + (isHardcoded ? '' : ' is-custom');
    card.dataset.outfitId = String(outfit.id);
    card.innerHTML = (image ? '<img class="outfit-card-img" src="' + escapeHtml(image) + '" alt="' + escapeHtml(outfit.title || 'Outfit') + '" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : '') +
      '<div class="outfit-card-items-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg><span>' + items.length + '</span></div>' +
      (isHardcoded ? '' : '<div class="outfit-card-custom-tag">Twój</div><div class="outfit-card-delete" data-action="delete-outfit" data-outfit-id="' + escapeHtml(String(outfit.id)) + '" title="Usuń"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></svg></div>') +
      '<div class="outfit-card-overlay"><div class="outfit-card-bottom"><div class="outfit-card-meta"><div class="outfit-card-title">' + escapeHtml(outfit.title || 'Outfit') + '</div><div class="outfit-card-price">' + totalPLN + ' zł</div></div></div></div>';
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="delete-outfit"]')) return;
      openOutfitDetails(String(outfit.id));
    }, { passive: true });
    fragment.appendChild(card);
  });
  grid.innerHTML = '';
  grid.appendChild(fragment);
}

document.addEventListener('click', (e) => {
  const del = e.target.closest('[data-action="delete-outfit"]');
  if (!del) return;
  e.stopPropagation();
  e.preventDefault();
  deleteSavedOutfit(del.dataset.outfitId);
});

function deleteSavedOutfit(id) {
  if (!confirm('Usunąć ten outfit?')) return;
  savedOutfits = savedOutfits.filter(o => String(o.id) !== String(id));
  localStorage.setItem('savedOutfits', JSON.stringify(savedOutfits));
  renderOutfitsGrid();
  showToast('Usunięto outfit');
}
window.deleteSavedOutfit = deleteSavedOutfit;

function openOutfitDetails(outfitId) {
  const all = [...outfits, ...savedOutfits];
  const outfit = all.find(o => String(o.id) === String(outfitId));
  if (!outfit) return;
  const overlay = $('outfitDetailsOverlay');
  if (!overlay) return;
  const img = $('outfitDetailsImage'), hero = $('outfitDetailsHero');
  const items = outfit.items || [];
  const total = items.reduce((s, i) => s + parsePrice(i.price), 0);
  const totalPLN = Math.round(total * CONFIG.USD_TO_PLN);
  const imageUrl = sanitizeUrl(outfit.image || (items[0] && items[0].image) || '');
  if (img && hero) {
    if (imageUrl) { setImageSrc(img, imageUrl); hero.style.display = 'block'; }
    else hero.style.display = 'none';
  }
  const title = $('outfitDetailsTitle'); if (title) title.textContent = outfit.title || 'Outfit';
  const totalEl = $('outfitDetailsTotal'); if (totalEl) totalEl.textContent = totalPLN + ' zł';
  const countEl = $('outfitDetailsCount'); if (countEl) countEl.textContent = items.length + ' ' + (items.length === 1 ? 'item' : 'itemów');
  const list = $('outfitDetailsList');
  if (list) {
    const fragment = document.createDocumentFragment();
    items.forEach((item, idx) => {
      const pricePLN = Math.round(parsePrice(item.price) * CONFIG.USD_TO_PLN);
      const row = document.createElement('div');
      row.className = 'outfit-details-item';
      row.innerHTML = '<div class="outfit-details-item-image"></div><div class="outfit-details-item-info"><div class="outfit-details-item-tag">' + escapeHtml((item.category || 'item').toLowerCase()) + '</div><div class="outfit-details-item-name">' + escapeHtml(item.name) + '</div><div class="outfit-details-item-price">' + pricePLN + ' zł</div></div><div class="outfit-details-item-actions"><button class="outfit-details-icon-btn" data-action="open-item" data-item-idx="' + idx + '" title="Dodaj do koszyka"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></button><button class="outfit-details-icon-btn" data-action="open-item-link" data-item-idx="' + idx + '" title="Otwórz link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/></svg></button></div>';
      const imgSlot = row.querySelector('.outfit-details-item-image');
      if (imgSlot) imgSlot.appendChild(createImg(item.image, item.name));
      fragment.appendChild(row);
    });
    list.innerHTML = '';
    list.appendChild(fragment);
    list._outfitItems = items;
  }
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action="open-item"], [data-action="open-item-link"]');
  if (!btn) return;
  const list = $('outfitDetailsList');
  if (!list || !list._outfitItems) return;
  const idx = parseInt(btn.dataset.itemIdx, 10);
  if (isNaN(idx)) return;
  const item = list._outfitItems[idx];
  if (!item) return;
  if (btn.dataset.action === 'open-item-link') {
    const link = sanitizeUrl(state.preferredAgent === 'kakobuy' ? item.linkKakobuy : item.linkUsfans);
    const fallback = link || sanitizeUrl(item.linkUsfans) || sanitizeUrl(item.linkKakobuy);
    if (fallback && fallback !== '#') window.open(fallback, '_blank', 'noopener,noreferrer');
  } else {
    showToast('Dodano: ' + item.name);
  }
}, { passive: true });

function closeOutfitDetails() {
  const overlay = $('outfitDetailsOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}
window.closeOutfitDetails = closeOutfitDetails;
function addAllToCart() {
  const title = $('outfitDetailsTitle')?.textContent || 'Outfit';
  showToast('Dodano: ' + title);
  closeOutfitDetails();
}
window.addAllToCart = addAllToCart;

function getProductsBySlot(slotKey) {
  let pool = products.filter(p => OUTFIT_SLOTS[slotKey].includes(p.category));
  if (pool.length < 5 && slotKey === 'hoodie') {
    pool = products.filter(p => ['Hoodies', 'Jackets', 'Tshirts'].includes(p.category));
  }
  return pool;
}

function renderSlot(slotKey, product) {
  const slotEl = $('slot-' + slotKey);
  if (!slotEl) return;
  slotEl.classList.remove('shuffling', 'loading', 'revealed', 'flash');
  if (!product) {
    slotEl.classList.remove('has-item');
    slotEl.innerHTML = '<div class="outfits-slot-empty">' + OUTFIT_SLOT_LABELS[slotKey] + '</div>';
    slotEl.onclick = null;
    return;
  }
  slotEl.classList.add('has-item');
  slotEl.innerHTML = '';
  const img = createImg(product.image, product.name);
  slotEl.appendChild(img);
  const info = document.createElement('div');
  info.className = 'outfits-slot-info';
  info.textContent = product.name;
  slotEl.appendChild(info);
  slotEl.onclick = function (e) {
    e.stopPropagation();
    const link = sanitizeUrl(state.preferredAgent === 'kakobuy' ? product.linkKakobuy : product.linkUsfans);
    if (link && link !== '#') window.open(link, '_blank', 'noopener,noreferrer');
  };
}

function generateRandomOutfit() {
  const slots = ['hoodie', 'tshirt', 'pants', 'shoes'];
  const hint = $('outfitsMachineHint'), hintText = $('outfitsHintText'), saveBtn = $('outfitsSaveBtn');
  if (saveBtn) saveBtn.classList.remove('ready');
  if (hint) hint.classList.add('loading');
  if (hintText) hintText.textContent = 'Losowanie outfitów...';
  const pools = {};
  slots.forEach(slotKey => { pools[slotKey] = getProductsBySlot(slotKey); });
  slots.forEach(slotKey => {
    const slotEl = $('slot-' + slotKey);
    if (!slotEl) return;
    const pool = pools[slotKey];
    if (pool.length === 0) return;
    slotEl.classList.add('shuffling');
    slotEl._shuffleInterval = setInterval(() => {
      const randomP = pool[Math.floor(Math.random() * pool.length)];
      const oldImg = slotEl.querySelector('img');
      if (oldImg) oldImg.src = sanitizeUrl(randomP.image);
      else {
        slotEl.innerHTML = '';
        const img = createImg(randomP.image, randomP.name);
        slotEl.appendChild(img);
      }
    }, 60);
  });
  setTimeout(() => {
    const newOutfit = {};
    slots.forEach((slotKey, i) => {
      const slotEl = $('slot-' + slotKey);
      if (slotEl && slotEl._shuffleInterval) { clearInterval(slotEl._shuffleInterval); delete slotEl._shuffleInterval; }
      const pool = pools[slotKey];
      const product = pool[Math.floor(Math.random() * pool.length)] || null;
      newOutfit[slotKey] = product;
      setTimeout(() => {
        if (slotEl) {
          slotEl.classList.remove('shuffling', 'loading');
          slotEl.classList.add('revealed');
          setTimeout(() => slotEl.classList.add('flash'), 50);
          setTimeout(() => slotEl.classList.remove('flash'), 800);
        }
        renderSlot(slotKey, product);
      }, i * 100);
    });
    currentGeneratedOutfit = newOutfit;
    state.currentOutfit = newOutfit;
    setTimeout(() => {
      if (hint) hint.classList.remove('loading');
      if (hintText) hintText.textContent = 'Outfit gotowy! Możesz go zapisać.';
      if (saveBtn) saveBtn.classList.add('ready');
    }, slots.length * 100 + 300);
  }, 500);
}
window.generateRandomOutfit = generateRandomOutfit;

function openMachinePanel() { const panel = $('outfitsMachinePanel'); if (!panel) return; panel.classList.add('open'); outfitMachineOpen = true; }
function closeMachinePanel() { const panel = $('outfitsMachinePanel'); if (!panel) return; panel.classList.remove('open'); outfitMachineOpen = false; }
function toggleMachinePanel() { if (outfitMachineOpen) closeMachinePanel(); else openMachinePanel(); }
window.openMachinePanel = openMachinePanel;
window.closeMachinePanel = closeMachinePanel;

function saveCurrentOutfit() {
  const outfit = currentGeneratedOutfit;
  if (!outfit || !Object.values(outfit).some(p => p)) { alert('Najpierw wylosuj outfit!'); return; }
  const custom = {
    id: Date.now(), title: 'Losowy outfit',
    image: sanitizeUrl((outfit.hoodie && outfit.hoodie.image) || (outfit.tshirt && outfit.tshirt.image) || ''),
    date: new Date().toLocaleDateString('pl-PL'), custom: false, items: []
  };
  ['hoodie', 'tshirt', 'pants', 'shoes'].forEach(slot => {
    const item = outfit[slot];
    if (item) custom.items.push({ name: item.name, image: item.image, price: item.price, category: item.category, linkKakobuy: item.linkKakobuy, linkUsfans: item.linkUsfans });
  });
  savedOutfits.unshift(custom);
  if (savedOutfits.length > 30) savedOutfits = savedOutfits.slice(0, 30);
  localStorage.setItem('savedOutfits', JSON.stringify(savedOutfits));
  renderOutfitsGrid();
  showToast('Zapisano outfit!');
}
window.saveCurrentOutfit = saveCurrentOutfit;

function initOutfitsPage() {
  const trigger = $('outfitsMachineTrigger'), randomBtn = $('outfitsRandomBtn'), closeBtn = $('outfitsClosePanel'), saveBtn = $('outfitsSaveBtn');
  if (trigger && !trigger._bound) { trigger.addEventListener('click', toggleMachinePanel); trigger._bound = true; }
  if (randomBtn && !randomBtn._bound) { randomBtn.addEventListener('click', generateRandomOutfit); randomBtn._bound = true; }
  if (closeBtn && !closeBtn._bound) { closeBtn.addEventListener('click', closeMachinePanel); closeBtn._bound = true; }
  if (saveBtn && !saveBtn._bound) { saveBtn.addEventListener('click', saveCurrentOutfit); saveBtn._bound = true; }
  renderOutfitsGrid();
}
window.initOutfitsPage = initOutfitsPage;

// ============================================
// KALKULATOR WYSYŁKI
// ============================================
const AGENT_PRICING = {
  usfans: { name: 'USFans', code: 'CARE40', discount: 0.60, minPricePLN: 15, pricePerKgPLN: { PL: 80, DE: 82, FR: 90, ES: 95, IT: 92, UK: 105, US: 130 } },
  kakobuy: { name: 'Kakobuy', code: 'archiverepss', discount: 0.85, minPricePLN: 18, pricePerKgPLN: { PL: 95, DE: 90, FR: 98, ES: 102, IT: 100, UK: 115, US: 140 } },
  superbuy: { name: 'Superbuy', code: null, discount: 1.00, minPricePLN: 20, pricePerKgPLN: { PL: 110, DE: 105, FR: 115, ES: 120, IT: 118, UK: 135, US: 165 } },
  cssbuy: { name: 'CSSBuy', code: null, discount: 1.00, minPricePLN: 18, pricePerKgPLN: { PL: 88, DE: 84, FR: 92, ES: 96, IT: 94, UK: 108, US: 132 } },
  sugargoo: { name: 'Sugargoo', code: null, discount: 1.00, minPricePLN: 18, pricePerKgPLN: { PL: 92, DE: 88, FR: 96, ES: 100, IT: 98, UK: 112, US: 138 } },
  hoobuy: { name: 'HooBuy', code: null, discount: 1.00, minPricePLN: 18, pricePerKgPLN: { PL: 96, DE: 92, FR: 100, ES: 104, IT: 102, UK: 118, US: 145 } },
  allchinabuy: { name: 'AllChinaBuy', code: null, discount: 1.00, minPricePLN: 20, pricePerKgPLN: { PL: 105, DE: 100, FR: 110, ES: 115, IT: 112, UK: 128, US: 155 } },
  orientdig: { name: 'OrientDig', code: null, discount: 1.00, minPricePLN: 18, pricePerKgPLN: { PL: 98, DE: 94, FR: 102, ES: 106, IT: 104, UK: 120, US: 148 } }
};

function switchToolTab(tabName) {
  $$('.tools-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
  $$('.tool-tab-content').forEach(c => c.classList.remove('active'));
  const target = $('toolTab-' + tabName);
  if (target) target.classList.add('active');
  if (tabName === 'shipping') setTimeout(calcShipping, 50);
}
window.switchToolTab = switchToolTab;

function calcShipping() {
  const agentKey = $('shipAgent')?.value || 'usfans';
  const countryKey = $('shipCountry')?.value || 'PL';
  const weightInput = $('shipWeight');
  const weight = Math.max(0.1, parseFloat(weightInput?.value) || 0.1);
  const agent = AGENT_PRICING[agentKey];
  if (!agent) return;
  const pricePerKg = agent.pricePerKgPLN[countryKey] || agent.pricePerKgPLN.PL;
  const priceWithout = Math.max(agent.minPricePLN, pricePerKg * weight);
  const priceWith = agent.discount < 1 ? Math.max(agent.minPricePLN, priceWithout * agent.discount) : null;
  const finalPrice = priceWith !== null ? priceWith : priceWithout;
  const set = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
  set('shipCost', finalPrice.toFixed(0) + ' zł');
  set('shipCostPLN', priceWith !== null ? 'bez kuponu: ' + priceWithout.toFixed(0) + ' zł' : 'cena bazowa');
  set('shipWeightDisplay', weight.toFixed(1) + ' kg');
  set('shipBaseFee', pricePerKg.toFixed(0) + ' zł/kg');
  const resultLabel = document.querySelector('.shipping-result-label');
  if (resultLabel) {
    if (priceWith !== null && agent.code) resultLabel.innerHTML = 'Cena z kuponem <span class="coupon-tag">' + escapeHtml(agent.code) + '</span>';
    else resultLabel.textContent = 'Cena bez kuponu';
  }
  renderCompareList(weight, countryKey);
}
window.calcShipping = calcShipping;

function renderCompareList(weight, countryKey) {
  const list = $('shipCompareList');
  if (!list) return;
  const results = Object.keys(AGENT_PRICING).map(key => {
    const agent = AGENT_PRICING[key];
    const pricePerKg = agent.pricePerKgPLN[countryKey] || agent.pricePerKgPLN.PL;
    const priceWithout = Math.max(agent.minPricePLN, pricePerKg * weight);
    const priceWith = agent.discount < 1 ? priceWithout * agent.discount : null;
    const finalPrice = priceWith !== null ? priceWith : priceWithout;
    return { key, name: agent.name, code: agent.code, priceWithout, priceWith, finalPrice };
  });
  results.sort((a, b) => a.finalPrice - b.finalPrice);
  const cheapest = results[0].finalPrice;
  const fragment = document.createDocumentFragment();
  results.forEach((r, i) => {
    const diff = r.finalPrice - cheapest;
    const diffText = i === 0 ? 'NAJTANIEJ' : '+' + diff.toFixed(0) + ' zł';
    let priceHTML;
    if (r.priceWith !== null) priceHTML = '<span class="compare-row-price-main">' + r.priceWith.toFixed(0) + ' zł</span><span class="compare-row-price-old">' + r.priceWithout.toFixed(0) + ' zł</span>';
    else priceHTML = '<span class="compare-row-price-main">' + r.priceWithout.toFixed(0) + ' zł</span>';
    const row = document.createElement('div');
    row.className = 'compare-row' + (i === 0 ? ' best' : '');
    row.innerHTML = '<div class="compare-row-left"><span class="compare-row-name">' + escapeHtml(r.name) + '</span>' + (r.code ? '<span class="compare-row-code">' + escapeHtml(r.code) + '</span>' : '') + '</div><div class="compare-row-right"><div class="compare-row-prices">' + priceHTML + '</div><span class="compare-row-diff ' + (i === 0 ? 'cheap' : 'more') + '">' + escapeHtml(diffText) + '</span></div>';
    fragment.appendChild(row);
  });
  list.innerHTML = '';
  list.appendChild(fragment);
}

function trackParcel() {
  const num = $('trackingNumber')?.value?.trim();
  if (!num) { alert('Wpisz numer śledzenia!'); return; }
  window.open('https://t.17track.net/pl#nums=' + encodeURIComponent(num) + '&fc=191272', '_blank', 'noopener,noreferrer');
}
window.trackParcel = trackParcel;

// ============================================
// POPUPY I LOGIKA STARTOWA
// ============================================
function showLanguagePopup() { 
  $('languagePopupOverlay')?.classList.add('active'); 
}

function hideLanguagePopup() { 
  $('languagePopupOverlay')?.classList.remove('active'); 
}

function selectLanguage(lang) {
  state.currentLanguage = lang;
  localStorage.setItem('selectedLanguage', lang);
  $$('.language-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
}

function confirmLanguage() {
  hideLanguagePopup();
  localStorage.setItem('hasVisited', 'true');
  state.isFirstVisit = false;
  
  setupLanguage();
  renderCategories();
  renderHomeFeatured();
  renderHomeLatest();
  renderHomeSellers();
  applyFiltersAndSort();
  
  setTimeout(showAgentPopup, 300);
}

function showAgentPopup() { 
  $('agentPopupOverlay')?.classList.add('active'); 
}

function closeAgentPopup() { 
  $('agentPopupOverlay')?.classList.remove('active'); 
}

function selectAgent(name) {
  state.preferredAgent = name;
  localStorage.setItem('preferredAgent', name);
  updateRegisterPopup();
  closeAgentPopup();
  filterCache.invalidate();
  applyFiltersAndSort();
  setTimeout(showRegisterPopup, 500);
}

function showRegisterPopup() { 
  $('popupOverlay')?.classList.add('active'); 
}

function hideRegisterPopup() { 
  $('popupOverlay')?.classList.remove('active'); 
}

window.closeAgentPopup = closeAgentPopup;
window.selectAgent = selectAgent;
window.hideRegisterPopup = hideRegisterPopup;
window.selectLanguage = selectLanguage;
window.confirmLanguage = confirmLanguage;

function updateRegisterPopup() {
  const config = agentConfig[state.preferredAgent || 'kakobuy'];
  if (!config) return;
  const set = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
  set('popupHeadline', config.headline);
  const desc = $('popupDesc'); if (desc) desc.innerHTML = config.desc;
  set('popupSubtextCode', config.code);
  set('popupCodeLabel', config.codeLabel);
  set('popupCodeValue', config.code);
  set('popupBtnText', config.btnText);
  set('popupFooter', config.footer);
  const btn = $('popupRegisterBtn'); if (btn) btn.href = config.btnUrl;
}

function randomizePopupLive() {
  const el = $('popupLiveCount');
  if (!el) return;
  let count = 60 + Math.floor(Math.random() * 40);
  el.textContent = count;
  setInterval(() => {
    count = Math.max(45, Math.min(120, count + (Math.random() > 0.5 ? 1 : -1)));
    el.textContent = count;
  }, 5000);
}

function copyCode() {
  const code = $('popupCodeValue')?.textContent || 'CARE40';
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(code).then(showCopyFeedback).catch(showCopyFeedback);
  else {
    const t = document.createElement('textarea');
    t.value = code;
    document.body.appendChild(t);
    t.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(t);
    showCopyFeedback();
  }
}
window.copyCode = copyCode;

function showCopyFeedback() {
  const btn = document.querySelector('.copy-code-btn');
  if (!btn) return;
  const orig = btn.innerHTML;
  btn.innerHTML = 'Skopiowano!';
  setTimeout(() => btn.innerHTML = orig, 2000);
}

function closePromoBanner() {
  $('promoBanner')?.classList.add('hidden');
  document.body.classList.add('no-banner');
  localStorage.setItem('promoBannerClosed', 'true');
}
window.closePromoBanner = closePromoBanner;

function showToast(msg) {
  const existing = document.querySelector('.outfit-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'outfit-toast';
  toast.textContent = msg;
  toast.style.cssText = 'position:fixed;bottom:30px;left:50%;transform:translateX(-50%) translateY(20px);background:rgba(19,19,21,0.95);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,0.4);color:#fff;padding:14px 24px;border-radius:12px;font-size:14px;font-weight:600;z-index:10000;opacity:0;transition:all 0.3s ease;box-shadow:0 12px 40px rgba(0,0,0,0.6);pointer-events:none;';
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function setupLanguage() {
  const lang = translations[state.currentLanguage];
  const set = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
  const setQ = (id, txt) => { const el = $(id); if (el && el.querySelector('span')) el.querySelector('span').textContent = txt; };
  setQ('navSpreadsheet', lang.spreadsheet);
  setQ('navSellers', lang.sellers);
  const search = $('search'); if (search) search.placeholder = lang.searchPlaceholder;
  set('lblSorting', lang.sorting);
  set('optDefault', lang.defaultSort);
  set('optAsc', lang.priceAsc);
  set('optDesc', lang.priceDesc);
  set('lblPriceFilter', lang.priceFilter);
  const min = $('priceMin'); if (min) min.placeholder = lang.min;
  const max = $('priceMax'); if (max) max.placeholder = lang.max;
  set('clearFilterBtn', lang.clearFilter);
  set('agentPopupTitle', lang.agentPopupTitle);
  set('agentPopupDesc', lang.agentPopupDesc);
  set('langPopupTitle', lang.langPopupTitle);
  set('langPopupDesc', lang.langPopupDesc);
  set('confirmLangBtn', lang.langConfirm);
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
  const onId = (id, ev, fn, opts) => { const el = $(id); if (el) el.addEventListener(ev, fn, opts); };
  onId('logoText', 'click', () => switchView('home'));
  onId('navHome', 'click', e => { e.preventDefault(); switchView('home'); });
  onId('navSpreadsheet', 'click', e => { e.preventDefault(); switchView('products'); });
  onId('navLastFinds', 'click', e => { e.preventDefault(); switchView('lastfinds'); });
  onId('navPromo', 'click', e => { e.preventDefault(); switchView('promo'); });
  onId('navOutfits', 'click', e => { e.preventDefault(); switchView('outfits'); });
  onId('navTools', 'click', e => { e.preventDefault(); switchView('tools'); });
  onId('navSellers', 'click', e => { e.preventDefault(); switchView('sellers'); });
  onId('navQCSearch', 'click', e => { e.preventDefault(); switchView('qcsearch'); });
  onId('sliderPrev', 'click', slidePrev);
  onId('sliderNext', 'click', slideNext);
  onId('changeLangBtn', 'click', showLanguagePopup);
  onId('changeAgentBtn', 'click', showAgentPopup);
  onId('filterToggleBtn', 'click', () => $('advancedFilters')?.classList.toggle('active'));
  onId('popupClose', 'click', hideRegisterPopup);
  onId('qcPopupClose', 'click', closeQCPopup);
  onId('qcLightboxClose', 'click', closeQCLightbox);
  onId('qcZoomIn', 'click', qcZoomIn);
  onId('qcZoomOut', 'click', qcZoomOut);
  onId('qcRotate', 'click', qcRotate);
  onId('qcFullscreen', 'click', qcToggleFullscreen);
  onId('qcResetView', 'click', resetQCView);
  onId('lightboxClose', 'click', closeLightbox);
  onId('qcPrevImage', 'click', () => { if (qcState.currentIndex > 0) { qcState.currentIndex--; openQCLightbox(qcState.currentIndex); } });
  onId('qcNextImage', 'click', () => { if (qcState.currentIndex < qcState.imagesList.length - 1) { qcState.currentIndex++; openQCLightbox(qcState.currentIndex); } });
  onId('qcSearchInput', 'keydown', e => { if (e.key === 'Enter') searchQC(); });
  onId('trackingNumber', 'keydown', e => { if (e.key === 'Enter') trackParcel(); });

  ['popupOverlay', 'qcPopupOverlay', 'qcLightboxOverlay', 'lightboxOverlay', 'outfitDetailsOverlay', 'promoDetailsOverlay'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('click', e => {
      if (e.target === el) {
        if (id === 'popupOverlay') hideRegisterPopup();
        else if (id === 'qcPopupOverlay') closeQCPopup();
        else if (id === 'qcLightboxOverlay') closeQCLightbox();
        else if (id === 'lightboxOverlay') closeLightbox();
        else if (id === 'outfitDetailsOverlay') closeOutfitDetails();
        else if (id === 'promoDetailsOverlay') closePromoDetails();
      }
    }, { passive: true });
  });

  const scrollBtn = $('scrollToTopBtn');
  if (scrollBtn) {
    const onScroll = rafThrottle(() => scrollBtn.classList.toggle('show', window.scrollY > 300));
    window.addEventListener('scroll', onScroll, { passive: true });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  document.addEventListener('keydown', e => {
    const overlay = $('qcLightboxOverlay');
    if (overlay && overlay.classList.contains('active')) {
      if (e.key === 'ArrowLeft' && qcState.currentIndex > 0) { qcState.currentIndex--; openQCLightbox(qcState.currentIndex); }
      else if (e.key === 'ArrowRight' && qcState.currentIndex < qcState.imagesList.length - 1) { qcState.currentIndex++; openQCLightbox(qcState.currentIndex); }
      else if (e.key === 'Escape') closeQCLightbox();
      else if (e.key === '+' || e.key === '=') qcZoomIn();
      else if (e.key === '-') qcZoomOut();
      else if (e.key === 'r' || e.key === 'R') qcRotate();
      else if (e.key === 'f' || e.key === 'F') qcToggleFullscreen();
    }
  });

  const wrapper = $('qcLightboxWrapper');
  if (wrapper) {
    wrapper.addEventListener('mousedown', qcInitDrag, { passive: false });
    document.addEventListener('mousemove', qcMoveDrag, { passive: false });
    document.addEventListener('mouseup', qcEndDrag);
    wrapper.addEventListener('touchstart', qcInitDrag, { passive: false });
    document.addEventListener('touchmove', qcMoveDrag, { passive: false });
    document.addEventListener('touchend', qcEndDrag);
  }

  document.addEventListener('wheel', e => {
    const overlay = $('qcLightboxOverlay');
    if (!overlay || !overlay.classList.contains('active')) return;
    if (e.target.closest('.qc-lightbox-controls')) return;
    e.preventDefault();
    if (e.deltaY < 0) qcZoomIn();
    else qcZoomOut();
  }, { passive: false });

  const onResize = rafThrottle(() => {
    if (state.currentView === 'lastfinds') { updateSlidesPerView(); updateSlider(); }
  });
  window.addEventListener('resize', onResize, { passive: true });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if ($('qcPopupOverlay')?.classList.contains('active')) closeQCPopup();
    else if ($('outfitDetailsOverlay')?.classList.contains('active')) closeOutfitDetails();
    else if ($('promoDetailsOverlay')?.classList.contains('active')) closePromoDetails();
    else if ($('popupOverlay')?.classList.contains('active')) hideRegisterPopup();
    else if ($('agentPopupOverlay')?.classList.contains('active')) closeAgentPopup();
  });
}

// ============================================
// LIGHTBOX
// ============================================
function openLightbox(src) {
  const overlay = $('lightboxOverlay'), img = $('lightboxImg');
  if (!overlay || !img) return;
  const safe = sanitizeUrl(src);
  if (!safe) return;
  img.referrerPolicy = 'no-referrer';
  setImageSrc(img, safe);
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  $('lightboxOverlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================
// SWITCH VIEW
// ============================================
function switchView(view) {
  state.currentView = view;
  const views = ['homeView', 'productsView', 'sellersView', 'lastFindsView', 'promoView', 'qcSearchView', 'outfitsView', 'toolsView'];
  views.forEach(v => { const el = $(v); if (el) el.style.display = 'none'; });
  const links = ['navHome', 'navSpreadsheet', 'navLastFinds', 'navPromo', 'navOutfits', 'navTools', 'navSellers', 'navQCSearch'];
  links.forEach(l => $(l)?.classList.remove('active'));

  if (view === 'home') {
    const el = $('homeView'); if (el) el.style.display = 'block';
    $('navHome')?.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderHomeFeatured();
    renderHomeLatest();
    renderHomeSellers();
  } else if (view === 'products') {
    const el = $('productsView'); if (el) el.style.display = 'block';
    $('navSpreadsheet')?.classList.add('active');
    renderCategories();
    applyFiltersAndSort();
  } else if (view === 'lastfinds') {
    const el = $('lastFindsView'); if (el) el.style.display = 'block';
    $('navLastFinds')?.classList.add('active');
    renderSlider();
  } else if (view === 'promo') {
    const el = $('promoView'); if (el) el.style.display = 'block';
    $('navPromo')?.classList.add('active');
    renderPromotions();
  } else if (view === 'qcsearch') {
    const el = $('qcSearchView'); if (el) el.style.display = 'block';
    $('navQCSearch')?.classList.add('active');
  } else if (view === 'outfits') {
    const el = $('outfitsView'); if (el) el.style.display = 'block';
    $('navOutfits')?.classList.add('active');
    initOutfitsPage();
  } else if (view === 'tools') {
    const el = $('toolsView'); if (el) el.style.display = 'block';
    $('navTools')?.classList.add('active');
    setTimeout(calcShipping, 50);
  } else if (view === 'sellers') {
    const el = $('sellersView'); if (el) el.style.display = 'block';
    $('navSellers')?.classList.add('active');
    renderSellers();
  }
}
window.switchView = switchView;

// ============================================
// INIT + GLOBALNY LOADER
// ============================================
function hideGlobalLoader() {
  const loader = document.getElementById('globalLoader');
  if (loader && !loader.classList.contains('hidden')) {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 700);
    }, 300);
  }
}

function waitForImages(containerId) {
  return new Promise((resolve) => {
    const container = document.getElementById(containerId);
    if (!container) { resolve(); return; }
    const imgs = Array.from(container.querySelectorAll('img'));
    if (imgs.length === 0) { resolve(); return; }
    let loadedCount = 0;
    const total = imgs.length;
    const checkDone = () => { loadedCount++; if (loadedCount >= total) resolve(); };
    imgs.forEach(img => {
      if (img.complete && img.naturalWidth > 0) checkDone();
      else {
        img.addEventListener('load', checkDone, { once: true });
        img.addEventListener('error', checkDone, { once: true });
      }
    });
    setTimeout(resolve, 4000);
  });
}

/* Kurs USD -> PLN na żywo (NBP, tabela A, aktualizowana raz na dzień roboczy). Przy błędzie zostaje 3.62. */
async function loadLiveRate() {
  const KEY = 'usdPlnLive';
  const MAX_AGE = 6 * 60 * 60 * 1000;
  const apply = (mid) => {
    if (isFinite(mid) && mid > 2 && mid < 8) CONFIG.USD_TO_PLN = mid * CONFIG.RATE_ADJUST;
  };
  try {
    const cached = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (cached && Date.now() - cached.ts < MAX_AGE) { apply(cached.mid); return; }
  } catch (e) {}
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2500);
    const res = await fetch('https://api.nbp.pl/api/exchangerates/rates/a/usd/?format=json', { signal: ctrl.signal });
    clearTimeout(timer);
    const mid = (await res.json()).rates[0].mid;
    apply(mid);
    try { localStorage.setItem(KEY, JSON.stringify({ mid: mid, ts: Date.now() })); } catch (e) {}
  } catch (e) { console.warn('Kurs na żywo niedostępny, używam stałego:', CONFIG.USD_TO_PLN); }
}

async function initApp() {
  if (typeof products === 'undefined' || !Array.isArray(products)) {
    console.error('Brak tablicy "products"');
    hideGlobalLoader();
    return;
  }

  await loadLiveRate();

  setupEventListeners();
  setupGridObserver();

  if (state.isFirstVisit) {
    showLanguagePopup();
    hideGlobalLoader();
  } else {
    setupLanguage();
    renderCategories();
    renderHomeFeatured();
    applyFiltersAndSort();
    renderHomeLatest();
    renderHomeSellers();

    await Promise.all([
      waitForImages('homeFeaturedCard'),
      waitForImages('homeLatestGrid')
    ]);

    hideGlobalLoader();

    if (!state.preferredAgent) {
      setTimeout(showAgentPopup, 500);
    } else {
      updateRegisterPopup();
      setTimeout(showRegisterPopup, 1000);
    }
  }

  randomizePopupLive();

  if (localStorage.getItem('promoBannerClosed') === 'true') {
    document.getElementById('promoBanner')?.classList.add('hidden');
    document.body.classList.add('no-banner');
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => document.body.classList.add('app-ready'));
  });

  pdOpenFromHash();

  console.log('ArchiveReps loaded (naprawiony USFans).');
}

/* ============================================================
   PRODUCT DETAIL — strona produktu po kliknięciu w kartę
   (galeria, cena, przyciski do agenta, zdjęcia QC, podobne findy)
   ============================================================ */
const PD_I18N = {
  pl: {
    back: 'Wróć do przeglądania', view: 'Zobacz produkt', save: 'Zapisz', saved: 'Zapisano',
    qc: 'Zdjęcia QC', noQC: 'Brak zdjęć QC dla tego produktu.', related: 'Podobne findy',
    batch: 'Batch', delivery: 'Śr. czas dostawy', deliveryVal: '2-5 dni', agents: 'Dostępne u', category: 'Kategoria',
    howTo: 'Jak zamówić', desc: 'Opis',
    step1: 'Kliknij „Zobacz produkt” — otworzy się strona produktu u wybranego agenta.',
    step2: 'Wybierz rozmiar i kolor, dodaj do koszyka i opłać zamówienie.',
    step3: 'Poczekaj na zdjęcia QC, zaakceptuj je i wyślij paczkę do Polski.',
    demo: 'Podgląd: przykładowe warianty', allSrc: 'Wszystkie', weight: 'Waga', dims: 'Wymiary', seller: 'Sprzedawca', day1: 'dzień', dayN: 'dni', shipCalc: 'Kalkulator wysyłki', copyProductLink: 'Kopiuj link do produktu', copyPage: 'Kopiuj link do tej strony',
    share: 'Udostępnij', copied: 'Skopiowano link', noLink: 'Brak linku u tego agenta', more: 'Więcej opcji',
    openIn: 'Otwórz w', chooseAgent: 'Wybierz agenta', zoom: 'Powiększ zdjęcie', qcJump: 'Przejdź do zdjęć QC', close: 'Zamknij'
  },
  en: {
    back: 'Back to browsing', view: 'View product', save: 'Save', saved: 'Saved',
    qc: 'QC photos', noQC: 'No QC photos for this product.', related: 'Similar finds',
    batch: 'Batch', delivery: 'Avg. delivery time', deliveryVal: '2-5 days', agents: 'Available at', category: 'Category',
    howTo: 'How to order', desc: 'Description',
    step1: 'Click “View product” — the product page opens at your chosen agent.',
    step2: 'Pick size and color, add to cart and pay for the order.',
    step3: 'Wait for the QC photos, approve them and ship the parcel.',
    demo: 'Preview: sample variants', allSrc: 'All', weight: 'Weight', dims: 'Dimensions', seller: 'Seller', day1: 'day', dayN: 'days', shipCalc: 'Shipping calculator', copyProductLink: 'Copy product link', copyPage: 'Copy link to this page',
    share: 'Share', copied: 'Link copied', noLink: 'No link for this agent', more: 'More options',
    openIn: 'Open in', chooseAgent: 'Choose agent', zoom: 'Zoom image', qcJump: 'Jump to QC photos', close: 'Close'
  }
};
PD_I18N.pl.colorMatch = 'Dopasowanie kolorów'; PD_I18N.pl.sizeLbl = 'Rozmiar'; PD_I18N.pl.photosN = 'zdjęć';
PD_I18N.en.colorMatch = 'Color matching'; PD_I18N.en.sizeLbl = 'Size'; PD_I18N.en.photosN = 'photos';
PD_I18N.pl.sellerImgs = 'Zdjęcia od sprzedawcy'; PD_I18N.en.sellerImgs = 'Seller images'; PD_I18N.pl.sizeChart = 'Tabela rozmiarów'; PD_I18N.pl.more = 'więcej'; PD_I18N.pl.less = 'Zwiń'; PD_I18N.pl.qcFor = 'QC dla koloru'; PD_I18N.pl.showAllQc = 'Pokaż wszystkie';
PD_I18N.en.sizeChart = 'Size chart'; PD_I18N.en.more = 'more'; PD_I18N.en.less = 'Less'; PD_I18N.en.qcFor = 'QC for color'; PD_I18N.en.showAllQc = 'Show all';
const PD_AGENTS = {
  usfans: { name: 'USFans', field: 'linkUsfans' },
  kakobuy: { name: 'KakoBuy', field: 'linkKakobuy' }
};
const pd = { el: null, p: null, open: false, depth: 0, closing: false, token: 0, abort: null, thumbs: [], saved: new Set() };
try { JSON.parse(localStorage.getItem('savedFinds') || '[]').forEach(n => pd.saved.add(n)); } catch { }

function pdT(k) {
  const l = (typeof state !== 'undefined' && state.currentLanguage === 'en') ? 'en' : 'pl';
  return PD_I18N[l][k] || PD_I18N.pl[k] || k;
}
function pdSlug(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}
function pdHashFor(p) { return '#p/' + products.indexOf(p) + '-' + pdSlug(p.name); }
function pdFindFromHash() {
  const m = (location.hash || '').match(/^#p\/(\d+)-(.*)$/);
  if (!m) return null;
  const idx = parseInt(m[1], 10), slug = m[2];
  if (products[idx] && pdSlug(products[idx].name) === slug) return products[idx];
  return products.find(p => pdSlug(p.name) === slug) || null;
}
function pdAgentLink(p, key) { return sanitizeUrl(p[PD_AGENTS[key].field]) || ''; }
function pdPreferredAgent(p) {
  const pref = state.preferredAgent === 'kakobuy' ? 'kakobuy' : 'usfans';
  const other = pref === 'usfans' ? 'kakobuy' : 'usfans';
  if (pdAgentLink(p, pref)) return pref;
  if (pdAgentLink(p, other)) return other;
  return pref;
}
function pdFmtNum(n) {
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return state.currentLanguage === 'en' ? s : s.replace('.', ',');
}
function pdPrice(raw) {
  const s = String(raw == null ? '' : raw).replace(/[$\s]/g, '');
  if (!s) return '';
  if (s.includes('-')) {
    const [a, b] = s.split('-').map(parseFloat);
    if (!isNaN(a) && !isNaN(b)) return '$' + pdFmtNum(a) + ' – $' + pdFmtNum(b);
  }
  const n = parseFloat(s);
  return isNaN(n) ? String(raw) : '$' + pdFmtNum(n);
}
function pdStars(r) {
  const v = Math.max(0, Math.min(5, Number(r) || 0));
  return '<span class="pd-stars" style="--pct:' + (v / 5 * 100) + '%" role="img" aria-label="' + v + ' / 5"></span>';
}
function pdAgentIcon(key) {
  if (key === 'kakobuy') return '<span class="pd-agent-ico pd-agent-kako">K</span>';
  return '<span class="pd-agent-ico pd-agent-us"><img src="https://swagworld.eu/assets/usfans-DTQr6n0M.webp" alt="" referrerpolicy="no-referrer"></span>';
}
const PD_ICONS = {
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1-5h16l1 5M3 9v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9M3 9h18"/></svg>',
  weight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20h12l2-11H4z"/><circle cx="12" cy="6" r="2.5"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>'
};

function pdBuild() {
  if (pd.el) return;
  const el = document.createElement('div');
  el.className = 'pd-overlay';
  el.id = 'pdOverlay';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML =
    '<div class="pd-scroll" id="pdScroll"><div class="pd-page">' +
      '<div class="pd-topbar">' +
        '<button class="pd-back" id="pdBack" type="button">' + PD_ICONS.back + '<span id="pdBackText"></span></button>' +
        '<div class="pd-menu-wrap">' +
          '<button class="pd-icon-btn" id="pdMenuBtn" type="button" aria-haspopup="menu">' + PD_ICONS.dots + '</button>' +
          '<div class="pd-pop pd-pop-right" id="pdMenu" role="menu"></div>' +
        '</div>' +
      '</div>' +
      '<div class="pd-main">' +
        '<div class="pd-media" id="pdMedia">' +
          '<div class="pd-frame" id="pdFrame"><button class="pd-cam" id="pdCam" type="button">' + PD_ICONS.cam + '</button></div>' +
        '</div>' +
        '<div class="pd-info">' +
          '<div class="pd-eyebrow" id="pdEyebrow"></div>' +
          '<h1 class="pd-title" id="pdTitle"></h1>' +
          '<div class="pd-chips" id="pdChips"></div>' +
          '<div class="pd-price" id="pdPrice"></div>' +
          '<div class="pd-actions" id="pdActions"></div>' +
          '<div class="pd-stats" id="pdStats"></div>' +
          '<div class="pd-variants" id="pdVariants"></div>' +
        '</div>' +
      '</div>' +
      '<div class="pd-sep"></div>' +
      '<section class="pd-section" id="pdQcSection">' +
        '<h2 class="pd-h2"><span id="pdQcTitle"></span> <span class="pd-count" id="pdQcCount"></span></h2>' +
        '<div class="pd-qc-sources" id="pdQcSources"></div>' +
        '<div class="pd-qc-note" id="pdQcNote" hidden></div>' +
        '<div class="pd-qc-grid" id="pdQcGrid"></div>' +
      '</section>' +
      '<div id="pdAcc"></div>' +
      '<section class="pd-section" id="pdRelatedSection" hidden>' +
        '<h2 class="pd-h2" id="pdRelatedTitle"></h2>' +
        '<div class="pd-related-grid" id="pdRelatedGrid"></div>' +
      '</section>' +
    '</div></div>';
  document.body.appendChild(el);
  pd.el = el;
  pd.scroll = el.querySelector('#pdScroll');

  el.querySelector('#pdBack').addEventListener('click', closeProductDetail);
  el.querySelector('#pdMenuBtn').addEventListener('click', (e) => { e.stopPropagation(); pdTogglePop('pdMenu'); });
  el.querySelector('#pdCam').addEventListener('click', (e) => {
    e.stopPropagation();
    el.querySelector('#pdQcSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  el.querySelector('#pdFrame').addEventListener('click', () => {
    const img = el.querySelector('.pd-main-img');
    if (img && img.dataset.full) openLightbox(img.dataset.full);
  });
  el.addEventListener('click', (e) => {
    if (!e.target.closest('.pd-pop') && !e.target.closest('[data-pop]')) pdClosePops();
  });
}

function pdClosePops() { pd.el && pd.el.querySelectorAll('.pd-pop.open').forEach(x => x.classList.remove('open')); }
function pdTogglePop(id) {
  const pop = pd.el.querySelector('#' + id);
  if (!pop) return;
  const wasOpen = pop.classList.contains('open');
  pdClosePops();
  if (!wasOpen) pop.classList.add('open');
}

function pdSetMain(src, isQC) {
  const frame = pd.el.querySelector('#pdFrame');
  frame.querySelector('.pd-main-img')?.remove();
  const img = createImg(src, pd.p ? pd.p.name : '', { eager: true, className: 'pd-main-img' });
  img.dataset.full = src;
  img.title = pdT('zoom');
  frame.insertBefore(img, frame.firstChild);
  pd.el.querySelector('#pdMedia').classList.toggle('is-qc', !!isQC);
}

function pdRenderThumbs() { /* miniatury usunięte — zostaje jedno zdjęcie główne */ }

// ---------- WARIANTY (kolory / rozmiary) ----------
// Źródła: p.colors / p.sizes (ręcznie), info.colors / info.sizes oraz typowe pola SKU z API (best-effort).
function pdVarImg(u) {
  u = String(u || '').trim();
  if (!u) return '';
  if (u.startsWith('//')) u = 'https:' + u;
  return sanitizeUrl(u) || '';
}
function pdExtractVariants(p, info) {
  const out = { colors: [], sizes: [], sizeChart: [], demo: false };
  const addColor = (label, image) => {
    label = String(label == null ? '' : label).trim().slice(0, 40);
    if (!label || out.colors.length >= 40) return;
    const i = out.colors.findIndex(c => c.label.toLowerCase() === label.toLowerCase());
    const img = pdVarImg(image);
    if (i >= 0) { if (img && !out.colors[i].image) out.colors[i].image = img; return; }
    out.colors.push({ label, image: img });
  };
  const addSize = (v) => {
    v = String(v == null ? '' : v).trim().slice(0, 20);
    if (v && out.sizes.length < 40 && !out.sizes.includes(v)) out.sizes.push(v);
  };
  const split = (v) => Array.isArray(v) ? v : (typeof v === 'string' ? v.split(/[,;|\/]/) : []);
  const labelOf = (o) => (typeof o === 'object' && o) ? (o.name || o.label || o.title || o.value || o.color || o.size || '') : o;
  const imageOf = (o) => (typeof o === 'object' && o) ? (o.image || o.img || o.pic || o.picUrl || o.imageUrl || o.photo || '') : '';
  const colorRe = /colou?r|kolor|颜色|色/i, sizeRe = /size|rozmiar|尺码|尺寸|码/i;

  const readDirect = (src) => {
    if (!src || typeof src !== 'object') return;
    split(src.colors || src.colours || src.color).forEach(c => addColor(labelOf(c), imageOf(c)));
    split(src.sizes || src.size).forEach(z => addSize(labelOf(z)));
  };
  const readSkuList = (list) => {
    if (!Array.isArray(list)) return;
    list.forEach(it => {
      if (!it || typeof it !== 'object') return;
      // forma: { name: 'Color', values: [...] }
      const vals = it.values || it.options || it.items;
      const key = it.name || it.title || it.label || it.key || '';
      if (Array.isArray(vals)) {
        if (colorRe.test(key)) vals.forEach(v => addColor(labelOf(v), imageOf(v)));
        else if (sizeRe.test(key)) vals.forEach(v => addSize(labelOf(v)));
        else if (vals.some(v => imageOf(v))) vals.forEach(v => addColor(labelOf(v), imageOf(v)));
        else if (vals.length && vals.every(v => /^(\d{2,3}(\.\d)?|[2-4]?X{0,3}[SML]|XXS|XS|均码|F|ONE ?SIZE)$/i.test(String(labelOf(v)).trim()))) vals.forEach(v => addSize(labelOf(v)));
        else vals.forEach(v => addColor(labelOf(v), imageOf(v)));
        return;
      }
      // forma: { color, size, image }
      const c = it.color || it.colour || it.colorName;
      const z = it.size || it.sizeName;
      if (c) addColor(labelOf(c), imageOf(it) || imageOf(c));
      if (z) addSize(labelOf(z));
    });
  };
  [p, info].forEach(readDirect);
  // rozmiarówka od sprzedawcy (zdjęcie/zdjęcia) — z workera (info.sizeChart) lub ręcznie (p.sizeChart)
  [p, info].forEach(src => {
    if (!src || typeof src !== 'object') return;
    const sc = src.sizeChart || src.size_chart || src.sizeChartImages || src.sizeTable;
    (Array.isArray(sc) ? sc : (sc ? [sc] : [])).forEach(x => {
      const u = pdVarImg(typeof x === 'object' && x ? (x.url || x.image || x.img || '') : x);
      if (u && out.sizeChart.length < 4 && !out.sizeChart.includes(u)) out.sizeChart.push(u);
    });
  });
  if (info && typeof info === 'object') {
    ['skus', 'sku', 'variants', 'options', 'props', 'specs', 'attributes'].forEach(k => readSkuList(info[k]));
  }
  // rozmiary numeryczne po kolei
  if (out.sizes.length && out.sizes.every(x => /^\d+(\.\d+)?$/.test(x))) out.sizes.sort((a, b) => a - b);
  // tryb podglądu (do oceny wyglądu, gdy API nie ma wariantów)
  let demo = false; try { demo = localStorage.getItem('pdDemo') === '1'; } catch { }
  if (demo && !out.colors.length && !out.sizes.length) {
    ['36', '37', '38', '39', '40'].forEach(addSize);
    ['Black', 'Beige', 'Navy'].forEach(c => addColor(c, ''));
    out.demo = true;
  }
  return out;
}
function pdDemo(on) {
  try { if (on === false) localStorage.removeItem('pdDemo'); else localStorage.setItem('pdDemo', '1'); } catch { }
  return on === false ? 'pdDemo wyłączone' : 'pdDemo włączone — otwórz dowolny produkt';
}
function pdRenderVariants(p, info) {
  const v = pdExtractVariants(p, info);
  const sig = JSON.stringify(v);
  if (pd.variantSig === sig && pd.variantsFor === p) return;
  pd.variantSig = sig; pd.variantsFor = p; pd.variants = v;
  const base = { src: sanitizeUrl(p.image) || '', qc: false, label: '' };
  pd.thumbs = [base];
  pd.activeThumb = 0;
  pdSetMain(base.src, false);
  // zachowaj wybór użytkownika, jeśli warianty dojechały z workera już po kliknięciu
  const selC = v.colors.find(c => c.label === pd.selColor);
  if (!selC) pd.selColor = null; else if (selC.image) pdSetMain(selC.image, false);
  if (pd.selSize && !v.sizes.includes(pd.selSize)) pd.selSize = null;
  const parts = [];
  if (pd.subLabel) parts.push('<span class="pd-chip">' + escapeHtml(pd.subLabel) + '</span>');
  if (v.demo) parts.push('<span class="pd-demo-badge">' + escapeHtml(pdT('demo')) + '</span>');
  const chips = pd.el.querySelector('#pdChips');
  chips.innerHTML = parts.join('');
  chips.style.display = parts.length ? '' : 'none';
  pdRenderThumbs();
  pdPaintVariants();
}


// ---------- COLOR MATCHING (grupy QC wg koloru) + ROZMIARY ----------
(function pdInjectVariantCSS() {
  if (document.getElementById('pdVariantCSS')) return;
  const st = document.createElement('style');
  st.id = 'pdVariantCSS';
  st.textContent = `
.pd-variants{margin-top:18px;padding-top:16px;border-top:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;gap:14px}
.pd-variants:empty{display:none}
.pd-var-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 8px;min-height:26px}
.pd-var-title{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pd-var-title b{color:#ededed;font-weight:700;margin-left:6px;letter-spacing:0;text-transform:none}
.pd-var-count{font-size:11px;font-weight:700;color:rgba(255,255,255,.4)}
.pd-var-tools{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.pd-var-list{position:relative;display:flex;flex-wrap:wrap;gap:8px;padding:3px;margin:-3px}
.pd-var-colors.is-collapsed{max-height:90px;overflow:hidden}
.pd-var-sizes.is-collapsed{max-height:38px;overflow:hidden}
.pd-var-color{display:inline-flex;align-items:center;gap:8px;max-width:100%;height:38px;padding:4px 12px 4px 4px;border-radius:11px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:#f2f2f4;font-weight:600;font-size:12.5px;line-height:1;font-family:inherit;cursor:pointer;transition:border-color .18s,background .18s,box-shadow .18s}
.pd-var-color:hover{border-color:rgba(255,255,255,.55);background:rgba(255,255,255,.08)}
.pd-var-color.active{border-color:#ededed;background:rgba(255,255,255,.18);box-shadow:0 0 0 3px rgba(255,255,255,.16)}
.pd-var-thumb{flex:none;width:28px;height:28px;border-radius:7px;overflow:hidden;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#ededed}
.pd-var-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.pd-var-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:120px}
.pd-var-size{min-width:38px;height:32px;padding:0 11px;border-radius:9px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:#f2f2f4;font-weight:600;font-size:12.5px;font-family:inherit;cursor:pointer;transition:border-color .18s,background .18s,box-shadow .18s}
.pd-var-size:hover{border-color:rgba(255,255,255,.55);background:rgba(255,255,255,.08)}
.pd-var-size.active{border-color:#ededed;background:rgba(255,255,255,.22);color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.16)}
.pd-var-more{display:inline-flex;margin-top:6px;border:0;background:none;color:#ededed;font-weight:700;font-size:12px;font-family:inherit;cursor:pointer;padding:4px 2px}
.pd-var-more[hidden]{display:none}
.pd-var-more:hover{color:#d4d4d8}
.pd-var-chart{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:8px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#d4d4d8;font-weight:700;font-size:11.5px;font-family:inherit;cursor:pointer;transition:background .18s,border-color .18s}
.pd-var-chart svg{width:13px;height:13px}
.pd-var-chart:hover{background:rgba(255,255,255,.2);border-color:#ededed;color:#fff}
.pd-qc-note{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:-4px 0 14px;padding:8px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);font-size:13px;color:var(--text-muted)}
.pd-qc-note[hidden]{display:none}
.pd-qc-note b{color:#fff}
.pd-qc-note button{flex:none;border:0;background:none;color:#ededed;font-weight:700;font-size:12.5px;font-family:inherit;cursor:pointer}
#pdAcc{margin-top:26px}
.pd-seller-imgs{display:flex;flex-direction:column;gap:10px;max-width:760px}
.pd-seller-imgs img{width:100%;height:auto;border-radius:12px;background:rgba(255,255,255,.04);cursor:zoom-in}
@media(max-width:600px){.pd-var-name{max-width:100px}.pd-var-head{flex-wrap:wrap}}
`;
  document.head.appendChild(st);
})();

function pdGroupLabel(g) {
  if (!g || typeof g !== 'object') return '';
  const pick = (o) => {
    if (!o || typeof o !== 'object') return '';
    const keys = ['colorName', 'color', 'colour', 'variantName', 'variant', 'skuName', 'sku', 'spec', 'specName', 'propValue', 'name', 'title', 'label', 'groupName', 'group', 'option', 'value'];
    for (const k of keys) {
      const v = o[k];
      if (typeof v === 'string' && v.trim()) return v.trim();
      if (v && typeof v === 'object') { const inner = pick(v); if (inner) return inner; }
    }
    return '';
  };
  return pick(g) || pick(g.info) || pick(g.meta) || pick(g.sku) || '';
}

function pdExtractColorGroups(result) {
  const out = [];
  if (!result || !result.qcGroups) return out;
  const fix = (u) => { u = String(u || '').trim(); if (u.startsWith('//')) u = 'https:' + u; return u; };
  for (const src in result.qcGroups) {
    const groups = result.qcGroups[src];
    if (!Array.isArray(groups)) continue;
    groups.forEach(g => {
      if (!g || typeof g !== 'object') return;
      const label = pdGroupLabel(g).slice(0, 60);
      if (!label) return;
      const photos = (Array.isArray(g.photos) ? g.photos : []).map(ph => fix(ph && (ph.url || ph))).filter(Boolean);
      if (!photos.length) return;
      const thumb = fix(g.thumbnail || g.thumb || g.cover || g.image || g.img || g.pic || g.picUrl) || photos[0];
      const key = label.toLowerCase();
      const ex = out.find(o => o.key === key);
      if (ex) { photos.forEach(u => { if (!ex.photos.includes(u)) ex.photos.push(u); }); return; }
      out.push({ key, label, thumb, photos: photos.slice() });
    });
  }
  return out.length >= 2 ? out.slice(0, 40) : [];
}


// ---------- TŁUMACZENIE NAZW KOLORÓW (chiński -> PL/EN) ----------
const PD_COLOR_DICT = [
  ['白黑','biało-czarny','white/black'],['黑白','czarno-biały','black/white'],['米白','écru','off-white'],['奶白','mleczna biel','milk white'],
  ['藏青','granatowy','navy'],['深蓝','ciemnoniebieski','dark blue'],['天蓝','błękitny','sky blue'],['宝蓝','kobaltowy','royal blue'],['浅蓝','jasnoniebieski','light blue'],
  ['墨绿','ciemnozielony','dark green'],['军绿','zielony wojskowy','army green'],['浅绿','jasnozielony','light green'],['薄荷','miętowy','mint'],
  ['酒红','bordowy','burgundy'],['玫红','różowo-czerwony','rose red'],['焦糖','karmelowy','caramel'],['巧克力','czekoladowy','chocolate'],['咖啡','kawowy','coffee'],
  ['麻灰','szary melanż','heather gray'],['花灰','szary melanż','heather gray'],['深灰','ciemnoszary','dark gray'],['浅灰','jasnoszary','light gray'],
  ['奶油','kremowy','cream'],['樱花','sakura','sakura'],['卡其','khaki','khaki'],['杏','morelowy','apricot'],['桃','brzoskwiniowy','peach'],
  ['迷彩','moro','camo'],['荧光','neon','neon'],['透明','przezroczysty','clear'],['均码','uniwersalny','one size'],['加绒','ocieplany','fleece-lined'],
  ['经典','klasyczny','classic'],['复古','vintage','vintage'],['纯','czysty','pure'],['浅','jasny','light'],['深','ciemny','dark'],
  ['白','biały','white'],['黑','czarny','black'],['灰','szary','gray'],['红','czerwony','red'],['蓝','niebieski','blue'],['绿','zielony','green'],
  ['黄','żółty','yellow'],['粉','różowy','pink'],['紫','fioletowy','purple'],['橙','pomarańczowy','orange'],['棕','brązowy','brown'],['米','beżowy','beige'],
  ['银','srebrny','silver'],['金','złoty','gold'],['色','','']
].sort((x, y) => y[0].length - x[0].length);
const pdColorCache = {};
function pdColorName(label) {
  label = String(label == null ? '' : label);
  if (!/[\u3400-\u9fff]/.test(label)) return label;
  const lang = (typeof state !== 'undefined' && state.currentLanguage === 'en') ? 2 : 1;
  const key = lang + '|' + label;
  if (pdColorCache[key] !== undefined) return pdColorCache[key];
  const out = [];
  let i = 0;
  while (i < label.length) {
    const hit = PD_COLOR_DICT.find(d => label.startsWith(d[0], i));
    if (hit) { if (hit[lang]) out.push(hit[lang]); i += hit[0].length; }
    else { out.push(label[i]); i++; }
  }
  const res = out.join(' ').replace(/\s+/g, ' ').trim() || label;
  const final = res.charAt(0).toUpperCase() + res.slice(1);
  return (pdColorCache[key] = final);
}
function pdNorm(x) { return String(x || '').toLowerCase().replace(/[\s\-_·.,/\\()（）\[\]]+/g, ''); }
function pdMatchQcGroup(label) {
  const n = pdNorm(label);
  if (n.length < 2) return null;
  const list = pd.qcColors || [];
  return list.find(g => pdNorm(g.label) === n) ||
    list.find(g => { const m = pdNorm(g.label); return m.length >= 3 && n.length >= 3 && (m.includes(n) || n.includes(m)); }) || null;
}
function pdClearQcFilter() {
  pd.qcFilterOn = false;
  const note = pd.el && pd.el.querySelector('#pdQcNote');
  if (note) { note.hidden = true; note.innerHTML = ''; }
}
function pdRestoreQc() {
  const wasOn = pd.qcFilterOn;
  pdClearQcFilter();
  if (!wasOn) return;
  if (pd.allQc && pd.allQc.length) pdShowQC(pd.allQc);
  const chips = pd.el.querySelectorAll('#pdQcSources .pd-src-chip');
  if (chips.length && pd.qcSrcIdx >= 0 && chips[pd.qcSrcIdx]) chips[pd.qcSrcIdx].classList.add('active');
}
// klik w kolor -> jeśli któraś grupa QC ma tę samą nazwę koloru, pokaż tylko jej zdjęcia
function pdFilterQcByColor(c) {
  if (!pd.el) return;
  const g = c ? pdMatchQcGroup(c.label) : null;
  if (!g) { pdRestoreQc(); return; }
  const chips = pd.el.querySelectorAll('#pdQcSources .pd-src-chip');
  if (!pd.qcFilterOn) pd.qcSrcIdx = Array.prototype.findIndex.call(chips, x => x.classList.contains('active'));
  pd.qcFilterOn = true;
  chips.forEach(x => x.classList.remove('active'));
  pdShowQC(g.photos.slice(0, CONFIG.QC_MAX_IMAGES));
  const note = pd.el.querySelector('#pdQcNote');
  note.hidden = false;
  note.innerHTML = '<span>' + escapeHtml(pdT('qcFor')) + ' <b>' + escapeHtml(pdColorName(c.label)) + '</b> · ' + g.photos.length + '</span>' +
    '<button type="button" data-qc-reset="1">' + escapeHtml(pdT('showAllQc')) + '</button>';
}
function pdSelectColor(i) {
  const v = pd.variants; const c = v && v.colors[i];
  if (!c) return;
  const same = pd.selColor === c.label;
  pd.selColor = same ? null : c.label;
  const base = pd.thumbs && pd.thumbs[0];
  const src = (!same && c.image) ? c.image : (base && base.src);
  if (src) pdSetMain(src, false);
  pdFilterQcByColor(same ? null : c);
  pdSyncVariantUI();
}
function pdSyncVariantUI() {
  const box = pd.el && pd.el.querySelector('#pdVariants');
  if (!box) return;
  const v = pd.variants || { colors: [], sizes: [] };
  box.querySelectorAll('[data-ci]').forEach(b => {
    const c = v.colors[+b.dataset.ci], on = !!c && c.label === pd.selColor;
    b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  box.querySelectorAll('[data-si]').forEach(b => {
    const on = v.sizes[+b.dataset.si] === pd.selSize;
    b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  const sc = box.querySelector('[data-sel="color"]'); if (sc) sc.textContent = pd.selColor ? '· ' + pdColorName(pd.selColor) : '';
  const ss = box.querySelector('[data-sel="size"]'); if (ss) ss.textContent = pd.selSize ? '· ' + pd.selSize : '';
}
// pokazuje przycisk "+N więcej" tylko gdy lista faktycznie nie mieści się w limicie wysokości
function pdMeasureVariants() {
  const box = pd.el && pd.el.querySelector('#pdVariants');
  if (!box) return;
  box.querySelectorAll('.pd-var-list').forEach(list => {
    const grp = list.dataset.list, limit = +list.dataset.limit || 0;
    const btn = box.querySelector('[data-more="' + grp + '"]');
    if (!btn || !list.clientWidth) return;
    const expanded = grp === 'colors' ? !!pd.colExpanded : !!pd.sizeExpanded;
    if (list.scrollHeight <= limit + 1) { btn.hidden = true; return; }
    btn.hidden = false;
    if (expanded) btn.textContent = pdT('less');
    else {
      const n = Array.prototype.filter.call(list.children, ch => ch.offsetTop >= limit - 3).length;
      btn.textContent = '+' + n + ' ' + pdT('more');
    }
  });
}

function pdPaintVariants() {
  if (!pd.el) return;
  const box = pd.el.querySelector('#pdVariants');
  if (!box) return;
  const v = pd.variants || { colors: [], sizes: [], sizeChart: [] };
  const charts = v.sizeChart || [];
  const chartBtns = charts.map((u, i) =>
    '<button type="button" class="pd-var-chart" data-chart="' + i + '">' + PD_ICONS.ruler + '<span>' + escapeHtml(pdT('sizeChart')) + (charts.length > 1 ? ' ' + (i + 1) : '') + '</span></button>'
  ).join('');
  let html = '';

  if (v.colors.length) {
    html += '<div class="pd-var-group"><div class="pd-var-head"><div class="pd-var-title">' + escapeHtml(pdT('colorMatch')) + '<b data-sel="color"></b></div><span class="pd-var-count">' + v.colors.length + '</span></div>' +
      '<div class="pd-var-list pd-var-colors' + (pd.colExpanded ? '' : ' is-collapsed') + '" data-list="colors" data-limit="90">' +
      v.colors.map((c, i) =>
        '<button type="button" class="pd-var-color" data-ci="' + i + '" title="' + escapeHtml(pdColorName(c.label) !== c.label ? pdColorName(c.label) + ' (' + c.label + ')' : c.label) + '" aria-pressed="false">' +
          '<span class="pd-var-thumb">' + (c.image ? '<img src="' + escapeHtml(c.image) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">' : escapeHtml(pdColorName(c.label).charAt(0).toUpperCase())) + '</span>' +
          '<span class="pd-var-name">' + escapeHtml(pdColorName(c.label)) + '</span></button>'
      ).join('') + '</div>' +
      '<button type="button" class="pd-var-more" data-more="colors" hidden></button></div>';
  }

  if (v.sizes.length || chartBtns) {
    html += '<div class="pd-var-group"><div class="pd-var-head"><div class="pd-var-title">' + escapeHtml(pdT('sizeLbl')) + '<b data-sel="size"></b></div>' +
      (chartBtns ? '<div class="pd-var-tools">' + chartBtns + '</div>' : '') + '</div>' +
      (v.sizes.length
        ? '<div class="pd-var-list pd-var-sizes' + (pd.sizeExpanded ? '' : ' is-collapsed') + '" data-list="sizes" data-limit="38">' +
          v.sizes.map((z, i) => '<button type="button" class="pd-var-size" data-si="' + i + '" aria-pressed="false">' + escapeHtml(z) + '</button>').join('') + '</div>' +
          '<button type="button" class="pd-var-more" data-more="sizes" hidden></button>'
        : '') +
      '</div>';
  }
  box.innerHTML = html;
  pdSyncVariantUI();

  if (!box._bound) {
    box._bound = true;
    box.addEventListener('click', (e) => {
      const more = e.target.closest('[data-more]');
      if (more) {
        const grp = more.dataset.more;
        if (grp === 'colors') pd.colExpanded = !pd.colExpanded; else pd.sizeExpanded = !pd.sizeExpanded;
        const list = box.querySelector('[data-list="' + grp + '"]');
        if (list) list.classList.toggle('is-collapsed', !(grp === 'colors' ? pd.colExpanded : pd.sizeExpanded));
        pdMeasureVariants();
        return;
      }
      const ch = e.target.closest('[data-chart]');
      if (ch) { const u = (pd.variants.sizeChart || [])[+ch.dataset.chart]; if (u) openLightbox(u); return; }
      const cb = e.target.closest('[data-ci]');
      if (cb) { pdSelectColor(+cb.dataset.ci); return; }
      const sb = e.target.closest('[data-si]');
      if (sb) {
        const z = pd.variants.sizes[+sb.dataset.si];
        pd.selSize = (pd.selSize === z) ? null : z;
        pdSyncVariantUI();
      }
    });
    if (typeof ResizeObserver !== 'undefined') {
      box._ro = new ResizeObserver(() => requestAnimationFrame(pdMeasureVariants));
      box._ro.observe(box);
    }
  }
  const note = pd.el.querySelector('#pdQcNote');
  if (note && !note._bound) {
    note._bound = true;
    note.addEventListener('click', (e) => {
      if (!e.target.closest('[data-qc-reset]')) return;
      pd.selColor = null;
      const base = pd.thumbs && pd.thumbs[0];
      if (base && base.src) pdSetMain(base.src, false);
      pdRestoreQc();
      pdSyncVariantUI();
    });
  }
  requestAnimationFrame(pdMeasureVariants);
}

function pdCopy(text) {
  const done = () => showToast(pdT('copied'));
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
  else {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch { } ta.remove(); done();
  }
}
function pdOpenAgent(p, key) {
  const link = pdAgentLink(p, key);
  if (!link) { showToast(pdT('noLink')); return; }
  window.open(link, '_blank', 'noopener,noreferrer');
}
function pdPersistSaved() {
  try { localStorage.setItem('savedFinds', JSON.stringify([...pd.saved])); } catch { }
}

function pdRender(p) {
  const el = pd.el;
  const catMap = categoryMapping.find(c => c.techName === p.category);
  const tr = translations[state.currentLanguage] || translations.pl;
  const catLabel = catMap ? tr[catMap.translationKey] : p.category;
  const sub = p.subcategory && subcategoryConfig[p.category] ? subcategoryConfig[p.category].find(s => s.key === p.subcategory) : null;
  const priceData = formatPrice(p.price);
  const prefKey = pdPreferredAgent(p);

  el.setAttribute('aria-label', p.name || '');
  el.querySelector('#pdBackText').textContent = pdT('back');
  el.querySelector('#pdQcTitle').textContent = pdT('qc');
  el.querySelector('#pdQcCount').textContent = '';

  // eyebrow: batch + kategoria
  el.querySelector('#pdEyebrow').innerHTML =
    '<span class="pd-eyebrow-ico">' + PD_ICONS.tag + '</span>' +
    (p.tag ? '<span class="pd-eyebrow-tag">' + escapeHtml(p.tag) + '</span><span class="pd-dot"></span>' : '') +
    '<span>' + escapeHtml(catLabel) + '</span>';
  el.querySelector('#pdTitle').textContent = p.name || 'Produkt';

  // chips (podkategoria)
  pd.subLabel = sub ? sub.label : '';

  // price
  const priceTxt = pdPrice(p.price);
  el.querySelector('#pdPrice').innerHTML = priceTxt
    ? '<span class="pd-price-usd">' + escapeHtml(priceTxt) + '</span><span class="pd-price-pln">' + escapeHtml(priceData.pln) + '</span>'
    : '';

  // actions
  const actions = el.querySelector('#pdActions');
  const agentItems = Object.keys(PD_AGENTS).map(k => {
    const has = !!pdAgentLink(p, k);
    return '<button type="button" class="pd-pop-item" role="menuitem" data-agent="' + k + '"' + (has ? '' : ' disabled') + '>' +
      pdAgentIcon(k) + '<span>' + escapeHtml(pdT('openIn')) + ' ' + PD_AGENTS[k].name + '</span></button>';
  }).join('');
  const isSaved = pd.saved.has(p.name);
  actions.innerHTML =
    '<div class="pd-split">' +
      '<button class="pd-primary" id="pdPrimary" type="button">' + pdAgentIcon(prefKey) + '<span>' + escapeHtml(pdT('view')) + '</span></button>' +
      '<button class="pd-primary pd-caret" id="pdCaret" type="button" data-pop="1" aria-haspopup="menu" aria-label="' + escapeHtml(pdT('chooseAgent')) + '">' + PD_ICONS.chev + '</button>' +
      '<div class="pd-pop pd-pop-left" id="pdAgentMenu" role="menu">' + agentItems + '</div>' +
    '</div>' +
    '<button class="pd-btn' + (isSaved ? ' is-saved' : '') + '" id="pdSave" type="button">' + PD_ICONS.heart + '<span>' + escapeHtml(pdT(isSaved ? 'saved' : 'save')) + '</span></button>' +
    '<button class="pd-btn pd-btn-icon" id="pdCalc" type="button" title="' + escapeHtml(pdT('shipCalc')) + '" aria-label="' + escapeHtml(pdT('shipCalc')) + '">' + PD_ICONS.calc + '</button>' +
    '<button class="pd-btn pd-btn-icon" id="pdCopyLink" type="button" title="' + escapeHtml(pdT('copyProductLink')) + '" aria-label="' + escapeHtml(pdT('copyProductLink')) + '">' + PD_ICONS.link + '</button>';

  actions.querySelector('#pdPrimary').addEventListener('click', () => pdOpenAgent(p, pdPreferredAgent(p)));
  actions.querySelector('#pdCaret').addEventListener('click', (e) => { e.stopPropagation(); pdTogglePop('pdAgentMenu'); });
  actions.querySelectorAll('[data-agent]').forEach(b => b.addEventListener('click', () => { pdClosePops(); pdOpenAgent(p, b.dataset.agent); }));
  actions.querySelector('#pdSave').addEventListener('click', function () {
    if (pd.saved.has(p.name)) pd.saved.delete(p.name); else pd.saved.add(p.name);
    pdPersistSaved();
    const on = pd.saved.has(p.name);
    this.classList.toggle('is-saved', on);
    this.querySelector('span').textContent = pdT(on ? 'saved' : 'save');
  });
  actions.querySelector('#pdCalc').addEventListener('click', () => {
    pdCloseUI(); pd.depth = 0;
    try { history.replaceState(null, '', location.pathname + location.search); } catch { }
    switchView('tools');
    if (typeof switchToolTab === 'function') switchToolTab('shipping');
    window.scrollTo({ top: 0 });
  });
  actions.querySelector('#pdCopyLink').addEventListener('click', () => {
    const link = pdAgentLink(p, pdPreferredAgent(p));
    if (!link) { showToast(pdT('noLink')); return; }
    pdCopy(link);
  });

  // menu ⋮
  const menu = el.querySelector('#pdMenu');
  menu.innerHTML =
    '<button type="button" class="pd-pop-item" id="pdMenuCopy" role="menuitem">' + PD_ICONS.link + '<span>' + escapeHtml(pdT('copyPage')) + '</span></button>' +
    (navigator.share ? '<button type="button" class="pd-pop-item" id="pdMenuShare" role="menuitem">' + PD_ICONS.share + '<span>' + escapeHtml(pdT('share')) + '</span></button>' : '');
  menu.querySelector('#pdMenuCopy').addEventListener('click', () => { pdClosePops(); pdCopy(location.origin + location.pathname + location.search + pdHashFor(p)); });
  menu.querySelector('#pdMenuShare')?.addEventListener('click', () => {
    pdClosePops();
    navigator.share({ title: p.name, url: location.origin + location.pathname + location.search + pdHashFor(p) }).catch(() => { });
  });

  // stats
  const agentsAvail = Object.keys(PD_AGENTS).filter(k => pdAgentLink(p, k)).map(k => PD_AGENTS[k].name).join(' · ') || '—';
  const stat = (ico, label, val) => '<div class="pd-stat"><div class="pd-stat-label">' + ico + '<span>' + escapeHtml(label) + '</span></div><div class="pd-stat-val">' + escapeHtml(val) + '</div></div>';
  el.querySelector('#pdStats').innerHTML =
    stat(PD_ICONS.tag, pdT('batch'), p.tag || '—') +
    stat(PD_ICONS.clock, pdT('delivery'), pdT('deliveryVal')) +
    stat(PD_ICONS.store, pdT('agents'), agentsAvail) +
    stat(PD_ICONS.grid, pdT('category'), catLabel);

  // opis / jak zamówić
  const acc = el.querySelector('#pdAcc');
  let accHtml = '';
  accHtml += '<details class="pd-acc"><summary>' + escapeHtml(pdT('howTo')) + '</summary><div class="pd-acc-body"><ol>' +
    '<li>' + escapeHtml(pdT('step1')) + '</li><li>' + escapeHtml(pdT('step2')) + '</li><li>' + escapeHtml(pdT('step3')) + '</li></ol></div></details>';
  acc.innerHTML = accHtml;

  // media
  pd.variantSig = ''; pd.variantsFor = null;
  pd.qcColors = []; pd.colorSel = null; pd.allQc = [];
  pd.selColor = null; pd.selSize = null; pd.colExpanded = false; pd.sizeExpanded = false; pd.qcSrcIdx = -1;
  pdClearQcFilter();
  pdRenderVariants(p, null);
}

// Dane z workera (info): waga, wymiary, dostawa, sprzedawca, opis
function pdDescToText(html) {
  try {
    const doc = new DOMParser().parseFromString(String(html || '').replace(/<br\s*\/?>|<\/p>|<\/div>|<\/li>/gi, '\n'), 'text/html');
    doc.querySelectorAll('script,style').forEach(n => n.remove());
    return (doc.body.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
  } catch { return ''; }
}
function pdLinkify(text) {
  return escapeHtml(text).replace(/(https?:\/\/[^\s<]+)/g, (u) => {
    const safe = sanitizeUrl(u.replace(/&amp;/g, '&'));
    return safe ? '<a href="' + escapeHtml(safe) + '" target="_blank" rel="noopener noreferrer">' + u + '</a>' : u;
  }).replace(/\n/g, '<br>');
}
function pdRenderSellerImages(info) {
  const acc = pd.el && pd.el.querySelector('#pdAcc');
  if (!acc || acc.querySelector('.pd-acc-imgs')) return;
  const imgs = (Array.isArray(info.descImages) ? info.descImages : []).map(pdVarImg).filter(Boolean);
  if (!imgs.length) return;
  const d = document.createElement('details');
  d.className = 'pd-acc pd-acc-imgs';
  d.innerHTML = '<summary>' + escapeHtml(pdT('sellerImgs')) + ' <span class="pd-count">(' + imgs.length + ')</span></summary>' +
    '<div class="pd-acc-body"><div class="pd-seller-imgs">' +
    imgs.map(u => '<img src="' + escapeHtml(u) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-full="' + escapeHtml(u) + '" onerror="this.remove()">').join('') +
    '</div></div>';
  d.querySelector('.pd-seller-imgs').addEventListener('click', (e) => {
    const im = e.target.closest('img');
    if (im && im.dataset.full) openLightbox(im.dataset.full);
  });
  acc.insertBefore(d, acc.firstChild);
}
function pdApplyInfo(info) {
  if (!pd.open || !info) return;
  pdRenderVariants(pd.p, info);
  pdRenderSellerImages(info);
  const el = pd.el;
  const stat = (ico, label, val) => '<div class="pd-stat"><div class="pd-stat-label">' + ico + '<span>' + escapeHtml(label) + '</span></div><div class="pd-stat-val">' + escapeHtml(val) + '</div></div>';
  const cells = [];
  const w = Number(info.weight);
  if (w > 0) cells.push(stat(PD_ICONS.weight, pdT('weight'), w >= 1000 ? pdFmtNum(Math.round(w / 10) / 100) + ' kg' : Math.round(w) + ' g'));
  const d = Number(info.avgArrivalDays);
  if (d > 0) cells.push(stat(PD_ICONS.clock, pdT('delivery'), d + ' ' + pdT(d === 1 ? 'day1' : 'dayN')));
  const L = Number(info.length), W = Number(info.width), H = Number(info.height);
  if (L > 0 && W > 0 && H > 0) cells.push(stat(PD_ICONS.box, pdT('dims'), L + '×' + W + '×' + H + ' cm'));
  if (info.shopName) cells.push(stat(PD_ICONS.store, pdT('seller'), String(info.shopName)));
  if (cells.length >= 2) {
    const box = el.querySelector('#pdStats');
    box.style.gridTemplateColumns = 'repeat(' + cells.length + ', minmax(0, 1fr))';
    box.innerHTML = cells.join('');
  }
}

function pdRenderRelated(p) {
  const sec = pd.el.querySelector('#pdRelatedSection'), grid = pd.el.querySelector('#pdRelatedGrid');
  grid.innerHTML = '';
  const pool = products.filter(x => x !== p && x.category === p.category && x.name !== p.name);
  const sameTag = pool.filter(x => p.tag && x.tag === p.tag);
  const rest = pool.filter(x => !sameTag.includes(x));
  const picks = sameTag.concat(shuffleArray(rest)).slice(0, 4);
  if (!picks.length) { sec.hidden = true; return; }
  pd.el.querySelector('#pdRelatedTitle').textContent = pdT('related');
  const frag = document.createDocumentFragment();
  picks.forEach(x => frag.appendChild(buildProductCard(x, 'product-card')));
  grid.appendChild(frag);
  sec.hidden = false;
}

const PD_SRC_NAMES = { usfans: 'USFans', kakobuy: 'KakoBuy', oopbuy: 'OopBuy', acbuy: 'ACBuy', qcitems: 'QCItems' };
function pdQcBySource(result) {
  const out = {};
  if (!result || !result.qcGroups) return out;
  for (const key in result.qcGroups) {
    const groups = result.qcGroups[key];
    if (!Array.isArray(groups)) continue;
    const seen = new Set(), list = [];
    groups.forEach(g => (g && Array.isArray(g.photos) ? g.photos : []).forEach(ph => {
      let u = ph && ph.url;
      if (u && u.startsWith('//')) u = 'https:' + u;
      if (u && !seen.has(u)) { seen.add(u); list.push(u); }
    }));
    if (list.length) out[key] = list.slice(0, CONFIG.QC_MAX_IMAGES);
  }
  return out;
}
function pdShowQC(images) {
  const grid = pd.el.querySelector('#pdQcGrid');
  qcVirtualizer.cleanup();
  grid.innerHTML = '';
  qcVirtualizer.init(grid, document.createElement('span'));
  qcVirtualizer.allImages = images;
  const initial = images.slice(0, CONFIG.QC_INITIAL_IMAGES);
  qcVirtualizer._appendToDom(initial);
  qcVirtualizer.renderedCount = initial.length;
  qcVirtualizer.updateImagesList();
  qcVirtualizer.updatePlusTile();
  pd.el.querySelector('#pdQcCount').textContent = '(' + images.length + ')';
}

async function pdLoadQC(p, token) {
  const grid = pd.el.querySelector('#pdQcGrid'), countEl = pd.el.querySelector('#pdQcCount'), srcBox = pd.el.querySelector('#pdQcSources');
  qcVirtualizer.cleanup();
  srcBox.innerHTML = ''; srcBox.style.display = 'none';
  grid.innerHTML = Array(12).fill('<div class="pd-skel"></div>').join('');
  const urls = [...new Set([pdAgentLink(p, 'usfans'), pdAgentLink(p, 'kakobuy')].filter(Boolean))];
  const showEmpty = () => { grid.innerHTML = '<div class="qc-no-images">' + escapeHtml(pdT('noQC')) + '</div>'; countEl.textContent = '(0)'; };
  if (!urls.length) { showEmpty(); return; }
  if (pd.abort) pd.abort.abort();
  pd.abort = new AbortController();
  const signal = pd.abort.signal;
  let images = [], info = null, found = null;
  for (const url of urls) {
    if (signal.aborted) return;
    const result = await qcQueue.add(url, signal);
    if (result) {
      if (result.info && !info) info = result.info;
      const list = extractQCImages(result);
      if (list.length) { images = list; found = result; break; }
    }
  }
  if (signal.aborted || token !== pd.token || !pd.open) return;
  // Taobao przez USFans ma zaszyfrowane ID -> brak wariantów; dociągnij je z pozostałych linków (np. Kakobuy)
  const hasSkus = (i) => !!(i && ((Array.isArray(i.skus) && i.skus.length) || (Array.isArray(i.sizeChart) && i.sizeChart.length) || (Array.isArray(i.descImages) && i.descImages.length)));
  if (!hasSkus(info)) {
    for (const url of urls) {
      if (signal.aborted) return;
      const r = await qcQueue.add(url, signal);
      if (r && hasSkus(r.info)) {
        info = info || {};
        ['skus', 'sizeChart', 'descImages'].forEach(k => { if (Array.isArray(r.info[k]) && r.info[k].length && !(Array.isArray(info[k]) && info[k].length)) info[k] = r.info[k]; });
        if (!info.title) info = Object.assign({}, r.info, info);
        break;
      }
    }
    if (signal.aborted || token !== pd.token || !pd.open) return;
  }
  if (info) { try { window.pdInfo = info; } catch { } pdApplyInfo(info); }
  if (!images.length) { showEmpty(); return; }
  pd.allQc = images;
  pd.colorSel = null;
  pd.qcColors = pdExtractColorGroups(found);
  try { window.pdGroups = found.qcGroups; } catch { }
  pdPaintVariants();

  // filtr po agencie (każdy agent ma własny limit zdjęć)
  const bySrc = pdQcBySource(found), keys = Object.keys(bySrc);
  if (keys.length >= 2) {
    const sets = [{ key: 'all', label: pdT('allSrc'), list: images }].concat(keys.map(k => ({ key: k, label: PD_SRC_NAMES[k] || (k.charAt(0).toUpperCase() + k.slice(1)), list: bySrc[k] })));
    srcBox.style.display = '';
    sets.forEach((st, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pd-src-chip' + (i === 0 ? ' active' : '');
      b.innerHTML = escapeHtml(st.label) + ' <span>' + st.list.length + '</span>';
      b.addEventListener('click', () => {
        srcBox.querySelectorAll('.pd-src-chip').forEach(x => x.classList.toggle('active', x === b));
        pd.allQc = st.list; pd.colorSel = null; pdClearQcFilter(); pdPaintVariants();
        pdShowQC(st.list);
      });
      srcBox.appendChild(b);
    });
  }
  pdShowQC(images);
  if (pd.selColor && pd.variants) {
    const c = pd.variants.colors.find(x => x.label === pd.selColor);
    if (c) pdFilterQcByColor(c);
  }
}

function openProductDetail(p, opts) {
  if (!p) return;
  opts = opts || {};
  pdBuild();
  const wasOpen = pd.open;
  pdClosePops();
  pd.p = p;
  pd.token++;
  pdRender(p);
  pd.el.classList.add('active');
  pd.open = true;
  document.body.style.overflow = 'hidden';
  pd.scroll.scrollTop = 0;
  if (opts.push !== false) {
    try { pd.depth++; history.pushState({ pd: pd.depth }, '', pdHashFor(p)); } catch { }
  }
  pdRenderRelated(p);
  pdLoadQC(p, pd.token);
  if (!wasOpen) pd.el.querySelector('#pdBack').focus({ preventScroll: true });
}

function pdCloseUI() {
  if (!pd.open) return;
  pd.open = false;
  pd.token++;
  pd.el.classList.remove('active');
  pdClosePops();
  if (pd.abort) { pd.abort.abort(); pd.abort = null; }
  qcVirtualizer.cleanup();
  qcState.allImages = []; qcState.imagesList = []; qcState.loadedCount = 0; qcState.currentIndex = 0;
  document.body.style.overflow = '';
}

function closeProductDetail() {
  if (!pd.open) return;
  const d = pd.depth;
  pd.depth = 0;
  pdCloseUI();
  if (d > 0) { pd.closing = true; try { history.go(-d); } catch { pd.closing = false; } }
  else { try { history.replaceState(null, '', location.pathname + location.search); } catch { } }
}

function pdOpenFromHash() {
  const p = pdFindFromHash();
  if (p && !pd.open) openProductDetail(p, { push: false });
}

window.addEventListener('popstate', () => {
  if (pd.closing) {
    pd.closing = false;
    try { history.replaceState(null, '', location.pathname + location.search); } catch { }
    return;
  }
  const p = pdFindFromHash();
  if (p) {
    pd.depth = (history.state && history.state.pd) || 0;
    if (!(pd.open && pd.p === p)) openProductDetail(p, { push: false });
  } else if (pd.open) {
    pd.depth = 0;
    pdCloseUI();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !pd.open) return;
  if ($('qcLightboxOverlay')?.classList.contains('active') || $('lightboxOverlay')?.classList.contains('active')) return;
  if (pd.el.querySelector('.pd-pop.open')) { pdClosePops(); return; }
  closeProductDetail();
});

document.addEventListener('DOMContentLoaded', initApp);

/* ============================================================
   MOBILE HAMBURGER MENU
   ============================================================ */
(function() {
  'use strict';
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburgerBtn');
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('mobileMenuOverlay');
    const closeBtn = document.getElementById('mobileMenuClose');
    const links = document.querySelectorAll('.mobile-menu-link');
    if (!hamburger || !menu || !overlay) return;
    function openMenu() {
      menu.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      menu.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    hamburger.addEventListener('click', openMenu);
    overlay.addEventListener('click', closeMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.dataset.view;
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        closeMenu();
        if (typeof window.switchView === 'function') window.switchView(view);
        const desktopMap = { home: 'navHome', products: 'navSpreadsheet', lastfinds: 'navLastFinds', promo: 'navPromo', outfits: 'navOutfits', tools: 'navTools', sellers: 'navSellers', qcsearch: 'navQCSearch' };
        const desktopId = desktopMap[view];
        if (desktopId) {
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          const el = document.getElementById(desktopId);
          if (el) el.classList.add('active');
        }
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('active')) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && menu.classList.contains('active')) closeMenu();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMobileMenu);
  else initMobileMenu();
})();
// ============================================
// FUNKCJE: POPUPY I LOGIKA AGENTA
// ============================================

// NOWA FUNKCJA: Zapisuje wybór agenta (wizualnie w popupie)
function selectAgentButton(name) {
  state.tempSelectedAgent = name;
  
  const usfansBtn = document.querySelector('.agent-select-btn[onclick*="usfans"]');
  const kakobuyBtn = document.querySelector('.agent-select-btn[onclick*="kakobuy"]');
  
  if (usfansBtn && kakobuyBtn) {
    const usfansCircle = usfansBtn.querySelector('div[style*="border-radius: 50%"]');
    const kakobuyCircle = kakobuyBtn.querySelector('div[style*="border-radius: 50%"]');
    
    if (usfansCircle) {
        usfansCircle.style.borderColor = 'rgba(255,255,255,0.2)';
        usfansCircle.innerHTML = ''; // Usuwa środek
    }
    if (kakobuyCircle) {
        kakobuyCircle.style.borderColor = 'rgba(255,255,255,0.2)';
        kakobuyCircle.innerHTML = '';
    }

    const selectedBtn = name === 'usfans' ? usfansBtn : kakobuyBtn;
    const selectedCircle = name === 'usfans' ? usfansCircle : kakobuyCircle;
    
    if (selectedCircle) {
        selectedCircle.style.borderColor = '#ffffff';
        selectedCircle.innerHTML = '<div style="width: 10px; height: 10px; background: #ffffff; border-radius: 50%;"></div>';
    }
  }
}

// NOWA FUNKCJA: Wywoływana po kliknięciu "Continue"
function confirmAgentSelection() {
  // Jeśli użytkownik nic nie kliknął, wybierz domyślnie USFans
  const finalAgent = state.tempSelectedAgent || 'usfans';
  selectAgent(finalAgent);
}

function showLanguagePopup() { $('languagePopupOverlay')?.classList.add('active'); }
function hideLanguagePopup() { $('languagePopupOverlay')?.classList.remove('active'); }

function selectLanguage(lang) {
  state.currentLanguage = lang;
  localStorage.setItem('selectedLanguage', lang);
  $$('.language-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
}

function confirmLanguage() {
  hideLanguagePopup();
  localStorage.setItem('hasVisited', 'true');
  state.isFirstVisit = false;
  setupLanguage();
  renderCategories();
  renderHomeFeatured();
  renderHomeLatest();
  renderHomeSellers();
  applyFiltersAndSort();
  setTimeout(showAgentPopup, 300);
}

function showAgentPopup() { 
    state.tempSelectedAgent = null; // Reset przy każdym otwarciu
    $('agentPopupOverlay')?.classList.add('active'); 
}
function closeAgentPopup() { $('agentPopupOverlay')?.classList.remove('active'); }

function selectAgent(name) {
  state.preferredAgent = name;
  localStorage.setItem('preferredAgent', name);
  updateRegisterPopup();
  closeAgentPopup();
  filterCache.invalidate();
  applyFiltersAndSort();
  setTimeout(showRegisterPopup, 500);
}

function showRegisterPopup() { $('popupOverlay')?.classList.add('active'); }
function hideRegisterPopup() { $('popupOverlay')?.classList.remove('active'); }

function updateRegisterPopup() {
  const config = agentConfig[state.preferredAgent || 'usfans'];
  if (!config) return;
  const set = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
  set('popupHeadline', config.headline);
  const desc = $('popupDesc'); if (desc) desc.innerHTML = config.desc;
  set('popupSubtextCode', config.code);
  set('popupCodeLabel', config.codeLabel);
  set('popupCodeValue', config.code);
  set('popupBtnText', config.btnText);
  set('popupFooter', config.footer);
  const btn = $('popupRegisterBtn'); if (btn) btn.href = config.btnUrl;
}

function copyCode() {
  const code = $('popupCodeValue')?.textContent || 'CARE40';
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(code).then(showCopyFeedback).catch(showCopyFeedback);
  else {
    const t = document.createElement('textarea');
    t.value = code;
    document.body.appendChild(t);
    t.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(t);
    showCopyFeedback();
  }
}

function showCopyFeedback() {
  const btn = document.querySelector('.copy-code-btn');
  if (!btn) return;
  const orig = btn.innerHTML;
  btn.innerHTML = 'Skopiowano!';
  setTimeout(() => btn.innerHTML = orig, 2000);
}

function closePromoBanner() {
  $('promoBanner')?.classList.add('hidden');
  document.body.classList.add('no-banner');
  localStorage.setItem('promoBannerClosed', 'true');
}

function showToast(msg) {
  const existing = document.querySelector('.outfit-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'outfit-toast';
  toast.textContent = msg;
  toast.style.cssText = 'position:fixed;bottom:30px;left:50%;transform:translateX(-50%) translateY(20px);background:rgba(19,19,21,0.95);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,0.4);color:#fff;padding:14px 24px;border-radius:12px;font-size:14px;font-weight:600;z-index:10000;opacity:0;transition:all 0.3s ease;box-shadow:0 12px 40px rgba(0,0,0,0.6);pointer-events:none;';
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function setupLanguage() {
  const lang = translations[state.currentLanguage];
  const set = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
  const setQ = (id, txt) => { const el = $(id); if (el && el.querySelector('span')) el.querySelector('span').textContent = txt; };
  setQ('navSpreadsheet', lang.spreadsheet);
  setQ('navSellers', lang.sellers);
  const search = $('search'); if (search) search.placeholder = lang.searchPlaceholder;
  set('lblSorting', lang.sorting);
  set('optDefault', lang.defaultSort);
  set('optAsc', lang.priceAsc);
  set('optDesc', lang.priceDesc);
  set('lblPriceFilter', lang.priceFilter);
  const min = $('priceMin'); if (min) min.placeholder = lang.min;
  const max = $('priceMax'); if (max) max.placeholder = lang.max;
  set('clearFilterBtn', lang.clearFilter);
  set('agentPopupTitle', lang.agentPopupTitle);
  set('agentPopupDesc', lang.agentPopupDesc);
  set('langPopupTitle', lang.langPopupTitle);
  set('langPopupDesc', lang.langPopupDesc);
  set('confirmLangBtn', lang.langConfirm);
}