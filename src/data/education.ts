import type { EducationEntry } from "../lib/types";

export const education: EducationEntry[] = [
  {
    institution: {
      en: "Sichuan University – Pittsburgh Institute",
      zh: "四川大学匹兹堡学院",
    },
    degree: { en: "B.S. in Computer Science", zh: "计算机科学学士" },
    major: { en: "Computer Science", zh: "计算机科学" },
    start: "2022-09",
    end: "2026-06",
    location: { en: "Chengdu, China", zh: "中国 · 成都" },
    gpa: "3.80 / 4.0"
  },
  {
    institution: {
      en: "National Key Laboratory of Fundamental Science on Synthetic Vision",
      zh: "四川大学视觉合成图形图像技术国家级重点实验室",
    },
    degree: {
      en: "Master",
      zh: "硕士",
    },
    major: { en: "Computer Science", zh: "计算机科学" },
    start: "2026-09",
    end: "2029-6",
    location: { en: "Chengdu, China", zh: "中国 · 成都" }
  },
];
