'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';

export default function HeaderWrapper() {
  const pathname = usePathname();
  const isHomepage = pathname === '/';
  const headerClass = isHomepage ? 'transparent scroll-light' : 'transparent header-light scroll-light';

  return <Header className={headerClass} useHeaderInner={false} />;
}
