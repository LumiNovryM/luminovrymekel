import Entry from "@/components/entry/entry";
import { portfolio } from "@/content/portfolio";

/**
 * Halaman pertama: intro sinematik (bisa di-skip) -> character select.
 */
const Home = () => {
  return <Entry profile={portfolio.profile} />;
};

export default Home;
