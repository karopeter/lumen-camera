import Header from "../components/Header";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";


export default function ShopLayout({ children }: { children: React.ReactNode }) {
    return (
     <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <Newsletter />
      <Footer />
     </>
    );
}