import Header from "./components/Header";
import Gallery from "./components/Gallery";
import ProductInfo from "./components/ProductInfo";
import ExtraInfo from "./components/ExtraInfo";
import Reviews from "./components/Reviews";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <>
     <Header />
     <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="grid gap-10 md:grid-cols-2">
        <Gallery />
        <ProductInfo />
      </section>
      <ExtraInfo />
      <Reviews />
     </main>
     <Newsletter />
     <Footer />
    </>
  )
}