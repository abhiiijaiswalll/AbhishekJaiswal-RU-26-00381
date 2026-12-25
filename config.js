(function (global) {
  "use strict";

  const SITE_CONFIG = {
    "rollNumber": "RU-26-00381",
    "githubUsername": "abhiiijaiswalll",
    "studentName": "Abhishek Jaiswal",
    "profileBio": "My name is Abhishek Jaiswal. I am a first-year B.Tech Computer Science Engineering student. I am a passionate and enthusiastic person who loves learning new things and exploring technology. I am interested in programming, computers, and improving my communication skills. I believe in teamwork, creativity, and continuous learning. My goal is to develop my technical and personal skills and become a successful software engineer.",
    "qualifications": [
      "B.Tech in Computer Science and Engineering (CSE Core), Rungta International Skills University (Session 2026 - 2027, 2026 - 2030)",
      "Class 12, Government Higher Secondary School, Pantora, CGBSE (2026)",
      "Class 10, Government Higher Secondary School, Pantora, CGBSE (2024)"
    ],
    "courseName": "B.Tech in Computer Science and Engineering (CSE Core)",
    "semester": "1st",
    "academicSession": "2026 - 2027",
    "universityName": "Rungta International Skills University",
    "city": "Bhilai, Chhattisgarh",
    "email": "abhishek.jaiswal1@rungta.org",
    "phone": "+91 92855 30211",
    "studentPhotoPath": "../assets/abhishek.jpeg",
    "studentPhotoAlt": "Portrait of Abhishek Jaiswal",
    "eventName": "College Technical and Cultural Events",
    "eventDescription": "Register for coding competitions, hackathons, technical quizzes, cultural events, creative activities, and sports competitions.",
    "eventCategories": [
      "Technical (Coding, Hackathon, Tech Quiz)",
      "Cultural and Creative (Singing, Photography, Designing)",
      "Literary and Sports (Debate, Public Speaking, Cricket)"
    ],
    "skills": [
      "Basic Python Programming",
      "Basic Computer Knowledge",
      "MS PowerPoint and Presentation",
      "Basic HTML and CSS"
    ],
    "githubUrl": "https://github.com/abhiiijaiswalll",
    "linkedinUrl": null
  };

  function getConfigValue(path) {
    return path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), SITE_CONFIG);
  }

  function isBlank(val) {
    return val === undefined || val === null || String(val).trim() === "";
  }

  function applySiteConfig(doc) {
    const root = doc || (typeof document !== "undefined" ? document : null);
    if (!root) return;

    // Remove optional fields completely when null or empty.
    root.querySelectorAll("[data-cfg-field]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-field"));
      if (isBlank(val)) el.remove();
    });

    root.querySelectorAll("[data-cfg]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg"));
      if (!isBlank(val)) el.textContent = String(val);
    });

    root.querySelectorAll("[data-cfg-src]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-src"));
      if (!isBlank(val) && !/^TODO_CHANGE_/i.test(String(val))) {
        el.setAttribute("src", String(val));
      }
    });

    root.querySelectorAll("[data-cfg-alt]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-alt"));
      if (!isBlank(val)) el.setAttribute("alt", String(val));
    });

    root.querySelectorAll("[data-cfg-href]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-href"));
      if (!isBlank(val) && /^https?:\/\//i.test(String(val))) {
        el.setAttribute("href", String(val));
      } else {
        el.removeAttribute("href");
      }
    });
  }

  global.SITE_CONFIG = SITE_CONFIG;
  global.applySiteConfig = applySiteConfig;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => applySiteConfig(document));
    } else {
      applySiteConfig(document);
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SITE_CONFIG, getConfigValue, applySiteConfig };
  }
})(typeof window !== "undefined" ? window : globalThis);
