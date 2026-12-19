import { useEffect } from "react";
import { About } from "./About";
import { HomePage } from "./Home";
import { PortfolioPage, FilmPage } from "./Portfolio";
import { usePath } from "./router";
import { ContactPage, SiteHeader } from "./SiteHeader";
import { WorkPage } from "./Work";
import "./pages.css";
import "./cv.css";

const pages = {
  "/": { title: "沈现周 · 餐饮品牌影像编导与美食摄影师", render: HomePage },
  "/about": { title: "关于沈现周", render: About },
  "/portfolio": { title: "摄影作品", render: PortfolioPage },
  "/films": { title: "影片", render: FilmPage },
  "/contact": { title: "联系沈现周", render: ContactPage },
};

export default function App() {
  const path = usePath();
  const work = path.match(/^\/work\/(photo|film)\/([^/]+)$/);
  const page = pages[path as keyof typeof pages];
  const Page = page?.render ?? HomePage;
  useEffect(() => {
    const title = page?.title ?? document.querySelector("h1")?.textContent;
    document.title = title ? `${title} · 灵活的左撇子` : "灵活的左撇子";
    const anchor = window.location.hash;
    if (anchor === "#experience" || anchor === "#studio" || anchor === "#screenings")
      document.getElementById(anchor.slice(1))?.scrollIntoView();
  }, [path, page]);

  return (
    <>
      <SiteHeader path={path} />
      {work ? <WorkPage key={path} kind={work[1] as "photo" | "film"} id={work[2]} /> : <Page />}
    </>
  );
}
