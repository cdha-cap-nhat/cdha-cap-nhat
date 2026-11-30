import { Post } from "@/types";
import { GROUP1_PHYSICS_POSTS } from "./group1-physics";
import { GROUP2_NEURO_POSTS } from "./group2-neuro";
import { GROUP3_CHEST_CV_POSTS } from "./group3-chest-cv";
import { GROUP4_ABDOMINAL_POSTS } from "./group4-abdominal";
import { GROUP5_SPECIALTIES_POSTS } from "./group5-specialties";
import { GROUP6_AI_PRACTICE_POSTS } from "./group6-ai-practice";

export const ESR_POSTS: Post[] = [
  ...GROUP1_PHYSICS_POSTS,
  ...GROUP2_NEURO_POSTS,
  ...GROUP3_CHEST_CV_POSTS,
  ...GROUP4_ABDOMINAL_POSTS,
  ...GROUP5_SPECIALTIES_POSTS,
  ...GROUP6_AI_PRACTICE_POSTS
];
