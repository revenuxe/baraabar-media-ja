import type { MetadataRoute } from "next";
import { serviceDetails } from "@/data/serviceDetails";
import { getBlogPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/seo";
import { directoryPath, locationPages } from "@/data/locations";

export const revalidate = 3600;

const staticRoutes = ["/", "/about", "/contact", "/services", "/blog", "/privacy-policy", "/terms-and-conditions", directoryPath];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    ...staticRoutes,
    ...Object.keys(serviceDetails).map(slug => "/services/" + slug),
    ...locationPages.map(({slug})=>directoryPath + "/" + slug)
  ];
  const posts = await getBlogPosts();
  return [
    ...paths.map(path=>({url:siteUrl+path})),
    ...posts.map(post=>{
      const date = new Date(post.updatedAt || post.publishedAt);
      return {url:siteUrl+"/blog/"+post.slug,
        ...(Number.isFinite(date.getTime()) && date.getTime()<=Date.now()?{lastModified:date}:{})};
    })
  ];
}
