const SOURCE_LAYOUTS = {
  "classic": {
    "folder": "01-minimalist",
    "name": "Minimalist",
    "description": "A restrained single-column CV with fine section rules.",
    "keywords": "minimal simple single-column"
  },
  "sidebar": {
    "folder": "02-modern-sidebar",
    "name": "Portrait Sidebar",
    "description": "A framed portrait, soft side panels, and a deep-colored career column.",
    "keywords": "modern professional photo two-column portrait navy contour"
  },
  "minimal": {
    "folder": "04-ats-friendly",
    "name": "Plain Professional",
    "description": "A plain text-led CV with clear headings and a continuous reading order.",
    "keywords": "simple formal single-column"
  },
  "executive": {
    "folder": "13-executive",
    "name": "Executive",
    "description": "A serif masthead with a formal executive section hierarchy.",
    "keywords": "business formal manager single-column"
  },
  "modern": {
    "folder": "09-corporate-professional",
    "name": "Corporate Professional",
    "description": "A corporate header above a broad career column and a qualifications rail.",
    "keywords": "corporate professional two-column right-sidebar"
  },
  "compact": {
    "folder": "17-two-column-compact",
    "name": "Two Column Compact",
    "description": "A dense two-column layout with a compact header.",
    "keywords": "compact concise two-column"
  },
  "centered": {
    "folder": "12-student-entry-level",
    "name": "Student",
    "description": "An approachable layout with education placed before experience.",
    "keywords": "student entry-level single-column"
  },
  "split": {
    "folder": "05-developer-tech",
    "name": "Developer",
    "description": "Monospace details and a technical heading system for developers.",
    "keywords": "developer engineer technical single-column"
  },
  "editorial": {
    "folder": "08-elegant-serif",
    "name": "Elegant Serif",
    "description": "Serif typography and a subtle accent for a typeset document.",
    "keywords": "elegant classic serif single-column"
  },
  "timeline": {
    "folder": "07-timeline",
    "name": "Timeline",
    "description": "A chronological layout with a visual career progression.",
    "keywords": "career timeline single-column"
  },
  "signature": {
    "folder": "10-startup-founder",
    "name": "Startup Founder",
    "description": "A confident name and an open, entrepreneurial document layout.",
    "keywords": "startup founder bold single-column"
  },
  "academic": {
    "folder": "11-academic-cv",
    "name": "Academic CV",
    "description": "Education-first sections with scholarly serif typography.",
    "keywords": "academic researcher education single-column"
  },
  "studio": {
    "folder": "18-designer-visual",
    "name": "Designer Visual",
    "description": "A photo-led introduction with a visual designer layout.",
    "keywords": "designer creative photo single-column"
  },
  "professional": {
    "folder": "16-print-optimized",
    "name": "Print Optimized",
    "description": "A measured, print-oriented CV with traditional typography.",
    "keywords": "print professional formal single-column"
  },
  "monochrome": {
    "folder": "06-dark-mode",
    "name": "Dark Mode",
    "description": "A dark screen presentation that prints with a white background.",
    "keywords": "dark monochrome single-column"
  },
  "ribbon": {
    "folder": "15-gradient-colorful",
    "name": "Colorful",
    "description": "A colored identity banner with a calm, open reading column.",
    "keywords": "colorful banner bold single-column"
  },
  "journal": {
    "folder": "03-creative-portfolio",
    "name": "Creative Portfolio",
    "description": "A strong creative masthead with an asymmetric information grid.",
    "keywords": "creative designer portfolio two-column"
  },
  "horizon": {
    "folder": "19-freelancer-consultant",
    "name": "Freelancer",
    "description": "An open consultant profile with a text-led career history.",
    "keywords": "freelance consultant single-column"
  },
  "outline": {
    "folder": "14-infographic",
    "name": "Visual Skills",
    "description": "A visual skills section with clear, readable experience entries.",
    "keywords": "visual skills single-column"
  },
  "folio": {
    "folder": "20-rtl-multilingual",
    "name": "Multilingual",
    "description": "A direction-aware layout that supports left-to-right and right-to-left content.",
    "keywords": "multilingual arabic rtl single-column"
  }
};
const palettes = [
  ['cobalt','Cobalt','#2443a8','#eef1fa','Georgia, serif'],
  ['forest','Forest','#235244','#edf3ef','Arial, sans-serif'],
  ['wine','Wine','#713842','#f7eff0','Georgia, serif'],
  ['slate','Slate','#39434f','#eef0f3','Arial, sans-serif'],
  ['sand','Sand','#72592d','#f5f1e7','Georgia, serif']
];
export const CV_TEMPLATES = Object.entries(SOURCE_LAYOUTS).flatMap(([layout,source]) =>
  palettes.map(([palette,color,accent,tint,font],index) => ({
    id: index === 0 ? layout : layout+'-'+palette,
    layout, family: source.name, name: source.name+' '+color, color, accent, tint, font,
    sourceFolder: source.folder,
    sourceUrl: 'https://github.com/awesome-resume-templates/html-resume-templates/tree/main/templates/'+source.folder,
    description: source.description, keywords: source.keywords+' '+color.toLowerCase()+(palette==='forest'?' green':palette==='sand'?' warm gold':palette==='wine'?' burgundy red':palette==='slate'?' gray grey':' blue')
  }))
);
export function findTemplate(id) {
  return CV_TEMPLATES.find(template=>template.id===id);
}
