/**
 * PERSONAL PORTFOLIO SETTINGS
 * 
 * This file controls the content and settings of your portfolio.
 * Change the values here to update your website dynamically.
 */

const settings = {
    profile: {
        name: "Fauzan Adyatma P",
        title: "Freelance Developers",
        age: 19, 
        avatar: "assets/images/logo.jpg",
        bio: "Seorang pengembang web muda dengan hasrat untuk menciptakan pengalaman digital yang unik dan fungsional. Saya ahli dalam membangun website responsif dan aplikasi web modern.",
        email: "zannlovez@gmail.com",
        location: "Indonesia",
    },
    hero: {
        welcomeText: "Hello System,",
        subtitlePrefix: "I am a",
        roles: ["Freelancer", "Web Developer", "3D Modeler", "Music Remix Engineer"], 
        description: "Explore my digital universe. I build things for the web and beyond.",
        ctaText: "Explore Portfolio",
        ctaLink: "#projects"
    },
    skills: {
        languages: [
            { name: "HTML", icon: "ri-html5-fill", color: "#E34F26" },
            { name: "CSS", icon: "ri-css3-fill", color: "#1572B6" },
            { name: "Javascript", icon: "ri-javascript-fill", color: "#F7DF1E" },
            { name: "Typescript", icon: "ri-code-s-slash-fill", color: "#3178C6" },
            { name: "Kotlin", icon: "ri-android-line", color: "#7F52FF" },
            { name: "Dart", icon: "ri-flutter-fill", color: "#0175C2" }
        ],
        frameworks: [
            { name: "React", icon: "ri-reactjs-line", color: "#61DAFB" },
            { name: "NextJS", icon: "ri-nextjs-line", color: "#ffffff" },
            { name: "Express", icon: "ri-server-line", color: "#ffffff" },
            { name: "Astro", icon: "ri-rocket-line", color: "#FF5D01" },
            { name: "Vue", icon: "ri-vuejs-line", color: "#4FC08D" },
            { name: "Svelte", icon: "ri-svelte-line", color: "#FF3E00" },
            { name: "Flutter", icon: "ri-flutter-fill", color: "#02569B" }
        ],
        others: [
            { name: "3D Modeling", icon: "ri-box-3-fill", color: "#FF9900" },
            { name: "Editing", icon: "ri-movie-fill", color: "#E62429" },
            { name: "Remix", icon: "ri-disc-fill", color: "#1DB954" }
        ]
    },
    projects: [
        {
            title: "BlizzardTs",
            description: "A framework similar to Express.js, built for speed and efficiency.",
            image: "assets/images/projek-1.png",
            tags: ["Typescript", "Framework", "Backend"],
            link: "https://blizzardts.vercel.app"
        },
        {
            title: "Ourin Next Starter",
            description: "Premium NextJS Boilerplate with 145+ Utilities, 20+ Hooks, and high-end UI.",
            image: "assets/images/projek-2.png",
            tags: ["NextJS", "React", "Boilerplate"],
            link: "https://ourin-nextjs-starter.vercel.app"
        },
        {
            title: "Levix API",
            description: "Premium REST API service with robust testing and support.",
            image: "assets/images/projek-3.png",
            tags: ["API", "NodeJS", "Service"],
            link: "https://levixapi.cyro.my.id"
        }
    ],
    social: [
        { name: "GitHub", icon: "ri-github-fill", link: "https://github.com/LuckyArch", color: "#ffffff" },
        { name: "Instagram", icon: "ri-instagram-fill", link: "https://instagram.com/zannezy_", color: "#E1306C" },
        { name: "LinkedIn", icon: "ri-linkedin-fill", link: "https://linkedin.com/in/fauzan-adyatma-p-1b6b6b6", color: "#0077B5" },
        { name: "Youtube", icon: "ri-youtube-fill", link: "https://youtube.com/LuckyArchz", color: "#FF0000" }
    ]
};
