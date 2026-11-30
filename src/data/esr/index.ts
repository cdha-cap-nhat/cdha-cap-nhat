import { Post } from "@/types";
import { ESR_GROUP1_POSTS } from "./group1-physics";
import { ESR_GROUP2_POSTS } from "./group2-neuro";
import { ESR_GROUP3_POSTS } from "./group3-chest-cv";
import { ESR_GROUP4_POSTS } from "./group4-abdominal";
import { ESR_GROUP5_POSTS } from "./group5-specialties";
import { ESR_GROUP6_POSTS } from "./group6-ai-practice";

export const ESR_POSTS: Post[] = [
  ...ESR_GROUP1_POSTS,
  ...ESR_GROUP2_POSTS,
  ...ESR_GROUP3_POSTS,
  ...ESR_GROUP4_POSTS,
  ...ESR_GROUP5_POSTS,
  ...ESR_GROUP6_POSTS,
];
