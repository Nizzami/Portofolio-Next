import Footer from "@/components/Footer";

export const metadata = {
  title: "About | Nizam",
  description:
    "Product-Minded Software Engineer specializing in Next.js, Spring Boot, and AI Solutions.",
};
export default function Layout({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
