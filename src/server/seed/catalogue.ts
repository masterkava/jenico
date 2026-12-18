// Seed catalogue: the same 8 categories and 50 dummy products as the static prototype.
// All prices, stock levels and descriptions are dummy data.
import type { categories, products } from "../db/schema";

type Cat = typeof categories.$inferInsert;
type Prod = Omit<typeof products.$inferInsert, "updatedAt" | "sort">;

export const SEED_CATEGORIES: Cat[] = [
  {
    "id": "kitchen",
    "name": "Kitchen tools",
    "hi": "रसोई",
    "tint": "#FFE0D3",
    "ink": "#B3361F",
    "blurb": "Choppers, moulds and gadgets that save time at the stove.",
    "sort": 0
  },
  {
    "id": "cleaning",
    "name": "Cleaning",
    "hi": "सफ़ाई",
    "tint": "#D6EEFF",
    "ink": "#1D5FA8",
    "blurb": "Mops, brushes and cloths for every corner.",
    "sort": 1
  },
  {
    "id": "bathroom",
    "name": "Bathroom",
    "hi": "बाथरूम",
    "tint": "#D4F2EA",
    "ink": "#18715B",
    "blurb": "Hooks, mats and holders that keep things dry and tidy.",
    "sort": 2
  },
  {
    "id": "storage",
    "name": "Storage and travel",
    "hi": "स्टोरेज",
    "tint": "#FFF0BF",
    "ink": "#8A5A00",
    "blurb": "Pouches, bottles and organisers for home and on the go.",
    "sort": 3
  },
  {
    "id": "baby",
    "name": "Baby and kids",
    "hi": "बच्चे",
    "tint": "#FFDDEB",
    "ink": "#A82560",
    "blurb": "Toys, markers and first-brush care for little ones.",
    "sort": 4
  },
  {
    "id": "body",
    "name": "Body care",
    "hi": "देखभाल",
    "tint": "#E7DDFF",
    "ink": "#5B3BB5",
    "blurb": "Rollers, massagers and supports for everyday comfort.",
    "sort": 5
  },
  {
    "id": "appliances",
    "name": "Mini appliances",
    "hi": "उपकरण",
    "tint": "#DCE3FF",
    "ink": "#2438C9",
    "blurb": "Small rechargeable helpers for quick jobs.",
    "sort": 6
  },
  {
    "id": "household",
    "name": "Household",
    "hi": "घर",
    "tint": "#E3F3D2",
    "ink": "#3D6B14",
    "blurb": "Aprons, clothes lines and stands for daily use.",
    "sort": 7
  }
];

export const SEED_PRODUCTS: Prod[] = [
  {"id":"JM101","name":"Pull-cord vegetable chopper, 900 ml","cat":"kitchen","art":"chopper","mrp":499,"price":249,"ws":142,"moq":6,"stock":180,"tags":["best"],"desc":"Chops onions, chillies and herbs in a few pulls with no tears and no electricity.","features":["Three stainless steel blades","900 ml bowl with a non-slip base","Comes apart for washing"]},
  {"id":"JM102","name":"Ice ball tray, 4 spheres","cat":"kitchen","art":"tray","mrp":299,"price":149,"ws":78,"moq":12,"stock":240,"tags":[],"desc":"Makes four slow-melting 5 cm ice balls for drinks and desserts.","features":["Food-grade silicone","Leak-proof lid with fill hole","Freezes in about 6 hours"]},
  {"id":"JM103","name":"Kulfi mould set of 6 with sticks","cat":"kitchen","art":"mould","mrp":249,"price":129,"ws":66,"moq":12,"stock":95,"tags":[],"desc":"Classic cone moulds for home-made kulfi and ice lollies.","features":["Six moulds on a standing tray","Reusable plastic sticks","Releases easily under warm water"]},
  {"id":"JM104","name":"Gas saver burner stand","cat":"kitchen","art":"burner","mrp":149,"price":79,"ws":41,"moq":24,"stock":320,"tags":["best","under99"],"desc":"Lifts the pan to focus the flame, so food heats faster on less gas.","features":["Fits most 2 and 4 burner stoves","Heat-resistant steel","Wipes clean"]},
  {"id":"JM105","name":"Chimney and stove foam cleaner, 500 ml","cat":"kitchen","art":"spray","mrp":299,"price":159,"ws":88,"moq":12,"stock":60,"tags":[],"desc":"Thick foam that loosens oil and grease from chimneys, tiles and stoves.","features":["Spray, wait 2 minutes, wipe","Safe on steel and glass","500 ml bottle"]},
  {"id":"JM106","name":"Stainless steel Y-peeler, pack of 2","cat":"kitchen","art":"peeler","mrp":149,"price":69,"ws":34,"moq":24,"stock":410,"tags":["under99"],"desc":"Sharp swivel blades for potatoes, carrots and cucumbers.","features":["Rust-resistant blade","Built-in potato-eye scoop","Pack of two"]},
  {"id":"JM107","name":"Silicone spatula set of 3","cat":"kitchen","art":"spatula","mrp":399,"price":199,"ws":112,"moq":6,"stock":75,"tags":[],"desc":"Heat-safe spatulas for non-stick pans, batters and scraping bowls clean.","features":["Safe up to 230 °C","One-piece, no gaps for dirt","Small, medium and large"]},
  {"id":"JM108","name":"Grater with collecting box","cat":"kitchen","art":"grater","mrp":349,"price":179,"ws":98,"moq":6,"stock":8,"tags":[],"desc":"Four blades on one box so cheese, carrots and ginger land in the container.","features":["Four blade styles","Box with measure marks","Non-slip lid"]},
  {"id":"JM109","name":"Oil dispenser bottle, 500 ml","cat":"kitchen","art":"bottle","mrp":249,"price":129,"ws":70,"moq":12,"stock":130,"tags":["new"],"desc":"Pour or drizzle oil without drips or a sticky shelf.","features":["Drip-free spout","Clear body to see the level","500 ml"]},
  {"id":"JM110","name":"Fridge storage containers, set of 6","cat":"kitchen","art":"box","mrp":599,"price":329,"ws":189,"moq":6,"stock":0,"tags":[],"desc":"Stackable containers that keep vegetables and leftovers fresh longer.","features":["Airtight lids","Three sizes, two of each","BPA-free plastic"]},
  {"id":"JM201","name":"Spin mop with bucket","cat":"cleaning","art":"mop","mrp":1499,"price":799,"ws":495,"moq":2,"stock":42,"tags":["best"],"desc":"Wash and spin-dry the mop head in one bucket, with no wet hands.","features":["360° rotating head","Two microfibre refills","Steel spin basket"]},
  {"id":"JM202","name":"X-type flat mop","cat":"cleaning","art":"mop","mrp":699,"price":349,"ws":205,"moq":4,"stock":65,"tags":[],"desc":"Self-wringing flat mop that reaches under beds and sofas.","features":["Twist to wring","Washable pad","Extends to 130 cm"]},
  {"id":"JM203","name":"2-in-1 sofa and window brush","cat":"cleaning","art":"brush","mrp":249,"price":110,"ws":58,"moq":12,"stock":210,"tags":[],"desc":"Soft bristles on one end and a rubber wiper on the other.","features":["For sofas, screens and glass","Hanging loop","Long grip handle"]},
  {"id":"JM204","name":"Sink scrub brush with soap holder","cat":"cleaning","art":"brush","mrp":199,"price":99,"ws":52,"moq":12,"stock":300,"tags":["under99"],"desc":"Fill the handle with dish soap and scrub pans without wasting it.","features":["Press-to-release soap","Stiff, long-lasting bristles","Stands on its own"]},
  {"id":"JM205","name":"Microfibre cloths, pack of 5","cat":"cleaning","art":"cloth","mrp":299,"price":149,"ws":79,"moq":12,"stock":180,"tags":[],"desc":"Lint-free cloths for glass, steel, cars and screens.","features":["30 × 30 cm each","Five colours to keep jobs apart","Machine washable"]},
  {"id":"JM206","name":"Toilet brush with holder","cat":"cleaning","art":"brush","mrp":299,"price":159,"ws":86,"moq":6,"stock":90,"tags":[],"desc":"Slim brush with a curved head that reaches under the rim.","features":["Ventilated holder","Long handle","Fits small bathrooms"]},
  {"id":"JM207","name":"Window squeegee wiper","cat":"cleaning","art":"squeegee","mrp":249,"price":129,"ws":69,"moq":12,"stock":14,"tags":["new"],"desc":"Rubber blade clears water from glass, tiles and shower doors in one pass.","features":["30 cm blade","Comfort grip","Hang to dry"]},
  {"id":"JM301","name":"Anti-slip bathtub stickers, 24 pcs","cat":"bathroom","art":"mat","mrp":199,"price":99,"ws":48,"moq":24,"stock":260,"tags":["under99"],"desc":"Clear textured stickers that stop slips on wet tiles and tubs.","features":["Strong waterproof adhesive","Nearly invisible","24 pieces"]},
  {"id":"JM302","name":"Adhesive wall hooks, pack of 10","cat":"bathroom","art":"hook","mrp":149,"price":59,"ws":28,"moq":24,"stock":520,"tags":["best","under99"],"desc":"No-drill hooks for towels, keys and bags.","features":["Holds up to 3 kg each","Peels off cleanly","Works on tile, glass and wood"]},
  {"id":"JM303","name":"Laundry soap box with drain","cat":"bathroom","art":"soapbox","mrp":149,"price":79,"ws":39,"moq":24,"stock":150,"tags":["under99"],"desc":"Keeps laundry bars dry so they last longer.","features":["Drain tray","Snap-shut lid","Fits large bars"]},
  {"id":"JM304","name":"Shower corner caddy shelf","cat":"bathroom","art":"shelf","mrp":499,"price":279,"ws":158,"moq":4,"stock":38,"tags":[],"desc":"Two-tier corner shelf for shampoo and soap, mounted without drilling.","features":["Rust-free frame","Drains water quickly","Holds up to 5 kg"]},
  {"id":"JM305","name":"Toothbrush holder with paste dispenser","cat":"bathroom","art":"dispenser","mrp":599,"price":299,"ws":172,"moq":4,"stock":47,"tags":["new"],"desc":"Wall-mounted holder that squeezes the right amount of toothpaste.","features":["Holds 5 brushes","Dust cover","No-drill mounting"]},
  {"id":"JM306","name":"Anti-slip bath mat, 40 × 60 cm","cat":"bathroom","art":"mat","mrp":399,"price":199,"ws":109,"moq":6,"stock":70,"tags":[],"desc":"Soft, quick-dry mat with suction cups underneath.","features":["Mould-resistant","Suction grip","Machine washable"]},
  {"id":"JM401","name":"Waterproof travel toiletry bag","cat":"storage","art":"bag","mrp":399,"price":199,"ws":108,"moq":6,"stock":115,"tags":[],"desc":"Hanging bag with clear pockets for brushes, bottles and creams.","features":["Hook to hang it","Four pockets","Wipe-clean lining"]},
  {"id":"JM402","name":"Cable organiser pouch","cat":"storage","art":"pouch","mrp":299,"price":149,"ws":79,"moq":12,"stock":140,"tags":[],"desc":"Elastic loops and mesh pockets for chargers, cables and earphones.","features":["Zip closure","Fits a power bank","Light and slim"]},
  {"id":"JM403","name":"Monsoon waterproof mobile pouch","cat":"storage","art":"pouch","mrp":149,"price":69,"ws":33,"moq":24,"stock":600,"tags":["best","under99"],"desc":"Keeps your phone dry in rain while the screen still works.","features":["Fits phones up to 7 inch","Neck strap","Three-seal lock"]},
  {"id":"JM404","name":"Drawer organiser, set of 4","cat":"storage","art":"box","mrp":349,"price":179,"ws":96,"moq":6,"stock":88,"tags":[],"desc":"Trays in mixed sizes to sort cutlery, make-up and stationery.","features":["Mix and match sizes","Non-slip feet","Easy to wash"]},
  {"id":"JM405","name":"Over-door 6-hook hanger","cat":"storage","art":"hook","mrp":299,"price":149,"ws":80,"moq":6,"stock":55,"tags":[],"desc":"Hangs over any door for towels, bags and clothes.","features":["Six double hooks","No tools needed","Padded to protect doors"]},
  {"id":"JM406","name":"Steel water bottle, 1 litre","cat":"storage","art":"bottle","mrp":499,"price":249,"ws":145,"moq":6,"stock":120,"tags":[],"desc":"Single-wall stainless steel bottle for school, office and gym.","features":["Leak-proof cap","No plastic taste","1 litre"]},
  {"id":"JM407","name":"Under-bed storage bags, 2 pcs","cat":"storage","art":"bag","mrp":599,"price":299,"ws":168,"moq":4,"stock":0,"tags":[],"desc":"Large zip bags for quilts and winter clothes.","features":["Clear window","Strong handles","Folds flat when empty"]},
  {"id":"JM501","name":"Pull-back toy trucks, set of 4","cat":"baby","art":"truck","mrp":399,"price":199,"ws":104,"moq":6,"stock":140,"tags":[],"desc":"Pull back, let go and watch them race. No batteries.","features":["Four construction trucks","Rounded edges","For ages 3 and up"]},
  {"id":"JM502","name":"Washable kids' markers, 12 colours","cat":"baby","art":"marker","mrp":249,"price":129,"ws":66,"moq":12,"stock":160,"tags":[],"desc":"Bright markers that wash off hands, walls and clothes.","features":["Non-toxic ink","Thick tips for small hands","12 colours"]},
  {"id":"JM503","name":"3-sided baby toothbrush","cat":"baby","art":"toothbrush","mrp":149,"price":79,"ws":40,"moq":24,"stock":200,"tags":["under99"],"desc":"Cleans the front, back and top of teeth in one stroke.","features":["Extra-soft bristles","Easy-grip handle","For ages 2 to 6"]},
  {"id":"JM504","name":"Silicone baby bib with pocket","cat":"baby","art":"bib","mrp":299,"price":149,"ws":78,"moq":6,"stock":9,"tags":[],"desc":"Soft bib with a deep pocket that catches crumbs and spills.","features":["Adjustable neck","Wipes clean","Rolls up for travel"]},
  {"id":"JM505","name":"Bubble wand set","cat":"baby","art":"bubble","mrp":199,"price":99,"ws":49,"moq":24,"stock":230,"tags":["new","under99"],"desc":"Big bubbles for birthdays and the park.","features":["Three wand sizes","Refillable solution","Spill-safe tray"]},
  {"id":"JM601","name":"Ice face roller","cat":"body","art":"roller","mrp":399,"price":199,"ws":104,"moq":6,"stock":95,"tags":["best"],"desc":"Chill it in the freezer and roll to calm puffy skin.","features":["Gel-filled roller","Fits in the fridge door","Easy grip"]},
  {"id":"JM602","name":"Scalp massager shampoo brush","cat":"body","art":"massager","mrp":199,"price":99,"ws":50,"moq":12,"stock":280,"tags":["under99"],"desc":"Soft silicone tips that work shampoo in and relax the scalp.","features":["Use wet or dry","Fits in the palm","Gentle on hair"]},
  {"id":"JM603","name":"Jawline exerciser, 2 pcs","cat":"body","art":"ring","mrp":299,"price":149,"ws":74,"moq":12,"stock":60,"tags":[],"desc":"Bite-and-release trainer in two resistance levels.","features":["Food-grade silicone","Light and medium levels","Travel case"]},
  {"id":"JM604","name":"Back support belt","cat":"body","art":"belt","mrp":799,"price":449,"ws":258,"moq":4,"stock":35,"tags":[],"desc":"Breathable belt that supports the lower back when lifting or sitting long hours.","features":["Adjustable straps","Four flexible stays","Sizes M to XL"]},
  {"id":"JM605","name":"Silicone toe separators, 2 pairs","cat":"body","art":"sleeve","mrp":199,"price":99,"ws":46,"moq":24,"stock":170,"tags":["under99"],"desc":"Gently spaces toes to ease pressure and rubbing.","features":["Soft gel","Wear with or without shoes","Washable"]},
  {"id":"JM606","name":"Gel heel protectors, 1 pair","cat":"body","art":"sleeve","mrp":249,"price":129,"ws":63,"moq":12,"stock":110,"tags":[],"desc":"Cushions dry, cracked heels and reduces shoe rubbing.","features":["Gel lining","Stretch fabric","One size fits most"]},
  {"id":"JM607","name":"Long-handle back scrubber","cat":"body","art":"brush","mrp":99,"price":49,"ws":24,"moq":48,"stock":380,"tags":["under99"],"desc":"Reach your whole back in the shower.","features":["Curved 40 cm handle","Firm bristles","Hanging loop"]},
  {"id":"JM701","name":"Mini handheld steam iron","cat":"appliances","art":"iron","mrp":1999,"price":999,"ws":640,"moq":2,"stock":28,"tags":["best"],"desc":"Removes creases from shirts and curtains in minutes, hanging or flat.","features":["Ready in 25 seconds","Removable water tank","Folding handle for travel"]},
  {"id":"JM702","name":"USB water dispenser pump","cat":"appliances","art":"pump","mrp":499,"price":279,"ws":162,"moq":6,"stock":90,"tags":[],"desc":"Clips onto 20 litre water cans and pumps at the touch of a button.","features":["USB rechargeable","Fits most cans","Food-grade pipe"]},
  {"id":"JM703","name":"USB electric mini chopper","cat":"appliances","art":"chopper","mrp":1299,"price":699,"ws":430,"moq":2,"stock":12,"tags":["new"],"desc":"Cordless chopper for garlic, chillies and baby food.","features":["Charges by USB","Three blades","250 ml bowl"]},
  {"id":"JM704","name":"Clip-on USB fan","cat":"appliances","art":"fan","mrp":799,"price":399,"ws":236,"moq":4,"stock":64,"tags":[],"desc":"Clips to a desk, pram or bed rail, with three speeds.","features":["Rechargeable battery","Bendable neck","Quiet motor"]},
  {"id":"JM705","name":"Electric lint remover","cat":"appliances","art":"lint","mrp":699,"price":349,"ws":205,"moq":4,"stock":50,"tags":[],"desc":"Shaves fuzz and pills off sweaters, sofas and blankets.","features":["Three blade guards","Rechargeable","Clear lint box"]},
  {"id":"JM801","name":"Waterproof kitchen apron","cat":"household","art":"apron","mrp":299,"price":149,"ws":77,"moq":6,"stock":130,"tags":[],"desc":"Keeps oil and water off your clothes, with a front pocket.","features":["Adjustable neck strap","Wipe-clean fabric","One size"]},
  {"id":"JM802","name":"Retractable clothes line, 12 m","cat":"household","art":"line","mrp":399,"price":199,"ws":110,"moq":6,"stock":85,"tags":[],"desc":"Pull out to dry clothes, push a button to roll it back in.","features":["12 m line","Wall-mounted case","Holds up to 15 kg"]},
  {"id":"JM803","name":"Adjustable mobile stand","cat":"household","art":"stand","mrp":249,"price":119,"ws":62,"moq":12,"stock":260,"tags":[],"desc":"Folding stand for video calls, recipes and reels.","features":["Adjustable angle","Fits phones and small tablets","Folds flat"]}
];
