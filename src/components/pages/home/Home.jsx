import AdSlot from "@/components/common/AdSlot";
import Container from "@/components/common/Container";
import LoadMoreNews from "@/components/common/LoadMoreNews";
import SectionTitle from "@/components/common/SectionTitle";
import BreakingSlider from "@/components/pages/home/BreakingSlider";
import CategorySection from "@/components/pages/home/CategorySection";
import FeaturedNews from "@/components/pages/home/FeaturedNews";
import JustIn from "@/components/pages/home/JustIn";
import LeadNews from "@/components/pages/home/LeadNews";
import NewsTicker from "@/components/pages/home/NewsTicker";
import PopularNews from "@/components/pages/home/PopularNews";
import SectionBlock from "@/components/pages/home/SectionBlock";
import TopStories from "@/components/pages/home/TopStories";
import TrendingNews from "@/components/pages/home/TrendingNews";
import VideoNews from "@/components/pages/home/VideoNews";
import {
  getTickerHeadlines,
  getTopStories,
  getTrending,
  getLatest,
  getFeatured,
  getBreakingNews,
  getPopular,
  getCategorySections,
  getVideos,
  getMoreNews,
} from "@/lib/homeData";

export default async function Home() {
  const [headlines, topStories, trending, latest, featured, breaking, popular, categorySections, videos, moreNews] =
    await Promise.all([
      getTickerHeadlines(),
      getTopStories(7),
      getTrending(),
      getLatest(6),
      getFeatured(7, 7),
      getBreakingNews(),
      getPopular(),
      getCategorySections(),
      getVideos(),
      getMoreNews(),
    ]);

  const [leadStory, ...otherStories] = topStories;   // 1st  → middle big post
  const besideLead = otherStories.slice(0, 2);       // 2nd, 3rd → two small under it
  const sideStories = otherStories.slice(2);         // 4th–7th → left Top Stories
  const [firstSection, ...otherSections] = categorySections;

  return (
    <>
      <h1 className="sr-only">DESHBELA - Latest news from Bangladesh and the world</h1>

      <NewsTicker headlines={headlines} />

      <Container className="mt-6 grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-0">
        <div className="min-w-0 md:col-span-2 lg:order-2 lg:col-span-6 lg:border-x lg:border-line lg:px-6">
          <LeadNews article={leadStory} related={besideLead} />
        </div>
        <div className="min-w-0 lg:order-1 lg:col-span-3 lg:pr-6">
          <TopStories articles={sideStories} />
        </div>
        <div className="min-w-0 space-y-8 lg:order-3 lg:col-span-3 lg:pl-6">
          <div className="flex justify-center empty:hidden">
            <AdSlot page="home" position="side" />
          </div>
          <TrendingNews articles={trending} />
          <JustIn articles={latest} />
        </div>
      </Container>

      <Container className="mt-10 empty:hidden">
        <AdSlot page="home" position="middle" />
      </Container>

      <Container className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="min-w-0 lg:col-span-8 lg:pr-6">
          <FeaturedNews articles={featured} />
        </div>
        <div className="space-y-8 lg:col-span-4 lg:border-l lg:border-line lg:pl-6">
          <div>
            <SectionTitle title="Breaking" size="small" />
            <BreakingSlider items={breaking} />
          </div>
          <PopularNews articles={popular} />
        </div>
      </Container>

      {firstSection && (
        <Container className="mt-12">
          <CategorySection category={firstSection.category} articles={firstSection.articles} />
        </Container>
      )}

      {otherSections.length > 0 && (
        <Container className="mt-12 grid gap-12 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3 lg:gap-x-0">
          {otherSections.map(({ category, articles }) => (
            <div
              key={category.id}
              className="min-w-0 border-line lg:border-l lg:px-6 lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0"
            >
              <SectionBlock category={category} articles={articles} />
            </div>
          ))}
        </Container>
      )}

      <Container className="mt-12">
        <VideoNews videos={videos} />
      </Container>

      <Container className="mt-12">
        <SectionTitle title="More News" />
        <LoadMoreNews articles={moreNews} showCategory columns={4} pageSize={8} />
      </Container>
    </>
  );
}
