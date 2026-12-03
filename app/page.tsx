import Home from "../components/Home";
import { getHomeData } from "../sanity/fetch";

export const revalidate = 3600;

export default async function Page() {
  const data = await getHomeData();
  return <Home {...data} />;
}
