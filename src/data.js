"use strict";
export const personal = {
  name: "Arjun Selvam",
  title: "Java FullStack Developer",
  introduction: "I\u2019m a Computer Science and Engineering undergraduate passionate about software development, problem-solving and modern technologies. I enjoy building reliable software, exploring full-stack development and continuously improving my technical expertise.",
  location: "Cuddalore, Tamil Nadu, India",
  email: "arjunpanneerselvam210@gmail.com",
  linkedin: "https://www.linkedin.com/in/arjunpanneerselvam/",
  github: "https://github.com/arjunpanneerselvam210",
  portrait: import.meta.env.VITE_PORTRAIT_URL || "/images/arjun-selvam.webp",
  lightPortrait: import.meta.env.VITE_LIGHT_PORTRAIT_URL || import.meta.env.VITE_PORTRAIT_URL || "/images/arjun-selvam-light.webp",
  resume: import.meta.env.VITE_RESUME_URL || "https://drive.google.com/file/d/1IJiKgk2G2h4Ja2x-k-8kikx4d4mkjAjU/view",
  resumePreview: import.meta.env.VITE_RESUME_URL || "https://drive.google.com/file/d/1IJiKgk2G2h4Ja2x-k-8kikx4d4mkjAjU/preview",
  resumeDownload: import.meta.env.VITE_RESUME_URL || "https://drive.google.com/uc?export=download&id=1IJiKgk2G2h4Ja2x-k-8kikx4d4mkjAjU"
};
export const nav = ["Home", "About", "Skills", "Education", "Coding Profiles", "Contact"];
export const slug = (label) => label.toLowerCase().replaceAll(" ", "-");
export const skills = {
  "Programming Languages": ["Java", "C", "C++", "JavaScript", "SQL"],
  "Frontend Development": ["React.js", "HTML", "CSS", "Bootstrap"],
  "Backend Development": ["Spring Boot", "Spring Security", "Spring Data JPA", "REST APIs"],
  "Computer Science Fundamentals": ["Data Structures and Algorithms", "Object-Oriented Programming", "Database Management Systems", "Computer Networks", "Operating Systems", "Problem Solving"],
  "Developer Tools": ["Git", "GitHub", "Visual Studio Code", "Docker", "Postman", "IntelliJ IDEA", "Eclipse"],
  "Operating Systems": ["Linux", "Windows"]
};
export const logos = {
  Java: "java-original",
  C: "c-original",
  "C++": "cplusplus-original",
  JavaScript: "javascript-plain",
  "React.js": "react-original",
  HTML: "html5-original",
  CSS: "css3-original",
  Bootstrap: "bootstrap-original",
  Docker: "docker-original",
  "Spring Boot": "spring-original",
  "Spring Security": "spring-original",
  "Spring Data JPA": "spring-original",
  Git: "git-plain",
  GitHub: "github-original",
  "Visual Studio Code": "vscode-original",
  Postman: "postman-plain",
  "IntelliJ IDEA": "intellij-original",
  Eclipse: "eclipse-original",
  Linux: "linux-original",
  Windows: "windows11-original"
};
export const education = [
  { institution: "Karpagam College of Engineering", degree: "B.E. Computer Science and Engineering", detail: "Coimbatore, Tamil Nadu, India", duration: "September 2024 \u2013 September 2028", status: "Currently Pursuing", results: ["8.45 CGPA"] },
  { institution: "S D Eaden Matriculation Higher Secondary School", degree: "School Education", detail: "Vadalur, Cuddalore, Tamil Nadu", status: "Completed",
    exams: [
      { name: "HSC", mark: "91 %", date: "MAR 2024" },
      { name: "SSLC", mark: "80 %", date: "MAY 2022" }
    ] }
];
export const profiles = [
  { name: "LeetCode", command: "leetcode", url: "https://leetcode.com/u/arjunpanneerselvam/", detail: "Algorithms and data structures", color: "#ffa95d" },
  { name: "GeeksforGeeks", command: "gfg", url: "https://www.geeksforgeeks.org/profile/arjunpanneerselvam", detail: "Coding practice and fundamentals", color: "#75deb0" },
  { name: "GitHub", command: "github", url: personal.github, detail: "Public repositories and contributions", color: "#b9caff" },
  { name: "CodeChef", command: "codechef", url: "https://www.codechef.com/users/arjun_selvam", detail: "Competitive programming and contests", color: "#efbd9e" }
];
