import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import "../styles/globals.scss";
import { Layout, Preloader } from "../components";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/next"

function MyApp({ Component, pageProps }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  return (
    <>
      <Layout>
        <Head>
          <title>Nouhayla En-nadri | PhD Student in AI for Healthcare</title>
          <meta
            name="description"
            content="Nouhayla En-nadri, PhD student in Artificial Intelligence at Université Euromed de Fès (UEMF). Research on federated, self-supervised, multimodal foundation models for early detection and risk stratification in healthcare."
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link
            rel="icon"
            href={`data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><text x="2" y="20" font-size="12" font-family="Arial" fill="black">NOYL</text></svg>`}
          />
        </Head>
        <Component {...pageProps} />
      </Layout>
      <Analytics />
    </>
  );
}

export default MyApp;
