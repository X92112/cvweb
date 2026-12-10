import {designFor} from './cv-designs.js?v=fc2a054011204fe6';

const SOURCE_LAYOUTS = {
  "classic": {
    "folder": "01-minimalist",
    "name": "Classic",
    "description": "A crisp sans-serif identity, circular photo, and an organized dark sidebar.",
    "keywords": "classic clean professional two-column dark-sidebar white-body"
  },
  "sidebar": {
    "folder": "02-modern-sidebar",
    "name": "Portrait Sidebar",
    "description": "A circular portrait above education, contact details, skills, and languages.",
    "keywords": "portrait navy professional photo two-column dark-sidebar white-body"
  },
  "minimal": {
    "folder": "04-ats-friendly",
    "name": "Minimal",
    "description": "Quiet headings and fine rules around a clear, white reading column.",
    "keywords": "minimal simple clean two-column dark-sidebar white-body"
  },
  "executive": {
    "folder": "13-executive",
    "name": "Executive",
    "description": "A formal serif identity with strong section hierarchy and restrained detail.",
    "keywords": "executive business manager serif two-column dark-sidebar white-body"
  },
  "modern": {
    "folder": "09-corporate-professional",
    "name": "Modern",
    "description": "Contemporary typography with a dark profile rail and clear career entries.",
    "keywords": "modern corporate professional two-column dark-sidebar white-body"
  },
  "compact": {
    "folder": "17-two-column-compact",
    "name": "Compact",
    "description": "Closer spacing and efficient section gaps for a concise professional CV.",
    "keywords": "compact concise dense two-column dark-sidebar white-body"
  },
  "centered": {
    "folder": "12-student-entry-level",
    "name": "Centered",
    "description": "A centered masthead with balanced type and a continuous dark information rail.",
    "keywords": "centered balanced two-column dark-sidebar white-body"
  },
  "split": {
    "folder": "05-developer-tech",
    "name": "Developer",
    "description": "A wider profile rail gives education and supporting details extra room.",
    "keywords": "wide asymmetric rail two-column dark-sidebar white-body"
  },
  "editorial": {
    "folder": "08-elegant-serif",
    "name": "Editorial",
    "description": "Serif identity and section headings with a calm, text-led main column.",
    "keywords": "editorial elegant serif two-column dark-sidebar white-body"
  },
  "timeline": {
    "folder": "07-timeline",
    "name": "Timeline",
    "description": "Readable career entries follow a subtle timeline with aligned dates.",
    "keywords": "career timeline two-column dark-sidebar white-body"
  },
  "signature": {
    "folder": "10-startup-founder",
    "name": "Signature",
    "description": "A distinctive serif name and precise section alignment.",
    "keywords": "signature personal serif two-column dark-sidebar white-body"
  },
  "academic": {
    "folder": "11-academic-cv",
    "name": "Academic",
    "description": "Education in the profile rail, paired with a scholarly reading column.",
    "keywords": "academic research education two-column dark-sidebar white-body"
  },
  "studio": {
    "folder": "18-designer-visual",
    "name": "Studio",
    "description": "A defined circular portrait frame and a simple designer-focused structure.",
    "keywords": "studio designer creative photo two-column dark-sidebar white-body"
  },
  "professional": {
    "folder": "16-print-optimized",
    "name": "Professional",
    "description": "Clear section rules, readable dates, and consistent alignment throughout.",
    "keywords": "professional recruiter formal two-column dark-sidebar white-body"
  },
  "monochrome": {
    "folder": "06-dark-mode",
    "name": "Ink",
    "description": "A charcoal profile rail with crisp typography and a white career column.",
    "keywords": "ink charcoal monochrome two-column dark-sidebar white-body"
  },
  "ribbon": {
    "folder": "15-gradient-colorful",
    "name": "Accent",
    "description": "An accent keyline anchors the name while the career column stays open.",
    "keywords": "accent name keyline two-column dark-sidebar white-body"
  },
  "journal": {
    "folder": "03-creative-portfolio",
    "name": "Journal",
    "description": "Serif section labels and fine double rules give the page a typeset rhythm.",
    "keywords": "journal writer serif two-column dark-sidebar white-body"
  },
  "horizon": {
    "folder": "19-freelancer-consultant",
    "name": "Open",
    "description": "A little extra space around the masthead keeps the introduction unhurried.",
    "keywords": "open airy spacious two-column dark-sidebar white-body"
  },
  "outline": {
    "folder": "14-infographic",
    "name": "Framed",
    "description": "Thin perimeter and section rules organize the page with a precise frame.",
    "keywords": "framed outline structured two-column dark-sidebar white-body"
  },
  "folio": {
    "folder": "20-rtl-multilingual",
    "name": "International",
    "description": "A direction-aware professional layout for multilingual names and content.",
    "keywords": "international multilingual arabic rtl two-column dark-sidebar white-body"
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
  palettes.map(([palette,color,accent,tint,font],index) => {
    const design=designFor(layout,index);
    return {
    id: index === 0 ? layout : layout+'-'+palette,
    layout, family: source.name, name: source.name+' — '+design.label, color, accent, tint, font, design,
    sourceFolder: source.folder,
    sourceUrl: 'https://github.com/awesome-resume-templates/html-resume-templates/tree/main/templates/'+source.folder,
    description: design.description, keywords: layout+' '+design.keywords+' photo portrait '+(design.composition==='single'?'single-column':'two-column')+' '+color.toLowerCase()+(palette==='forest'?' green':palette==='sand'?' warm gold':palette==='wine'?' burgundy red':palette==='slate'?' gray grey':' blue')
    };
  })
);
export function findTemplate(id) {
  return CV_TEMPLATES.find(template=>template.id===id);
}
