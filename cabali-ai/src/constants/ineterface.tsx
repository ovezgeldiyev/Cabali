import type { ReactNode } from "react";

export interface IWorkItem {
  id: string;
  text: string;
}
export interface IMilestoneItem {
  id: string;
  name: string;
  posts: number;
  price: number;
  pass: boolean;
  title: string;
  text: string;
}
export interface IPostItem {
  id: string;
  avatar: string;
  name: string;
  verified: boolean;
  username: string;
  date: string;
  text: string | ReactNode;
  comments: string | number;
  reposts: string | number;
  likes: string | number;
  views: string | number;
  symbol?: string;
}

export interface OverlayItem {
  id: string;
  avatar: string;
  name: string;
  verified: boolean;
  username: string;
  date: string;
  text: ReactNode;
  list: {
    id: string;
    icon: ReactNode;
    number: string;
    name: string;
  }[];
  token: string;
  tokenIcon: string;
  symbol: string;
  safety: string;
  chart?: {
    comment: string;
    image: string;
  };
  details: {
    called: string;
    now: string;
    shilled: string;
  };
  project: {
    address: string;
    chain: string;
    icon: string;
    profile: string;
  };
  community: {
    tracked: string;
    shilled: string;
    price: string;
    meter: number;
    follower: string;
  };
  tweets?: Array<{
    id: string;
    avatar: string;
    name: string;
    verified: boolean;
    username: string;
    date: string;
    text: ReactNode;
    comments: string;
    reposts: string;
    likes: string;
    views: string;
  }>;
  shilled?: Array<{
    id: string;
    avatar: string;
    name: string;
    verified: boolean;
    username: string;
    date: string;
    text: ReactNode;
    comments: string;
    reposts: string;
    likes: string;
    views: string;
  }>;
}
