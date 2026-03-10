import { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots { return {rules:{userAgent:"*",allow:"/"},sitemap:"https://instagramcontentcalendar.com/sitemap.xml"}; }
