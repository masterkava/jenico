import { handle, ok } from "@/server/http";
import { listCategories, listProducts } from "@/server/store";

export const dynamic = "force-dynamic";

// GET /api/catalog: categories and all products. Hidden ones come with active: false, so old links
// and carts can say "not available" instead of breaking.
export const GET = handle(async () => ok({ categories: listCategories(), products: listProducts({ includeHidden: true }) }));
