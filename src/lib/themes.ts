// src/lib/themes.ts

export type ThemeType = 'light' | 'dark';

export type Theme = {
  name: string;
  id: string;
  type: ThemeType;
  colors: {
    background: string;
    foreground: string;
    primary: string;
    secondary: string;
    accent: string;
    bubble1: string;
    bubble2: string;
    bubble3: string;
  };
};

export const themes: Theme[] = [
  {
    id: "serika_dark",
    name: "Serika Dark",
    type: "dark",
    colors: {
      background: "#323437",
      foreground: "#d1d0c5",
      primary: "#e2b714",
      secondary: "#646669",
      accent: "#e2b714",
      bubble1: "#2c2e31",
      bubble2: "#646669",
      bubble3: "#d1d0c5",
    },
  },
  {
    id: "serika_light",
    name: "Serika Light",
    type: "light",
    colors: {
      background: "#e1e1e3",
      foreground: "#323437",
      primary: "#d1d0c5",
      secondary: "#646669",
      accent: "#e2b714",
      bubble1: "#d1d0c5",
      bubble2: "#a0a0a0",
      bubble3: "#323437",
    },
  },
  {
    id: "carbon",
    name: "Carbon",
    type: "dark",
    colors: {
      background: "#313131",
      foreground: "#f66e0d",
      primary: "#f66e0d",
      secondary: "#616161",
      accent: "#f5e6c8",
      bubble1: "#2b2b2b",
      bubble2: "#616161",
      bubble3: "#b5b5b5",
    },
  },
  {
    id: "bento",
    name: "Bento",
    type: "light",
    colors: {
      background: "#2d394d",
      foreground: "#fffaf8",
      primary: "#ff7a90",
      secondary: "#4a768d",
      accent: "#ff7a90",
      bubble1: "#3b4b60",
      bubble2: "#5e81ac",
      bubble3: "#fffaf8",
    },
  },
  {
    id: "arch",
    name: "Arch",
    type: "dark",
    colors: {
      background: "#0c0d11",
      foreground: "#f6f9fc",
      primary: "#7ebae4",
      secondary: "#45484b",
      accent: "#7ebae4",
      bubble1: "#171a21",
      bubble2: "#45484b",
      bubble3: "#7ebae4",
    },
  },
  {
    id: "retro",
    name: "Retro",
    type: "light",
    colors: {
      background: "#dad3c1",
      foreground: "#1d1b17",
      primary: "#1d1b17",
      secondary: "#9b9280",
      accent: "#1d1b17",
      bubble1: "#cfc6b0",
      bubble2: "#9b9280",
      bubble3: "#665f52",
    },
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    type: "dark",
    colors: {
      background: "#000b1e",
      foreground: "#00f0ff",
      primary: "#fcee0a",
      secondary: "#00f0ff",
      accent: "#ff003c",
      bubble1: "#001a3d",
      bubble2: "#003d7a",
      bubble3: "#007aa3",
    },
  },
  {
    id: "dracula",
    name: "Dracula",
    type: "dark",
    colors: {
      background: "#282a36",
      foreground: "#f8f8f2",
      primary: "#bd93f9",
      secondary: "#6272a4",
      accent: "#ff79c6",
      bubble1: "#44475a",
      bubble2: "#6272a4",
      bubble3: "#bd93f9",
    },
  },
  {
    id: "nord",
    name: "Nord",
    type: "dark",
    colors: {
      background: "#2e3440",
      foreground: "#eceff4",
      primary: "#88c0d0",
      secondary: "#4c566a",
      accent: "#81a1c1",
      bubble1: "#3b4252",
      bubble2: "#4c566a",
      bubble3: "#88c0d0",
    },
  },
  {
    id: "botanical",
    name: "Botanical",
    type: "dark",
    colors: {
      background: "#161b1d",
      foreground: "#eaf2f1",
      primary: "#7b9c98",
      secondary: "#495e68",
      accent: "#7b9c98",
      bubble1: "#1e2427",
      bubble2: "#495e68",
      bubble3: "#7b9c98",
    },
  },
  {
    id: "8008",
    name: "8008",
    type: "dark",
    colors: {
      background: "#333a45",
      foreground: "#e9ecf0",
      primary: "#f44c7f",
      secondary: "#939eae",
      accent: "#f44c7f",
      bubble1: "#3e4754",
      bubble2: "#5b6677",
      bubble3: "#f44c7f",
    },
  },
  {
    id: "devly_light",
    name: "Devly Light",
    type: "light",
    colors: {
      background: "#f9fafb",
      foreground: "#111827",
      primary: "#2563eb",
      secondary: "#64748b",
      accent: "#fbbf24",
      bubble1: "#f3f4f6",
      bubble2: "#e5e7eb",
      bubble3: "#d1d5db",
    },
  },
  {
    id: "devly_dark",
    name: "Devly Dark",
    type: "dark",
    colors: {
      background: "#18181b",
      foreground: "#f4f4f5",
      primary: "#6366f1",
      secondary: "#a1a1aa",
      accent: "#f472b6",
      bubble1: "#27272a",
      bubble2: "#3f3f46",
      bubble3: "#52525b",
    },
  },
  {
    id: "miami",
    name: "Miami",
    type: "dark",
    colors: {
      background: "#f35588",
      foreground: "#05dfd7",
      primary: "#fff",
      secondary: "#a32f5e",
      accent: "#fff",
      bubble1: "#c0426b",
      bubble2: "#8e3053",
      bubble3: "#e0e0e0",
    },
  },
  {
    id: "matrix",
    name: "Matrix",
    type: "dark",
    colors: {
      background: "#000000",
      foreground: "#00ff00",
      primary: "#008f11",
      secondary: "#003b00",
      accent: "#00ff41",
      bubble1: "#0a0a0a",
      bubble2: "#003b00",
      bubble3: "#008f11",
    },
  },
];

