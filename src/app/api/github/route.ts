import { NextResponse } from "next/server";

export const revalidate = 3600; // Cache for 1 hour

export async function GET() {
  try {
    const headers = {
      "User-Agent": "Anirudh-Portfolio-App",
      Accept: "application/vnd.github.v3+json",
    };

    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/AnirudhJha982", {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        "https://api.github.com/users/AnirudhJha982/repos?per_page=100&sort=updated",
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API returned status ${userRes.status}`);
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    return NextResponse.json({
      success: true,
      user: {
        login: user.login,
        name: user.name,
        avatar_url: user.avatar_url,
        html_url: user.html_url,
        bio: user.bio,
        public_repos: user.public_repos,
        followers: user.followers,
        following: user.following,
      },
      repos: Array.isArray(repos)
        ? repos.map((r: any) => ({
          name: r.name,
          full_name: r.full_name,
          html_url: r.html_url,
          description: r.description,
          language: r.language,
          stargazers_count: r.stargazers_count,
          forks_count: r.forks_count,
          homepage: r.homepage,
          updated_at: r.updated_at,
        }))
        : [],
    });
  } catch (error: any) {
    console.warn("GitHub API error, using static fallback:", error.message);
    // Graceful verified fallback data
    return NextResponse.json({
      success: false,
      isFallback: true,
      user: {
        login: "AnirudhJha982",
        name: "Anirudh Rishi",
        avatar_url: "https://avatars.githubusercontent.com/u/237312500?v=4",
        html_url: "https://github.com/AnirudhJha982",
        bio: "Computer Science Student | Developer | Open Source Learner | Building Real-World Projects",
        public_repos: 10,
        followers: 5,
        following: 4,
      },
      repos: [
        {
          name: "IITBBS-Final",
          html_url: "https://github.com/AnirudhJha982/IITBBS-Final",
          description: "CampusOS AI — Intelligent Academic Scheduling & Dynamic Venue Allocation Platform for IIT Bhubaneswar finals.",
          language: "TypeScript",
          stargazers_count: 3,
          forks_count: 1,
          homepage: "https://routinetable.vercel.app",
        },
        {
          name: "Mandi-Marg",
          html_url: "https://github.com/AnirudhJha982/Mandi-Marg",
          description: "Kisan Portal — Mandi Marg: Digital procurement platform connecting farmers with 23 locales supported.",
          language: "TypeScript",
          stargazers_count: 2,
          forks_count: 0,
          homepage: "https://mandi-marg.vercel.app",
        },
        {
          name: "Techatron",
          html_url: "https://github.com/AnirudhJha982/Techatron",
          description: "AGRILENS — AI-Powered Onion Quality Assessment & Grading System for SIH.",
          language: "TypeScript",
          stargazers_count: 1,
          forks_count: 0,
          homepage: "https://techatron-ruddy.vercel.app/",
        },
        {
          name: "Railway-Information-System",
          html_url: "https://github.com/AnirudhJha982/Railway-Information-System",
          description: "Railway Assistant with live PNR, route inquiries, and PDF ticket generator via Flask.",
          language: "Python",
          stargazers_count: 1,
          forks_count: 0,
          homepage: "https://railway-information-system-g5xl.onrender.com",
        },
        {
          name: "ipl-ai-akinator",
          html_url: "https://github.com/AnirudhJha982/ipl-ai-akinator",
          description: "AI-powered IPL Akinator game using dynamic question trees and Gemini API.",
          language: "TypeScript",
          stargazers_count: 1,
          forks_count: 0,
          homepage: "https://ipl-ai-akinator-5ayt.vercel.app",
        },
        {
          name: "MEMORA-Digital-Memory-for-Places",
          html_url: "https://github.com/AnirudhJha982/MEMORA-Digital-Memory-for-Places",
          description: "MEMORA: Digital memory layer and indoor contextual navigation for physical spaces.",
          language: "TypeScript",
          stargazers_count: 1,
          forks_count: 0,
          homepage: "https://memora-digital-memory-for-places.vercel.app",
        },
      ],
    });
  }
}

