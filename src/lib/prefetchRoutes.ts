/** Warm route chunks on intent (hover/focus) for faster navigations. */
const warmed = new Set<string>();

function warm(key: string, loader: () => Promise<unknown>) {
  if (warmed.has(key)) return;
  warmed.add(key);
  void loader();
}

export function prefetchRoute(path: string) {
  switch (path) {
    case '/':
      warm('home', () => import('../pages/HomePage'));
      break;
    case '/buy':
      warm('buy', () => import('../pages/BuyPage'));
      break;
    case '/sell':
      warm('sell', () => import('../pages/SellPage'));
      break;
    case '/about':
      warm('about', () => import('../pages/AboutPage'));
      break;
    case '/contact':
      warm('contact', () => import('../pages/ContactPage'));
      break;
    case '/admin':
    case '/admin/login':
    case '/admin/dashboard':
      warm('admin', () => import('../crm/AdminApp'));
      break;
    default:
      if (path.startsWith('/cars/')) {
        warm('car-detail', () => import('../pages/CarDetailsPage'));
      }
      break;
  }
}