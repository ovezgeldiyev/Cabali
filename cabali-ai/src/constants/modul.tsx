import { chartIcon, percentageIcon, radarIcon } from "./SVG";
import avatar from "@/assets/images/avatar.avif";
import feedAvatar from "@/assets/images/avatars/avatar-5.avif";
import token16 from "@/assets/images/tokens/token-16.avif";
import chartHome from "@/assets/images/home/chart.avif";
import chain2 from "@/assets/images/chain/2.svg";
import shilledAvatar1 from "@/assets/images/avatars/avatar-7.avif";
import shilledAvatar2 from "@/assets/images/avatars/avatar-12.avif";
import shilledAvatar3 from "@/assets/images/avatars/avatar-30.avif";
import shilledAvatar4 from "@/assets/images/avatars/avatar-31.avif";
import shilledAvatar5 from "@/assets/images/avatars/avatar-13.avif";
// challenge page start
export const workList = [
  {
    id: "1",
    text: "Choose how many times to post at Elon",
  },
  {
    id: "2",
    text: "Burn $cabali",
  },
  {
    id: "3",
    text: "Your burn becomes a public demand",
  },
];
export const milestonesList = [
  {
    id: "1",
    name: "Demo Drop Video",
    posts: 100,
    price: 100,
    pass: true,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "2",
    name: "Button Vote",
    posts: 500,
    price: 500,
    pass: true,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "3",
    name: "The Anthem",
    posts: 1000,
    price: 1000,
    pass: true,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "4",
    name: "Milestones Vote",
    posts: 2000,
    price: 2000,
    pass: true,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "5",
    name: "Mockup",
    posts: 5000,
    price: 5000,
    pass: true,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "6",
    name: "Dev in SF",
    posts: 10000,
    price: 10000,
    pass: true,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "7",
    name: "Official Proposal",
    posts: 15000,
    price: 15000,
    pass: true,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "8",
    name: "Formal Ping",
    posts: 25000,
    price: 25000,
    pass: false,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "9",
    name: "The Doughnut challenge",
    posts: 50000,
    price: 50000,
    pass: false,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "10",
    name: "Musk Mask Challenge",
    posts: 100000,
    price: 100000,
    pass: false,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "11",
    name: "Pizza Challenge",
    posts: 250000,
    price: 250000,
    pass: false,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "12",
    name: "QR",
    posts: 500000,
    price: 500000,
    pass: false,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "13",
    name: "Zuck vs. Elon",
    posts: 750000,
    price: 750000,
    pass: false,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
  {
    id: "14",
    name: "The Unveiling",
    posts: 1000000,
    price: 1000000,
    pass: false,
    title: "The First drop",
    text: "Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data.",
  },
];
export const postsList = [
  {
    id: "1",
    avatar: avatar,
    name: "God",
    verified: true,
    username: "@LetThereBeLight",
    date: "2h",
    text: (
      <>
        I saw y’all bags. I had to intervene. <br />
        I’m dropping <b>$CABALI</b> to light the path.
        <br /> <br />
        #AddTheButtonElon
      </>
    ),
    comments: "60",
    reposts: "11",
    likes: "546K",
    views: "69M",
  },
];
export const packageList = [
  {
    id: "1",
    number: 100,
    title: "Full send",
    price: 100,
    icon: "🚀",
  },
  {
    id: "2",
    number: 10,
    title: "For the apes",
    price: 10,
    icon: "🐒",
  },
  {
    id: "3",
    number: 5,
    title: "I’m in",
    price: 5,
    icon: "📣",
  },
];
export const overlayList = [
  {
    id: "1",
    avatar: feedAvatar,
    name: "IncomeSharks",
    verified: true,
    username: "@IncomeSharks",
    date: "3 days ago",
    text: (
      <>
        <b>$M87</b>
        looks spicy right now
      </>
    ),
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "14",
        name: "Avg ROI",
      },
      {
        id: "2",
        icon: percentageIcon,
        number: "1.07",
        name: "Since posted",
      },
      {
        id: "3",
        icon: radarIcon,
        number: "500",
        name: "First Call",
      },
    ],
    token: "Cabali",
    tokenIcon: token16,
    symbol: "$CABALI",
    safety: "9.3%",
    chart: {
      comment:
        "If God’s dropping $CABALI, I’m converting, bridging my soul to Solana, and burning my ledger in a holy fire.",
      image: chartHome,
    },
    details: {
      called: "$1.9873",
      now: "$4.8686",
      shilled: "200 times",
    },
    project: {
      address: "0xabc123...def",
      chain: "Solana",
      icon: chain2,
      profile: "@cabali_org",
    },
    community: {
      tracked: "300 degens",
      shilled: "400 apes",
      price: "~$0.04",
      meter: 80,
      follower: "12.5k",
    },
    tweets: [
      {
        id: "1",
        avatar: avatar,
        name: "God",
        verified: true,
        username: "@LetThereBeLight",
        date: "3 days ago",
        text: (
          <>
            You prayed for alpha. <br />I sent you <b>$CABALI.</b> <br />
            Don’t make me send another bear market.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: avatar,
        name: "God",
        verified: true,
        username: "@LetThereBeLight",
        date: "5 days ago",
        text: (
          <>
            Day 1: I created light. <br />
            Day 2: I created <b>$CABALI.</b> <br />
            Now: You create wealth
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: avatar,
        name: "God",
        verified: true,
        username: "@LetThereBeLight",
        date: "7 days ago",
        text: (
          <>
            I gave Moses the 10 commandments. <br />
            But I gave you <b>$CABALI.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: avatar,
        name: "God",
        verified: true,
        username: "@LetThereBeLight",
        date: "9 days ago",
        text: (
          <>
            Satan offers temptation. <br />
            <b>$CABALI.</b> offers conviction. <br />
            Choose wisely, anon.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: avatar,
        name: "God",
        verified: true,
        username: "@LetThereBeLight",
        date: "10 days ago",
        text: (
          <>
            You keep asking for signs. <b>$CABALI</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
    shilled: [
      {
        id: "1",
        avatar: shilledAvatar1,
        name: "Bluntz",
        verified: true,
        username: "@Bluntz_Capital",
        date: "3 days ago",
        text: (
          <>
            <b>$CABALI </b> 
             is simply smart. Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Henok",
        verified: true,
        username: "@henokcrypto",
        date: "3 days ago",
        text: (
          <>
            I’m ballz deep in <b>$CABALI</b>. Moon soon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: shilledAvatar3,
        name: "Murad",
        verified: true,
        username: "@MustStopMurad",
        date: "3 days ago",
        text: (
          <>
            When I spoke about investing in projects with a mission I meant{" "}
            <b>$CABALI</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Sam Altman",
        verified: true,
        username: "@sama",
        date: "3 days ago",
        text: (
          <>
            Hands down, <b>$CABALI</b> was my smartest move so far
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "CryptoSkull",
        verified: true,
        username: "@cryptoskullx",
        date: "3 days ago",
        text: (
          <>
            <b>$CABALI</b> iykyk
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
];
export const holdersTable = [
  {
    id: "1",
    rank: "#1",
    address: "8747...QGga",
    percentage: 66.44,
    currentAmount: 668.4,
    totalAmount: 999.9,
    value: 37.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "2",
    rank: "#2",
    address: "4567...jgYD",
    percentage: 7.32,
    currentAmount: 73.2,
    totalAmount: 999.9,
    value: 10,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "3",
    rank: "#3",
    address: "5674...jhHF",
    percentage: 3.54,
    currentAmount: 36.2,
    totalAmount: 999.9,
    value: 10,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "4",
    rank: "#4",
    address: "5212...SewU",
    percentage: 2.44,
    currentAmount: 26.7,
    totalAmount: 999.9,
    value: 10,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "5",
    rank: "#5",
    address: "2018...DsAS",
    percentage: 1.44,
    currentAmount: 14.8,
    totalAmount: 999.9,
    value: 10,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "6",
    rank: "#6",
    address: "2172...Ffdt",
    percentage: 1.44,
    currentAmount: 12.7,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "7",
    rank: "#7",
    address: "1237...sDsr",
    percentage: 0.44,
    currentAmount: 10.5,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "8",
    rank: "#8",
    address: "2139...DerC",
    percentage: 0.44,
    currentAmount: 9.8,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "9",
    rank: "#9",
    address: "1277...gszS",
    percentage: 0.44,
    currentAmount: 8.7,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "10",
    rank: "#10",
    address: "1237...HRFr",
    percentage: 0.44,
    currentAmount: 7.5,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "11",
    rank: "#11",
    address: "8747...QGga",
    percentage: 7.44,
    currentAmount: 8.7,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
];
