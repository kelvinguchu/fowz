import { Hero } from '@/components/home/hero'
import { BrowseByRoom } from '@/components/home/browse-by-room'
import { FeaturedCollections } from '@/components/home/featured-collections'
import { FeaturedProducts } from '@/components/home/featured-products'
import { WhyFowz } from '@/components/home/why-fowz'

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrowseByRoom />
      <FeaturedCollections />
      <FeaturedProducts />
      <WhyFowz />
    </>
  )
}
