import type { ImageMetadata } from "astro";

import placeholder1 from "../assets/timeline/placeholder-1.png";
import placeholder2 from "../assets/timeline/placeholder-2.png";
import placeholder3 from "../assets/timeline/placeholder-3.png";
import placeholder4 from "../assets/timeline/placeholder-4.png";
import placeholder5 from "../assets/timeline/placeholder-5.png";
import placeholder6 from "../assets/timeline/placeholder-6.png";
import placeholder7 from "../assets/timeline/placeholder-7.png";
import placeholder8 from "../assets/timeline/placeholder-8.png";

export type TimelineEntry = {
  id: string;
  date: string;
  isoDate: string;
  image: ImageMetadata;
  alt: string;
  story: string;
};

export const timeline: TimelineEntry[] = [
  {
    id: "1",
    date: "Jan 2010",
    isoDate: "2010-01",
    image: placeholder1,
    alt: "Placeholder image 1",
    story: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
  },
  {
    id: "2",
    date: "Sep 2012",
    isoDate: "2012-09",
    image: placeholder2,
    alt: "Placeholder image 2",
    story: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.",
  },
  {
    id: "3",
    date: "Jun 2014",
    isoDate: "2014-06",
    image: placeholder3,
    alt: "Placeholder image 3",
    story: "Sunt in culpa qui officia deserunt mollit anim id est laborum. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.",
  },
  {
    id: "4",
    date: "Mar 2016",
    isoDate: "2016-03",
    image: placeholder4,
    alt: "Placeholder image 4",
    story: "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet. Consectetur adipisci velit sed quia non numquam eius modi tempora.",
  },
  {
    id: "5",
    date: "Oct 2017",
    isoDate: "2017-10",
    image: placeholder5,
    alt: "Placeholder image 5",
    story: "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse. Quam nihil molestiae consequatur vel illum qui dolorem eum fugiat.",
  },
  {
    id: "6",
    date: "May 2019",
    isoDate: "2019-05",
    image: placeholder6,
    alt: "Placeholder image 6",
    story: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis. Praesentium voluptatum deleniti atque corrupti quos dolores.",
  },
  {
    id: "7",
    date: "Jan 2021",
    isoDate: "2021-01",
    image: placeholder7,
    alt: "Placeholder image 7",
    story: "Nam libero tempore cum soluta nobis est eligendi optio cumque nihil impedit. Quo minus id quod maxime placeat facere possimus omnis voluptas.",
  },
  {
    id: "8",
    date: "Aug 2023",
    isoDate: "2023-08",
    image: placeholder8,
    alt: "Placeholder image 8",
    story: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet. Ut et voluptates repudiandae sint molestiae non recusandae.",
  },
];
