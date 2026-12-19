import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useWebsiteStock } from '../../hooks/useWebsiteStock';
import { faqPageJsonLd } from '../../seo/faqJsonLd';
import { stockItemListJsonLd } from '../../seo/itemListJsonLd';
import { jsonLdGraph } from '../../seo/jsonLdGraph';
import { autoDealerJsonLd } from '../../seo/organizationJsonLd';
import { metaForPath } from '../../seo/routeMeta';
import { usePageMeta } from '../../seo/usePageMeta';
import { websiteJsonLd } from '../../seo/websiteJsonLd';

/**
 * Default SEO for static public routes. Dynamic pages (e.g. car details) set their own meta.
 */
export function RouteSeo() {
  const { pathname } = useLocation();
  const isCarDetail = /^\/cars\/[^/]+$/.test(pathname);
  const isAdmin = pathname.startsWith('/admin');
  const meta = metaForPath(pathname);
  const stock = useWebsiteStock();

  const jsonLd = useMemo(() => {
    if (pathname === '/') {
      return jsonLdGraph(autoDealerJsonLd(), websiteJsonLd(), faqPageJsonLd());
    }
    if (pathname === '/buy') {
      return jsonLdGraph(autoDealerJsonLd(), stockItemListJsonLd(stock), websiteJsonLd());
    }
    if (pathname === '/sell' || pathname === '/about' || pathname === '/contact') {
      return jsonLdGraph(autoDealerJsonLd(), websiteJsonLd());
    }
    if (pathname === '/cars') {
      return jsonLdGraph(autoDealerJsonLd(), stockItemListJsonLd(stock));
    }
    return undefined;
  }, [pathname, stock]);

  usePageMeta({
    enabled: !isCarDetail && !isAdmin,
    title: meta.title,
    description: meta.description,
    path: meta.path,
    ogImage: '/images/unity-motors-yard.png',
    jsonLd,
  });

  usePageMeta({
    enabled: isAdmin,
    noIndex: true,
    title: 'Admin',
    description: 'Unity Auto Solution admin area.',
    path: pathname,
  });

  return null;
}