import type { Metadata } from "next";

const url = "https://0xvincentee.vercel.app";
const email = "somtochukwuogodinma@gmail.com";

export const site = {
  name: "Vincent",
  role: "Full-Stack Developer & AI Product Builder",
  description:
    "Vincent builds AI creative tools, full-stack applications, and developer infrastructure.",
  url,
  email,
  emailHref: "mailto:" + email,
  github: "https://github.com/Somtiee",
  x: "https://x.com/0xVincentee",
  socialImage: "/opengraph-image",
} as const;

export function pageMetadata({
  title,
  description,
  pathname,
  image = site.socialImage,
}: {
  title: string;
  description: string;
  pathname: string;
  image?: string;
}): Metadata {
  const shareTitle = title === site.name ? site.name + " · " + site.role : title + " | " + site.name;

  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title: shareTitle,
      description,
      url: pathname,
      siteName: "Vincent",
      locale: "en_US",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      creator: "@0xVincentee",
      images: [image],
    },
  };
}
