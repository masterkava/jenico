import Storefront from "@/components/Storefront";

// The page shell: header, footer and the empty areas the storefront script fills in.
// Routes inside the store use the URL hash (#shop, #p-JM101, #cart, #admin ...), as in the static prototype.
export default function Home() {
  return (
    <>
      <div className="strip">
        <div className="wrap">
          <span>Free delivery across India on orders over ₹499</span>
          <span>Wholesale rates for approved resellers</span>
          <span>Shop no. 17, Poonam Sagar, Mira Road East · open till 8:30 pm</span>
          <a href="#themes" style={{ color: "inherit" }}>Compare colour themes</a>
        </div>
      </div>
      <header className="top">
        <div className="wrap">
          <div className="hrow">
            <a className="logo" href="#home" aria-label="Jenico Mart home"><b>jenico</b><i>MART</i></a>
            <form className="search" id="sform" role="search">
              <label className="sr" htmlFor="q">Search products</label>
              <input id="q" type="search" placeholder="Search choppers, mops, hooks…" autoComplete="off" />
              <button type="submit">Search</button>
            </form>
            <nav className="hnav" id="hnav"></nav>
          </div>
          <nav className="cats" id="catnav" aria-label="Categories"></nav>
        </div>
        <div className="awn" aria-hidden="true"></div>
      </header>
      <main id="app"></main>
      <footer>
        <div className="wrap">
          <div><b>Jenico Mart</b>Household gadgets for homes, shops and resellers, from Mira Road since 2020.</div>
          <div><b>Shop</b><a href="#shop">All products</a><a href="#c-kitchen">Kitchen tools</a><a href="#c-cleaning">Cleaning</a><a href="#c-bathroom">Bathroom</a></div>
          <div><b>For business</b><a href="#reseller">Become a reseller</a><a href="#login">Reseller login</a><a href="#admin">Staff login</a></div>
          <div><b>Visit or call</b>Shop no. 17, Kinjal La Vista, Poonam Sagar Complex, Mira Road East 401107<br />096995 27986</div>
        </div>
        <div className="wrap fine">Prototype with sample products, prices and stock. Nothing here is a real order.</div>
      </footer>
      <div className="proto" id="proto" aria-label="Prototype controls"></div>
      <div className="toast" id="toast" role="status" aria-live="polite"></div>
      <Storefront />
    </>
  );
}
