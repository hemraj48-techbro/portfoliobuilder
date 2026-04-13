import { c as createLucideIcon, u as usePortfolio, b as useNavigate, j as jsxRuntimeExports } from "./index-buWCpkEi.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode);
const TEMPLATES = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean lines, bold typography, and a dark glassmorphic aesthetic for tech-forward students.",
    preview: "/assets/generated/template-modern.dim_400x280.jpg",
    accent: "cyan"
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Light, spacious layout with subtle accents. Perfect for writers and designers.",
    preview: "/assets/generated/template-minimal.dim_400x280.jpg",
    accent: "purple"
  },
  {
    id: "vibrant",
    name: "Vibrant",
    description: "Bold gradients and energetic colors for creative portfolios that stand out.",
    preview: "/assets/generated/template-vibrant.dim_400x280.jpg",
    accent: "pink"
  },
  {
    id: "professional",
    name: "Professional",
    description: "Classic structure with structured sections — ideal for business and finance students.",
    preview: "/assets/generated/template-professional.dim_400x280.jpg",
    accent: "blue"
  }
];
function Templates() {
  const { data, setTemplate } = usePortfolio();
  const navigate = useNavigate();
  const handleSelect = (id) => {
    setTemplate(id);
    navigate({ to: "/editor" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-16 max-w-6xl mx-auto w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12 slide-up", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl sm:text-5xl font-bold text-foreground mb-4", children: "Choose a Template" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-xl mx-auto", children: "Each template is crafted to make your work shine. You can always change it later." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: TEMPLATES.map((tmpl, i) => {
      const isSelected = data.selectedTemplate === tmpl.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "article",
        {
          className: `glass rounded-2xl overflow-hidden group border-2 transition-smooth ${isSelected ? "border-primary shadow-glow" : "border-transparent"}`,
          style: { animationDelay: `${i * 0.08}s` },
          "data-ocid": `template-card-${tmpl.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-44 bg-white/5 overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: tmpl.preview,
                  alt: `${tmpl.name} template preview`,
                  className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 bg-primary rounded-full p-0.5 shadow-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-primary-foreground" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-1", children: tmpl.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-4", children: tmpl.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleSelect(tmpl.id),
                  className: `w-full text-sm font-semibold py-2 rounded-lg transition-smooth ${isSelected ? "bg-primary/20 border border-primary/40 text-primary" : "btn-secondary"}`,
                  "data-ocid": `template-select-${tmpl.id}`,
                  children: isSelected ? "Selected ✓" : "Select Template"
                }
              )
            ] })
          ]
        },
        tmpl.id
      );
    }) })
  ] });
}
export {
  Templates as default
};
