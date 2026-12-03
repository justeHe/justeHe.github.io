import type { Profile } from "../lib/types";
import { site } from "./site";

export const profile: Profile = {
  name: site.name,
  affiliation: site.affiliation,
  location: site.location,
  bio: {
    en: "I am currently pursuing a Master's degree in Computer Science at Sichuan University, under the supervision of Professor Keren Fu. I received my Bachelor's degree in Computer Science from Sichuan University in 2026. \n My research interests primarily lie in Computer Vision and Multimodal Learning, with a particular focus on Visual Understanding, Cross-Modal Alignment. I am interested in exploring robust and generalizable learning approaches for visual intelligence and multimodal understanding.",
    zh: "我目前在傅可人教授指导下在四川大学攻读计算机科学硕士研究生。于2026年获得四川大学计算机科学与技术专业学士学位。我的研究兴趣目前主要集中在计算机视觉与多模态学习领域，具体包括视觉理解、跨模态对齐等方向。我致力于探索具有鲁棒性与良好泛化能力的学习方法，以提升模型在复杂视觉场景及多模态任务中的理解与推理能力。",
  },
  links: [
    {
      labelKey: "common.email",
      href: `mailto:${site.email}`,
      external: false,
    },
    {
      labelKey: "common.github",
      href: site.github,
      external: true,
    },
    {
      labelKey: "common.scholar",
      href: site.scholar,
      external: true,
    },
    {
      labelKey: "common.orcid",
      href: site.orcid,
      external: true,
    },
  ],
};
