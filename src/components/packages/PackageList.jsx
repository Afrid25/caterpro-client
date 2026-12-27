import { serverGet } from "@/lib/serverApi";
import { PackageBrowser } from "./PackageBrowser";
import { getPackagesApiPath, readPackageView } from "./packageQuery";

/** The public packages for the filters in the address. `path` is the page that shows this list. */
export async function PackageList({ searchParams, path }) {
  const view = readPackageView(await searchParams, path);
  const [result, categories] = await Promise.all([
    serverGet(getPackagesApiPath(view)),
    serverGet("/categories"),
  ]);
  return <PackageBrowser view={view} result={result} categories={categories.data ?? []} />;
}
