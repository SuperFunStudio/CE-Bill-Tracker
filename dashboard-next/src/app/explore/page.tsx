import type { Metadata } from 'next';
import HomePage from '../HomePage';

// /explore — the bill explorer on its own (doors layout). Once a reader has a scope, "/" forwards to
// their dashboard, so Explore needs an address of its own. Same component as the home page, which
// leaves out the landing when it renders here. Canonical stays "/" so search engines see one page.
export const metadata: Metadata = {
  title: 'Explore | Atlas Circular',
  alternates: { canonical: '/' },
};

export default function ExplorePage() {
  return <HomePage />;
}
