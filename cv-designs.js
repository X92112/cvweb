// Each option has an explicit layout, header, section, portrait, and type specification.
const FAMILIES = {
  "classic": [
    {
      "label": "Letter",
      "composition": "single",
      "header": "left",
      "sections": "rule",
      "photo": "circle",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Ledger",
      "composition": "rail-left",
      "header": "masthead",
      "sections": "label",
      "photo": "square",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Heritage",
      "composition": "top-band",
      "header": "banner",
      "sections": "serif",
      "photo": "rounded",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Diplomat",
      "composition": "rail-right",
      "header": "inset-left",
      "sections": "caps",
      "photo": "circle",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Bookend",
      "composition": "columns",
      "header": "strip",
      "sections": "band",
      "photo": "small",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    }
  ],
  "sidebar": [
    {
      "label": "Portrait",
      "composition": "split-left",
      "header": "left",
      "sections": "rule",
      "photo": "circle",
      "type": "sans",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Light Rail",
      "composition": "rail-left",
      "header": "inset-left",
      "sections": "bar",
      "photo": "rounded",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Reverse",
      "composition": "split-right",
      "header": "centered",
      "sections": "caps",
      "photo": "circle",
      "type": "serif",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Right Rail",
      "composition": "rail-right",
      "header": "inset-masthead",
      "sections": "band",
      "photo": "square",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Balanced",
      "composition": "columns",
      "header": "left",
      "sections": "framed",
      "photo": "small",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    }
  ],
  "minimal": [
    {
      "label": "Essential",
      "composition": "single",
      "header": "left",
      "sections": "quiet",
      "photo": "small",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Margin",
      "composition": "rail-right",
      "header": "inset-left",
      "sections": "rule",
      "photo": "circle",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Air",
      "composition": "top-band",
      "header": "centered",
      "sections": "quiet",
      "photo": "circle",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Index",
      "composition": "rail-left",
      "header": "strip",
      "sections": "label",
      "photo": "square",
      "type": "mono",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Whitespace",
      "composition": "columns",
      "header": "masthead",
      "sections": "quiet",
      "photo": "rounded",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    }
  ],
  "executive": [
    {
      "label": "Boardroom",
      "composition": "rail-left",
      "header": "inset-masthead",
      "sections": "serif",
      "photo": "circle",
      "type": "serif",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Regent",
      "composition": "single",
      "header": "masthead",
      "sections": "double",
      "photo": "small",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Director",
      "composition": "rail-right",
      "header": "strip",
      "sections": "bar",
      "photo": "square",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "President",
      "composition": "top-band",
      "header": "centered",
      "sections": "double",
      "photo": "circle",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Counsel",
      "composition": "columns",
      "header": "banner",
      "sections": "serif",
      "photo": "rounded",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    }
  ],
  "modern": [
    {
      "label": "Metro",
      "composition": "rail-right",
      "header": "inset-left",
      "sections": "bar",
      "photo": "rounded",
      "type": "sans",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Canvas",
      "composition": "top-band",
      "header": "banner",
      "sections": "rule",
      "photo": "square",
      "type": "display",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Grid",
      "composition": "columns",
      "header": "strip",
      "sections": "framed",
      "photo": "small",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Linear",
      "composition": "single",
      "header": "masthead",
      "sections": "bar",
      "photo": "circle",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Offset",
      "composition": "rail-left",
      "header": "inset-strip",
      "sections": "band",
      "photo": "square",
      "type": "display",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    }
  ],
  "compact": [
    {
      "label": "Dense",
      "composition": "columns",
      "header": "left",
      "sections": "rule",
      "photo": "small",
      "type": "sans",
      "rail": "line",
      "density": "compact",
      "theme": "light"
    },
    {
      "label": "Quick Read",
      "composition": "rail-left",
      "header": "inset-left",
      "sections": "caps",
      "photo": "small",
      "type": "sans",
      "rail": "light",
      "density": "compact",
      "theme": "light"
    },
    {
      "label": "One Page",
      "composition": "single",
      "header": "strip",
      "sections": "quiet",
      "photo": "small",
      "type": "mono",
      "rail": "line",
      "density": "compact",
      "theme": "light"
    },
    {
      "label": "Brief",
      "composition": "top-band",
      "header": "left",
      "sections": "band",
      "photo": "rounded",
      "type": "sans",
      "rail": "light",
      "density": "compact",
      "theme": "light"
    },
    {
      "label": "Narrow Rail",
      "composition": "rail-right",
      "header": "masthead",
      "sections": "label",
      "photo": "circle",
      "type": "sans",
      "rail": "line",
      "density": "compact",
      "theme": "light"
    }
  ],
  "centered": [
    {
      "label": "Symmetry",
      "composition": "single",
      "header": "centered",
      "sections": "rule",
      "photo": "circle",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Halo",
      "composition": "top-band",
      "header": "centered",
      "sections": "band",
      "photo": "rounded",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Anchor",
      "composition": "rail-left",
      "header": "centered",
      "sections": "serif",
      "photo": "circle",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Axis",
      "composition": "rail-right",
      "header": "centered",
      "sections": "bar",
      "photo": "square",
      "type": "sans",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Pair",
      "composition": "columns",
      "header": "centered",
      "sections": "double",
      "photo": "small",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    }
  ],
  "split": [
    {
      "label": "Terminal",
      "composition": "split-left",
      "header": "left",
      "sections": "bar",
      "photo": "square",
      "type": "mono",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Workbench",
      "composition": "columns",
      "header": "masthead",
      "sections": "label",
      "photo": "rounded",
      "type": "mono",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Reverse Code",
      "composition": "split-right",
      "header": "left",
      "sections": "rule",
      "photo": "square",
      "type": "mono",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "System",
      "composition": "top-band",
      "header": "strip",
      "sections": "caps",
      "photo": "small",
      "type": "mono",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Plain Text",
      "composition": "single",
      "header": "left",
      "sections": "double",
      "photo": "small",
      "type": "mono",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    }
  ],
  "editorial": [
    {
      "label": "Feature",
      "composition": "single",
      "header": "masthead",
      "sections": "serif",
      "photo": "square",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Two Stories",
      "composition": "columns",
      "header": "masthead",
      "sections": "double",
      "photo": "rounded",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Side Notes",
      "composition": "rail-right",
      "header": "inset-masthead",
      "sections": "serif",
      "photo": "small",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Masthead",
      "composition": "top-band",
      "header": "left",
      "sections": "double",
      "photo": "circle",
      "type": "display",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Columnist",
      "composition": "rail-left",
      "header": "banner",
      "sections": "label",
      "photo": "square",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    }
  ],
  "timeline": [
    {
      "label": "Journey",
      "composition": "rail-left",
      "header": "inset-left",
      "sections": "timeline",
      "photo": "circle",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Chronicle",
      "composition": "single",
      "header": "strip",
      "sections": "timeline",
      "photo": "small",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Milestones",
      "composition": "columns",
      "header": "left",
      "sections": "timeline",
      "photo": "rounded",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Progress",
      "composition": "rail-right",
      "header": "inset-banner",
      "sections": "timeline",
      "photo": "square",
      "type": "sans",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "History",
      "composition": "top-band",
      "header": "masthead",
      "sections": "timeline",
      "photo": "circle",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    }
  ],
  "signature": [
    {
      "label": "Personal",
      "composition": "single",
      "header": "left",
      "sections": "serif",
      "photo": "rounded",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Studio Rail",
      "composition": "split-left",
      "header": "masthead",
      "sections": "double",
      "photo": "circle",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Imprint",
      "composition": "top-band",
      "header": "strip",
      "sections": "serif",
      "photo": "square",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Atelier",
      "composition": "split-right",
      "header": "masthead",
      "sections": "band",
      "photo": "rounded",
      "type": "display",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Autograph",
      "composition": "columns",
      "header": "centered",
      "sections": "serif",
      "photo": "circle",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    }
  ],
  "academic": [
    {
      "label": "Faculty",
      "composition": "single",
      "header": "masthead",
      "sections": "rule",
      "photo": "small",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Research",
      "composition": "rail-left",
      "header": "inset-left",
      "sections": "label",
      "photo": "circle",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Scholar",
      "composition": "columns",
      "header": "left",
      "sections": "double",
      "photo": "square",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Campus",
      "composition": "top-band",
      "header": "centered",
      "sections": "caps",
      "photo": "rounded",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Department",
      "composition": "rail-right",
      "header": "inset-strip",
      "sections": "serif",
      "photo": "circle",
      "type": "serif",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    }
  ],
  "studio": [
    {
      "label": "Poster",
      "composition": "top-band",
      "header": "banner",
      "sections": "bar",
      "photo": "square",
      "type": "display",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Portfolio",
      "composition": "split-left",
      "header": "left",
      "sections": "band",
      "photo": "rounded",
      "type": "display",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Artboard",
      "composition": "columns",
      "header": "strip",
      "sections": "bar",
      "photo": "circle",
      "type": "display",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Gallery",
      "composition": "split-right",
      "header": "masthead",
      "sections": "framed",
      "photo": "square",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Display",
      "composition": "single",
      "header": "banner",
      "sections": "framed",
      "photo": "rounded",
      "type": "display",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    }
  ],
  "professional": [
    {
      "label": "Reliable",
      "composition": "rail-left",
      "header": "inset-left",
      "sections": "rule",
      "photo": "square",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Consultant",
      "composition": "rail-right",
      "header": "inset-masthead",
      "sections": "label",
      "photo": "circle",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Standard",
      "composition": "single",
      "header": "masthead",
      "sections": "caps",
      "photo": "rounded",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Business",
      "composition": "columns",
      "header": "banner",
      "sections": "rule",
      "photo": "circle",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Corporate",
      "composition": "top-band",
      "header": "strip",
      "sections": "framed",
      "photo": "square",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    }
  ],
  "monochrome": [
    {
      "label": "Night",
      "composition": "top-band",
      "header": "left",
      "sections": "bar",
      "photo": "square",
      "type": "sans",
      "rail": "dark",
      "density": "regular",
      "theme": "dark"
    },
    {
      "label": "Typeset",
      "composition": "single",
      "header": "masthead",
      "sections": "double",
      "photo": "circle",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Charcoal",
      "composition": "split-left",
      "header": "strip",
      "sections": "rule",
      "photo": "rounded",
      "type": "sans",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Press",
      "composition": "columns",
      "header": "left",
      "sections": "caps",
      "photo": "square",
      "type": "display",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Noir",
      "composition": "rail-right",
      "header": "inset-left",
      "sections": "framed",
      "photo": "circle",
      "type": "sans",
      "rail": "dark",
      "density": "regular",
      "theme": "dark"
    }
  ],
  "ribbon": [
    {
      "label": "Flag",
      "composition": "top-band",
      "header": "banner",
      "sections": "band",
      "photo": "circle",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Accent Rail",
      "composition": "rail-left",
      "header": "inset-banner",
      "sections": "rule",
      "photo": "square",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Edge",
      "composition": "rail-right",
      "header": "strip",
      "sections": "band",
      "photo": "rounded",
      "type": "display",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Color Line",
      "composition": "single",
      "header": "strip",
      "sections": "bar",
      "photo": "square",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Ribbon Grid",
      "composition": "columns",
      "header": "banner",
      "sections": "caps",
      "photo": "small",
      "type": "display",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    }
  ],
  "journal": [
    {
      "label": "Columns",
      "composition": "columns",
      "header": "masthead",
      "sections": "serif",
      "photo": "circle",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Manuscript",
      "composition": "single",
      "header": "centered",
      "sections": "double",
      "photo": "square",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Edition",
      "composition": "top-band",
      "header": "masthead",
      "sections": "serif",
      "photo": "small",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Footnotes",
      "composition": "rail-left",
      "header": "inset-masthead",
      "sections": "double",
      "photo": "rounded",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Review",
      "composition": "rail-right",
      "header": "banner",
      "sections": "serif",
      "photo": "circle",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    }
  ],
  "horizon": [
    {
      "label": "Open",
      "composition": "single",
      "header": "left",
      "sections": "rule",
      "photo": "rounded",
      "type": "sans",
      "rail": "light",
      "density": "airy",
      "theme": "light"
    },
    {
      "label": "Panorama",
      "composition": "top-band",
      "header": "left",
      "sections": "quiet",
      "photo": "small",
      "type": "serif",
      "rail": "line",
      "density": "airy",
      "theme": "light"
    },
    {
      "label": "Breeze",
      "composition": "rail-right",
      "header": "centered",
      "sections": "quiet",
      "photo": "circle",
      "type": "sans",
      "rail": "light",
      "density": "airy",
      "theme": "light"
    },
    {
      "label": "Room",
      "composition": "columns",
      "header": "strip",
      "sections": "quiet",
      "photo": "square",
      "type": "sans",
      "rail": "line",
      "density": "airy",
      "theme": "light"
    },
    {
      "label": "Vista",
      "composition": "rail-left",
      "header": "inset-strip",
      "sections": "serif",
      "photo": "rounded",
      "type": "serif",
      "rail": "light",
      "density": "airy",
      "theme": "light"
    }
  ],
  "outline": [
    {
      "label": "Blueprint",
      "composition": "columns",
      "header": "strip",
      "sections": "framed",
      "photo": "square",
      "type": "mono",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Frame",
      "composition": "rail-left",
      "header": "inset-left",
      "sections": "framed",
      "photo": "circle",
      "type": "serif",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Outline",
      "composition": "single",
      "header": "masthead",
      "sections": "framed",
      "photo": "rounded",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Contour",
      "composition": "rail-right",
      "header": "inset-strip",
      "sections": "double",
      "photo": "square",
      "type": "serif",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Panels",
      "composition": "top-band",
      "header": "banner",
      "sections": "framed",
      "photo": "small",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    }
  ],
  "folio": [
    {
      "label": "Global",
      "composition": "split-right",
      "header": "left",
      "sections": "quiet",
      "photo": "circle",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Passport",
      "composition": "single",
      "header": "left",
      "sections": "caps",
      "photo": "square",
      "type": "sans",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "International",
      "composition": "rail-left",
      "header": "inset-masthead",
      "sections": "bar",
      "photo": "rounded",
      "type": "serif",
      "rail": "dark",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Multilingual",
      "composition": "columns",
      "header": "centered",
      "sections": "rule",
      "photo": "square",
      "type": "sans",
      "rail": "line",
      "density": "regular",
      "theme": "light"
    },
    {
      "label": "Exchange",
      "composition": "top-band",
      "header": "masthead",
      "sections": "label",
      "photo": "rounded",
      "type": "mono",
      "rail": "light",
      "density": "regular",
      "theme": "light"
    }
  ]
};

const compositionLabels = {
  single:'Single-column reading layout',
  'rail-left':'Supporting details on the left',
  'rail-right':'Supporting details on the right',
  'split-left':'Portrait and identity in a left profile panel',
  'split-right':'Portrait and identity in a right profile panel',
  columns:'Balanced two-column document',
  'top-band':'Horizontal details band with an open reading area'
};
export function designFor(layout,index){
  const design=FAMILIES[layout][index];
  const identity=design.composition.startsWith('split')?'rail':design.header.startsWith('inset-')?'main':'page';
  return {
    ...design,
    identity,header:design.header.replace('inset-',''),
    description:compositionLabels[design.composition]+'.',
    keywords:[design.composition,design.header,design.sections,design.photo,design.type,design.rail,design.density,design.theme].join(' ')
  };
}
