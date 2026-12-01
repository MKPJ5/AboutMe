import type { CardType } from "@/types/cardTypes/card.types";
import { Database } from "lucide-react";
import React from "@thesvg/react/react";
import ReactRouter from "@thesvg/react/react-router";
import Tanstack from "@thesvg/react/tanstack";
import TestingLibrary from "@thesvg/react/testing-library";
import Typescript from "@thesvg/react/typescript";
import Zod from "@thesvg/react/zod";
import Jest from "@thesvg/react/jest";

const CardsInfo: CardType[] = [
  {
    title: "TypeScript",
    icon: Typescript,
    description: "Type Safety Language",
    delay: 0.1,
  },
  {
    title: "React",
    icon: React,
    description: "JavaScript Library",
    delay: 0.2,
  },
  {
    title: "Jest",
    icon: Jest,
    description: "JavaScript Testing Framework",
    delay: 0.3,
  },
  {
    title: "Zustand",
    icon: Database,
    description: "State Management Library",
    delay: 0.4,
  },
  {
    title: "React-Router",
    icon: ReactRouter,
    description: "URL Management Framework",
    delay: 0.5,
  },
  {
    title: "Zod",
    icon: Zod,
    description: "Validation Library",
    delay: 0.6,
  },
  {
    title: "RTL",
    icon: TestingLibrary,
    description: "UI Testing Library",
    delay: 0.7,
  },
  {
    title: "Tanstack-Query",
    icon: Tanstack,
    description: "Data Management Library",
    delay: 0.8,
  },
];

export default CardsInfo;
