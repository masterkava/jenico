// Jenico Mart sample catalogue for the storefront prototype.
// All prices, stock levels and descriptions are dummy data.
// Fields: id, name, cat, art (drawing), mrp, price (retail, incl. GST), ws (wholesale per piece), moq (reseller minimum), stock, tags, desc, features
window.JM_CATS = [
  { id: "kitchen", name: "Kitchen tools", hi: "रसोई", tint: "#FFE0D3", ink: "#B3361F", blurb: "Choppers, moulds and gadgets that save time at the stove." },
  { id: "cleaning", name: "Cleaning", hi: "सफ़ाई", tint: "#D6EEFF", ink: "#1D5FA8", blurb: "Mops, brushes and cloths for every corner." },
  { id: "bathroom", name: "Bathroom", hi: "बाथरूम", tint: "#D4F2EA", ink: "#18715B", blurb: "Hooks, mats and holders that keep things dry and tidy." },
  { id: "storage", name: "Storage and travel", hi: "स्टोरेज", tint: "#FFF0BF", ink: "#8A5A00", blurb: "Pouches, bottles and organisers for home and on the go." },
  { id: "baby", name: "Baby and kids", hi: "बच्चे", tint: "#FFDDEB", ink: "#A82560", blurb: "Toys, markers and first-brush care for little ones." },
  { id: "body", name: "Body care", hi: "देखभाल", tint: "#E7DDFF", ink: "#5B3BB5", blurb: "Rollers, massagers and supports for everyday comfort." },
  { id: "appliances", name: "Mini appliances", hi: "उपकरण", tint: "#DCE3FF", ink: "#2438C9", blurb: "Small rechargeable helpers for quick jobs." },
  { id: "household", name: "Household", hi: "घर", tint: "#E3F3D2", ink: "#3D6B14", blurb: "Aprons, clothes lines and stands for daily use." }
];

window.JM_PRODUCTS = [
  ["JM101","Pull-cord vegetable chopper, 900 ml","kitchen","chopper",499,249,142,6,180,["best"],"Chops onions, chillies and herbs in a few pulls with no tears and no electricity.",["Three stainless steel blades","900 ml bowl with a non-slip base","Comes apart for washing"]],
  ["JM102","Ice ball tray, 4 spheres","kitchen","tray",299,149,78,12,240,[],"Makes four slow-melting 5 cm ice balls for drinks and desserts.",["Food-grade silicone","Leak-proof lid with fill hole","Freezes in about 6 hours"]],
  ["JM103","Kulfi mould set of 6 with sticks","kitchen","mould",249,129,66,12,95,[],"Classic cone moulds for home-made kulfi and ice lollies.",["Six moulds on a standing tray","Reusable plastic sticks","Releases easily under warm water"]],
  ["JM104","Gas saver burner stand","kitchen","burner",149,79,41,24,320,["best","under99"],"Lifts the pan to focus the flame, so food heats faster on less gas.",["Fits most 2 and 4 burner stoves","Heat-resistant steel","Wipes clean"]],
  ["JM105","Chimney and stove foam cleaner, 500 ml","kitchen","spray",299,159,88,12,60,[],"Thick foam that loosens oil and grease from chimneys, tiles and stoves.",["Spray, wait 2 minutes, wipe","Safe on steel and glass","500 ml bottle"]],
  ["JM106","Stainless steel Y-peeler, pack of 2","kitchen","peeler",149,69,34,24,410,["under99"],"Sharp swivel blades for potatoes, carrots and cucumbers.",["Rust-resistant blade","Built-in potato-eye scoop","Pack of two"]],
  ["JM107","Silicone spatula set of 3","kitchen","spatula",399,199,112,6,75,[],"Heat-safe spatulas for non-stick pans, batters and scraping bowls clean.",["Safe up to 230 °C","One-piece, no gaps for dirt","Small, medium and large"]],
  ["JM108","Grater with collecting box","kitchen","grater",349,179,98,6,8,[],"Four blades on one box so cheese, carrots and ginger land in the container.",["Four blade styles","Box with measure marks","Non-slip lid"]],
  ["JM109","Oil dispenser bottle, 500 ml","kitchen","bottle",249,129,70,12,130,["new"],"Pour or drizzle oil without drips or a sticky shelf.",["Drip-free spout","Clear body to see the level","500 ml"]],
  ["JM110","Fridge storage containers, set of 6","kitchen","box",599,329,189,6,0,[],"Stackable containers that keep vegetables and leftovers fresh longer.",["Airtight lids","Three sizes, two of each","BPA-free plastic"]],

  ["JM201","Spin mop with bucket","cleaning","mop",1499,799,495,2,42,["best"],"Wash and spin-dry the mop head in one bucket, with no wet hands.",["360° rotating head","Two microfibre refills","Steel spin basket"]],
  ["JM202","X-type flat mop","cleaning","mop",699,349,205,4,65,[],"Self-wringing flat mop that reaches under beds and sofas.",["Twist to wring","Washable pad","Extends to 130 cm"]],
  ["JM203","2-in-1 sofa and window brush","cleaning","brush",249,110,58,12,210,[],"Soft bristles on one end and a rubber wiper on the other.",["For sofas, screens and glass","Hanging loop","Long grip handle"]],
  ["JM204","Sink scrub brush with soap holder","cleaning","brush",199,99,52,12,300,["under99"],"Fill the handle with dish soap and scrub pans without wasting it.",["Press-to-release soap","Stiff, long-lasting bristles","Stands on its own"]],
  ["JM205","Microfibre cloths, pack of 5","cleaning","cloth",299,149,79,12,180,[],"Lint-free cloths for glass, steel, cars and screens.",["30 × 30 cm each","Five colours to keep jobs apart","Machine washable"]],
  ["JM206","Toilet brush with holder","cleaning","brush",299,159,86,6,90,[],"Slim brush with a curved head that reaches under the rim.",["Ventilated holder","Long handle","Fits small bathrooms"]],
  ["JM207","Window squeegee wiper","cleaning","squeegee",249,129,69,12,14,["new"],"Rubber blade clears water from glass, tiles and shower doors in one pass.",["30 cm blade","Comfort grip","Hang to dry"]],

  ["JM301","Anti-slip bathtub stickers, 24 pcs","bathroom","mat",199,99,48,24,260,["under99"],"Clear textured stickers that stop slips on wet tiles and tubs.",["Strong waterproof adhesive","Nearly invisible","24 pieces"]],
  ["JM302","Adhesive wall hooks, pack of 10","bathroom","hook",149,59,28,24,520,["best","under99"],"No-drill hooks for towels, keys and bags.",["Holds up to 3 kg each","Peels off cleanly","Works on tile, glass and wood"]],
  ["JM303","Laundry soap box with drain","bathroom","soapbox",149,79,39,24,150,["under99"],"Keeps laundry bars dry so they last longer.",["Drain tray","Snap-shut lid","Fits large bars"]],
  ["JM304","Shower corner caddy shelf","bathroom","shelf",499,279,158,4,38,[],"Two-tier corner shelf for shampoo and soap, mounted without drilling.",["Rust-free frame","Drains water quickly","Holds up to 5 kg"]],
  ["JM305","Toothbrush holder with paste dispenser","bathroom","dispenser",599,299,172,4,47,["new"],"Wall-mounted holder that squeezes the right amount of toothpaste.",["Holds 5 brushes","Dust cover","No-drill mounting"]],
  ["JM306","Anti-slip bath mat, 40 × 60 cm","bathroom","mat",399,199,109,6,70,[],"Soft, quick-dry mat with suction cups underneath.",["Mould-resistant","Suction grip","Machine washable"]],

  ["JM401","Waterproof travel toiletry bag","storage","bag",399,199,108,6,115,[],"Hanging bag with clear pockets for brushes, bottles and creams.",["Hook to hang it","Four pockets","Wipe-clean lining"]],
  ["JM402","Cable organiser pouch","storage","pouch",299,149,79,12,140,[],"Elastic loops and mesh pockets for chargers, cables and earphones.",["Zip closure","Fits a power bank","Light and slim"]],
  ["JM403","Monsoon waterproof mobile pouch","storage","pouch",149,69,33,24,600,["best","under99"],"Keeps your phone dry in rain while the screen still works.",["Fits phones up to 7 inch","Neck strap","Three-seal lock"]],
  ["JM404","Drawer organiser, set of 4","storage","box",349,179,96,6,88,[],"Trays in mixed sizes to sort cutlery, make-up and stationery.",["Mix and match sizes","Non-slip feet","Easy to wash"]],
  ["JM405","Over-door 6-hook hanger","storage","hook",299,149,80,6,55,[],"Hangs over any door for towels, bags and clothes.",["Six double hooks","No tools needed","Padded to protect doors"]],
  ["JM406","Steel water bottle, 1 litre","storage","bottle",499,249,145,6,120,[],"Single-wall stainless steel bottle for school, office and gym.",["Leak-proof cap","No plastic taste","1 litre"]],
  ["JM407","Under-bed storage bags, 2 pcs","storage","bag",599,299,168,4,0,[],"Large zip bags for quilts and winter clothes.",["Clear window","Strong handles","Folds flat when empty"]],

  ["JM501","Pull-back toy trucks, set of 4","baby","truck",399,199,104,6,140,[],"Pull back, let go and watch them race. No batteries.",["Four construction trucks","Rounded edges","For ages 3 and up"]],
  ["JM502","Washable kids' markers, 12 colours","baby","marker",249,129,66,12,160,[],"Bright markers that wash off hands, walls and clothes.",["Non-toxic ink","Thick tips for small hands","12 colours"]],
  ["JM503","3-sided baby toothbrush","baby","toothbrush",149,79,40,24,200,["under99"],"Cleans the front, back and top of teeth in one stroke.",["Extra-soft bristles","Easy-grip handle","For ages 2 to 6"]],
  ["JM504","Silicone baby bib with pocket","baby","bib",299,149,78,6,9,[],"Soft bib with a deep pocket that catches crumbs and spills.",["Adjustable neck","Wipes clean","Rolls up for travel"]],
  ["JM505","Bubble wand set","baby","bubble",199,99,49,24,230,["new","under99"],"Big bubbles for birthdays and the park.",["Three wand sizes","Refillable solution","Spill-safe tray"]],

  ["JM601","Ice face roller","body","roller",399,199,104,6,95,["best"],"Chill it in the freezer and roll to calm puffy skin.",["Gel-filled roller","Fits in the fridge door","Easy grip"]],
  ["JM602","Scalp massager shampoo brush","body","massager",199,99,50,12,280,["under99"],"Soft silicone tips that work shampoo in and relax the scalp.",["Use wet or dry","Fits in the palm","Gentle on hair"]],
  ["JM603","Jawline exerciser, 2 pcs","body","ring",299,149,74,12,60,[],"Bite-and-release trainer in two resistance levels.",["Food-grade silicone","Light and medium levels","Travel case"]],
  ["JM604","Back support belt","body","belt",799,449,258,4,35,[],"Breathable belt that supports the lower back when lifting or sitting long hours.",["Adjustable straps","Four flexible stays","Sizes M to XL"]],
  ["JM605","Silicone toe separators, 2 pairs","body","sleeve",199,99,46,24,170,["under99"],"Gently spaces toes to ease pressure and rubbing.",["Soft gel","Wear with or without shoes","Washable"]],
  ["JM606","Gel heel protectors, 1 pair","body","sleeve",249,129,63,12,110,[],"Cushions dry, cracked heels and reduces shoe rubbing.",["Gel lining","Stretch fabric","One size fits most"]],
  ["JM607","Long-handle back scrubber","body","brush",99,49,24,48,380,["under99"],"Reach your whole back in the shower.",["Curved 40 cm handle","Firm bristles","Hanging loop"]],

  ["JM701","Mini handheld steam iron","appliances","iron",1999,999,640,2,28,["best"],"Removes creases from shirts and curtains in minutes, hanging or flat.",["Ready in 25 seconds","Removable water tank","Folding handle for travel"]],
  ["JM702","USB water dispenser pump","appliances","pump",499,279,162,6,90,[],"Clips onto 20 litre water cans and pumps at the touch of a button.",["USB rechargeable","Fits most cans","Food-grade pipe"]],
  ["JM703","USB electric mini chopper","appliances","chopper",1299,699,430,2,12,["new"],"Cordless chopper for garlic, chillies and baby food.",["Charges by USB","Three blades","250 ml bowl"]],
  ["JM704","Clip-on USB fan","appliances","fan",799,399,236,4,64,[],"Clips to a desk, pram or bed rail, with three speeds.",["Rechargeable battery","Bendable neck","Quiet motor"]],
  ["JM705","Electric lint remover","appliances","lint",699,349,205,4,50,[],"Shaves fuzz and pills off sweaters, sofas and blankets.",["Three blade guards","Rechargeable","Clear lint box"]],

  ["JM801","Waterproof kitchen apron","household","apron",299,149,77,6,130,[],"Keeps oil and water off your clothes, with a front pocket.",["Adjustable neck strap","Wipe-clean fabric","One size"]],
  ["JM802","Retractable clothes line, 12 m","household","line",399,199,110,6,85,[],"Pull out to dry clothes, push a button to roll it back in.",["12 m line","Wall-mounted case","Holds up to 15 kg"]],
  ["JM803","Adjustable mobile stand","household","stand",249,119,62,12,260,[],"Folding stand for video calls, recipes and reels.",["Adjustable angle","Fits phones and small tablets","Folds flat"]]
].map(function (r) {
  return { id: r[0], name: r[1], cat: r[2], art: r[3], mrp: r[4], price: r[5], ws: r[6], moq: r[7], stock: r[8], tags: r[9], desc: r[10], features: r[11] };
});
