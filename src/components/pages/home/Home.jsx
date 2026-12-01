import AdSlot from "@/components/common/AdSlot";
import Container from "@/components/common/Container";
import LoadMoreNews from "@/components/common/LoadMoreNews";
import SectionTitle from "@/components/common/SectionTitle";
import BreakingSlider from "@/components/pages/home/BreakingSlider";
import CategorySection from "@/components/pages/home/CategorySection";
import FeaturedNews from "@/components/pages/home/FeaturedNews";
import LeadNews from "@/components/pages/home/LeadNews";
import NewsTicker from "@/components/pages/home/NewsTicker";
import PopularLatest from "@/components/pages/home/PopularLatest";
import TrendingNews from "@/components/pages/home/TrendingNews";
import VideoNews from "@/components/pages/home/VideoNews";
import {
  getBreakingNews,
  getCategorySections,
  getFeatured,
  getLatest,
  getMoreNews,
  getPopular,
  getTickerHeadlines,
  getTopStories,
  getTrending,
  getVideos,
} from "@/lib/homeData";

export default async function Home() {
  const [headlines, breaking, trending, topStories, featured, categorySections, videos, popular, latest, moreNews] =
    await Promise.all([
      getTickerHeadlines(),
      getBreakingNews(),
      getTrending(),
      getTopStories(),
      getFeatured(),
      getCategorySections(),
      getVideos(),
      getPopular(),
      getLatest(),
      getMoreNews(),
    ]);

  return (
    <>
      <h1 className="sr-only">DESHBELA - Latest news from Bangladesh and the world</h1>

      <NewsTicker headlines={headlines} />

      <Container className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="min-w-0 lg:col-span-9 lg:pr-6">
          <LeadNews articles={topStories} />
        </div>
        <div className="lg:col-span-3 lg:border-l lg:border-line lg:pl-6">
          <TrendingNews articles={trending} />
        </div>
      </Container>

      <Container className="mt-10">
        <AdSlot />
      </Container>

      <Container className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="min-w-0 lg:col-span-8">
          <FeaturedNews articles={featured} />
        </div>
        <div className="space-y-8 lg:col-span-4">
          <BreakingSlider items={breaking} />
          <div className="flex justify-center">
            <AdSlot size="rectangle" />
          </div>
        </div>
      </Container>

      {categorySections.map(({ category, articles }, index) => (
        <Container key={category.id} className="mt-12">
          <CategorySection category={category} articles={articles} layout={index % 2 === 0 ? "photo" : "grid"} />
        </Container>
      ))}

      <Container className="mt-12">
        <VideoNews videos={videos} />
      </Container>

      <Container className="mt-12">
        <PopularLatest popular={popular} latest={latest} />
      </Container>

      <Container className="mt-12">
        <SectionTitle title="More News" />
        <LoadMoreNews articles={moreNews} showCategory />
      </Container>
    </>
  );
}
