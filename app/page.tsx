import Entry from "@/components/entry/entry";
import { getPortfolio } from "@/content";

/**
 * Halaman pertama: pilih bahasa -> intro sinematik (bisa di-skip) -> character select.
 */
const Home = () => {
  return <Entry profiles={{ en: getPortfolio("en").profile, id: getPortfolio("id").profile }} />;
};

export default Home;
