import { EmailSignupSection } from "@/components/home/EmailSignupSection";
import { HomeBundleRail } from "@/components/home/HomeBundleRail";
import { HomeChapterNav } from "@/components/home/HomeChapterNav";
import { HomeImageRail } from "@/components/home/HomeImageRail";
import { HomeOpening } from "@/components/home/HomeOpening";
import { SitePageChrome } from "@/components/layout/SitePageChrome";

export default function HomePage() {
  return (
    <SitePageChrome>
      <div className="ds-site-box pb-16 pt-8 min-[850px]:pb-20 min-[850px]:pt-10">
        <HomeOpening />
        <div className="min-[850px]:grid min-[850px]:grid-cols-[66fr_34fr] min-[850px]:items-start min-[850px]:gap-x-12">
          <div className="min-w-0">
            <HomeChapterNav embedded />
          </div>
          <HomeImageRail className="mt-10 min-[850px]:mt-0" />
        </div>
        <HomeBundleRail />
      </div>
      <EmailSignupSection />
    </SitePageChrome>
  );
}
