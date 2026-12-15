import { ResourceCards } from '../components/home/ResourceCards';
import { LatestArticles } from '../components/home/LatestArticles';
import { FeaturedTools } from '../components/home/FeaturedTools';
import { PlatformStrip } from '../components/home/PlatformStrip';
import { NewsletterSection } from '../components/home/NewsletterSection';

export function ResourcesPage() {
  return <>
    <div className="portfolio"><h1 className="frame page-heading">Electronics resources</h1></div>
    <ResourceCards />
    <LatestArticles />
    <FeaturedTools />
    <PlatformStrip />
    <NewsletterSection />
  </>;
}
