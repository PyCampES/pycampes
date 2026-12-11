import { Head } from "vite-react-ssg";

// The page's title and description, for the browser tab, search engines and
// links shared on social networks.
function PageMeta({ title, description }) {
  const fullTitle = title ? `${title} · PyCamp España` : "PyCamp España";
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta property="og:title" content={fullTitle} />
      {description && <meta name="description" content={description} />}
      {description && <meta property="og:description" content={description} />}
    </Head>
  );
}

export default PageMeta;
