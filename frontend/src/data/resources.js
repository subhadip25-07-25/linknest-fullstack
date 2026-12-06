import { Code, GraduationCap, Palette } from "lucide-react";
const resources = [
  {
    id: 1,
    name: "GitHub",
    description: "Host and collaborate on code, manage projects and explore open-source repositories.",
    url: "https://github.com",
    category: "Technology",
    subcategory: "Developer Tools",
    isNew: true,
    icon:Code,
  },
  {
    id: 2,
    name: "freeCodeCamp",
    description: "Learn programming through free interactive coding lessons and projects.",
    url: "https://www.freecodecamp.org",
    category: "Study & Learning",
    subcategory: "Programming",
    isNew: true,
      icon: GraduationCap,
  },
  {
    id: 3,
    name: "Figma",
    description: "Design, prototype and collaborate on user interfaces.",
    url: "https://www.figma.com",
    category: "Creativity & Design",
    subcategory: "UI/UX",
    isNew: false,
     icon: Palette,
  },
];

export default resources;