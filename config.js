window.portfolioConfig = {
  profile: {
    name: "Markus Amberla",
    tagline: "Full Stack Developer",
    description: "I studied coding and have now started working in IT on the Åland Islands. I attended grit:lab and from 2024 to 2026. It's a two year practice centered education. We did six months of Go, six months of JavaScript and six months of projects in Rust. I spent the fourth and last quarter specializing in cloud DevOps. I've tinkered with PCs since the mid 90s, dabbling in coding at times and am now turning my passion into a professionally applicable form.",
    picture: "assets/profile.jpg",
    email: "markus.amberla@gmail.com",
    social: {
      linkedin: "https://www.linkedin.com/in/markusamberla/",
      github: "https://github.com/MarkusYPA"
    }
  },
  skills: [
    "Go", "JavaScript", "Rust", "CSS", "HTML5", "Websockets",
    "Vue", "SQL", "GraphQL", "Postman", "Docker", "Unity", "C#", "Django",
  ],
  side_projects_title: {
    title: "Side Projects",
    description: "Things that I've done on the side for different reasons",
  },
  commercial_projects_title: {
    title: "Independent Projects",
    description: "Projects done outside studies that I got paid for",
  },
  school_projects_title: {
    title: "School Projects",
    description: "Student projects in the 01 Edu curriculum, done at grit:lab on the Åland Islands. Most are have been done in groups of 1-6 people in 1-4 weeks.",
  },
  side_projects: [
    {
      title: "Goro Sumo",
      description: "A top-down 2D physics sumo game for mouse and touch featuring practice, CPU, and real-time online 2P multiplayer modes. Built with TypeScript, HTML5 Canvas, and Hono on Cloudflare Workers, D1, and Durable Objects.",
      link: "https://goro-sumo.kampela.workers.dev/",
      image: "assets/sumo-superdash.png"
    },
    {
      title: "Kaleidoscope",
      description: "Full page kaleidoscope view with adjustments and randomizations.",
      link: "https://markusypa.github.io/kaleidoscope/",
      image: "assets/kaleidoscope.png"

    },
    {
      title: "BI Solutions Data Visualizer",
      description: "A data integration pipeline and data warehouse combining tourism, grocery sales, and demographic data from Åland municipalities, with Power BI dashboards and visualizations.",
      link: "https://github.com/MarkusYPA/bi-data-integration",
      image: "assets/bisolutions.png"

    },
    {
      title: "Portfolio Website",
      description: "This very page, an easily editable HTML, CSS, and JavaScript portfolio site designed for deployment on GitHub Pages.",
      link: "https://github.com/MarkusYPA/portfolio",
      image: "assets/portfolio.png"

    }
    /*     {
          title: "Todos app on AWS",
          description: "Containerized Java Spring Boot and Vue, provisioned to AWS with Terraform. Using ECS Fargate for scaling and RDS for Postgres, accessed via an Application Load Balancer (ALB).",
          link: "http://java-todos-alb-393964128.eu-north-1.elb.amazonaws.com/",
          image: "assets/todos.png"
    
        } */
  ],
  commercial_projects: [
    {
      title: "Ålands Idrott Funding Calculator",
      description: "Automates the calculation of member clubs' funding based on attendance statistics and membersips from different data source and provide statistics. Started as a hackathon win.",
      //link: "",
      image: "assets/alandsidrott.png"
    },
    {
      title: "Hyzer Sky",
      description: "Single player disc golf game, developed in Unity and released on Steam. I learned to write C# by necessity while doing it which sparked my drive to learn to become a proper developer.",
      link: "https://store.steampowered.com/app/1293000/Hyzer_Sky/",
      image: "assets/hyzersky.png"
    }
  ],
  school_projects: [
    {
      title: "Code Keeper",
      description: "CI and CD pipelines to deploy a microservices app to AWS through GitLab, using Ansible, Terraform and Docker.",
      link: "https://github.com/MarkusYPA/code-keeper-infrastructure",
      image: "assets/codekeeper.png"
    },
    {
      title: "Orchestrator",
      description: "Microservices app running locally in Kubernetes, using YAML manifests, K3s and Vagrant.",
      link: "https://github.com/MarkusYPA/orchestrator",
      image: "assets/orchestrator.png"
    },
    {
      title: "Multiplayer FPS",
      description: "Rust server and client running a self written raycaster game engine.",
      link: "https://github.com/MarkusYPA/fps",
      image: "assets/blobhunter.png"
    },
    {
      title: "Localhost",
      description: "A single-threaded, non-blocking HTTP/1.1 server in Rust, serves static web pages and executes CGI scripts. Supports a flexible configuration system for hosts, ports, routes, error pages etc.",
      link: "https://github.com/MarkusYPA/localhost",
      image: "assets/localhost.png"
    },
    {
      title: "Filler",
      description: "A Rust program that plays an area conquering game against cpu opponents.",
      link: "https://github.com/MarkusYPA/filler",
      image: "assets/filler.png"
    },
    {
      title: "Ray Tracer",
      description: "A ray tracer written in Rust that renders scenes with spheres, cubes, planes, and cylinders. Supports diffuse, reflective, refractive, emissive and dielectric materials.",
      link: "https://github.com/AllenLeeyn/rt_2",
      image: "assets/raytracer.png"
    },
    {
      title: "Netfix",
      description: "A web application built with Django that connects users (customers) with service providers (companies). Supports user registration, login, profile management, service browsing, and service requests.",
      link: "https://github.com/MarkusYPA/netfix",
      image: "assets/netfix.png"
    },
    {
      title: "Bomberman DOM",
      description: "A Server-authoritative multiplayer game, in the style of Bomberman. Logic handled on the Node server, with clients sending inputs and rendering the received game state. Chat included.",
      link: "https://github.com/MarkusYPA/bomberman-dom",
      image: "assets/bomberbear.png"
    },
    {
      title: "Social Network",
      description: "Social network that contains followers, user profiles, groups, events, notifications and chats. The frontend is developed using Vue.js, and the backend is written in Go with an SQLite database, dockerized.",
      link: "https://github.com/MarkusYPA/social-network",
      image: "assets/socialnetwork.png"
    },
    {
      title: "Real Time Forum",
      description: "A forum web application that allows users to register, log in, create posts, comment on posts, and send private messages in real-time. Uses SQLite, Go and JS",
      link: "https://github.com/MarkusYPA/real-time-forum",
      image: "assets/realtimeforum.png"
    },
    {
      title: "Lem-In",
      description: "Move ants through a maze in a given minimum amount of turns. Early Go project with JS visualizer.",
      link: "https://github.com/MarkusYPA/lem-in",
      image: "assets/lemin.png"
    },
    {
      title: "Clonernews",
      description: "Weekend challenge, UI for the HackerNews API.",
      link: "https://github.com/MarkusYPA/clonernews",
      image: "assets/clonernews.png"
    },
    {
      title: "Forum",
      description: "Final project of the Go phase. Web forum built with Go, HTML, CSS, JavaScript, and SQLite. Posts and replies in trees with likes/dislikes. User authentication with password encryption, Docker.",
      link: "https://github.com/MarkusYPA/forum",
      image: "assets/forum.png"
    }
    /* {
      title: "",
      description: ".",
      link: "https://github.com/MarkusYPA/...",
      image: "assets/X.png"
    } */
  ]
};
