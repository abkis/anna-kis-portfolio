import React from "react";
import { Redis } from "@upstash/redis";
import { Project } from "../../types/types";
import "../../global.css";
import {Projects} from "../components/projects";

const redis = Redis.fromEnv();

export const revalidate = 60;
export default async function ProjectsPage() {
    const keys = ["projects"];

    let projects: Project[] = [];
        
    if (keys.length > 0) {
      const res = await redis.mget<string[]>(...keys);
      console.log("res: ", res);

      const proj_res = res
        .filter((project) => project !== null) // Remove nulls
        .map((project) => 
            typeof project === "string" ? JSON.parse(project) : project
          );

      projects = proj_res[0];
    } else {
      console.warn("No keys to fetch with mget.");
    }   

  const featured = projects.find((project: Project) => project.priority === 1)!;
  console.log(featured);
  const top2 = projects.find((project: Project) => project.priority === 2)!;
  const top3 = projects.find((project: Project) => project.priority === 3)!;

  const others = projects.filter((p: Project) => p.priority >= 4);

  return (
  <main className="relative w-full min-h-screen pb-16 pt-32 px-4 md:px-8">
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <div className="text-center">
        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl main-text"
          style={{ color: "var(--text-color)" }}
        >
          Projects
        </h2>

        <p className="sub-text mt-4">
          Below are some of the projects I've worked on throughout the years.
          For more information, please see my{" "}
          <a
            href="https://github.com/abkis"
            style={{ color: "white" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>.
        </p>
      </div>

      <div className="w-full h-px bg-zinc-800" />

      <Projects
        featured={featured}
        top2={top2}
        top3={top3}
        others={others}
        page="projects"
      />
    </div>
  </main>
);

}