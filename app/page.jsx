import Features from "./Components/Features/Features";
import Footer from "./Components/Footer/Footer";
import Head from "./Components/Head/Head";
import Plans from "./Components/Plans/Plans";

export default function Home() {
  return (
    <main>
      <Head />
      <Features/>
      <Plans/>
      <Footer/>
    </main>
  );
}
