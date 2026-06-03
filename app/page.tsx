import Home from "../components/Home";
import { getHomeData } from "../sanity/fetch";

export const revalidate = 60;

export default async function Page() {
  const data = await getHomeData();
  return <Home {...data} />;
}
