import "../styles/globals.css";
import Layout from "../components/Layout";

function MyApp({ Component, pageProps, router }) {
  const isHome = router.pathname === "/";

  return (
    <Layout isHome={isHome}>
      <Component {...pageProps} />
    </Layout>
  );
}

export default MyApp;
