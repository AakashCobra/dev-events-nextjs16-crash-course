export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Summit 2025",
    image: "/images/event1.png",
    slug: "react-summit-2025",
    location: "Amsterdam, Netherlands",
    date: "2025-06-14",
    time: "09:00 AM - 06:00 PM"
  },
  {
    title: "Google I/O Extended",
    image: "/images/event2.png",
    slug: "google-io-extended-2025",
    location: "Mountain View, CA",
    date: "2025-05-15",
    time: "10:00 AM - 05:00 PM"
  },
  {
    title: "AI & Machine Learning Hackathon",
    image: "/images/event3.png",
    slug: "ai-ml-hackathon-2025",
    location: "San Francisco, CA",
    date: "2025-07-20",
    time: "08:00 AM - 08:00 PM"
  },
  {
    title: "Next.js Conf",
    image: "/images/event4.png",
    slug: "nextjs-conf-2025",
    location: "San Francisco, CA",
    date: "2025-10-24",
    time: "09:00 AM - 06:00 PM"
  },
  {
    title: "Web3 Developers Meetup",
    image: "/images/event5.png",
    slug: "web3-developers-meetup",
    location: "Austin, TX",
    date: "2025-08-12",
    time: "06:00 PM - 09:00 PM"
  },
  {
    title: "DevOps World Conference",
    image: "/images/event6.png",
    slug: "devops-world-2025",
    location: "London, UK",
    date: "2025-09-18",
    time: "09:00 AM - 05:30 PM"
  }
];
