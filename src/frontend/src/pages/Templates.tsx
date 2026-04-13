import { usePortfolio } from "@/context/PortfolioContext";
import type { Template, TemplateId } from "@/types/portfolio";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

const TEMPLATES: Template[] = [
  {
    id: "modern",
    name: "Modern",
    description:
      "Clean lines, bold typography, and a dark glassmorphic aesthetic for tech-forward students.",
    preview: "/assets/generated/template-modern.dim_400x280.jpg",
    accent: "cyan",
  },
  {
    id: "minimal",
    name: "Minimal",
    description:
      "Light, spacious layout with subtle accents. Perfect for writers and designers.",
    preview: "/assets/generated/template-minimal.dim_400x280.jpg",
    accent: "purple",
  },
  {
    id: "vibrant",
    name: "Vibrant",
    description:
      "Bold gradients and energetic colors for creative portfolios that stand out.",
    preview: "/assets/generated/template-vibrant.dim_400x280.jpg",
    accent: "pink",
  },
  {
    id: "professional",
    name: "Professional",
    description:
      "Classic structure with structured sections — ideal for business and finance students.",
    preview: "/assets/generated/template-professional.dim_400x280.jpg",
    accent: "blue",
  },
];

export default function Templates() {
  const { data, setTemplate } = usePortfolio();
  const navigate = useNavigate();

  const handleSelect = (id: TemplateId) => {
    setTemplate(id);
    navigate({ to: "/editor" });
  };

  return (
    <div className="px-4 py-16 max-w-6xl mx-auto w-full">
      <div className="text-center mb-12 slide-up">
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
          Choose a Template
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Each template is crafted to make your work shine. You can always
          change it later.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TEMPLATES.map((tmpl, i) => {
          const isSelected = data.selectedTemplate === tmpl.id;
          return (
            <article
              key={tmpl.id}
              className={`glass rounded-2xl overflow-hidden group border-2 transition-smooth ${
                isSelected ? "border-primary shadow-glow" : "border-transparent"
              }`}
              style={{ animationDelay: `${i * 0.08}s` }}
              data-ocid={`template-card-${tmpl.id}`}
            >
              {/* Preview area */}
              <div className="relative h-44 bg-white/5 overflow-hidden">
                <img
                  src={tmpl.preview}
                  alt={`${tmpl.name} template preview`}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/assets/images/placeholder.svg";
                  }}
                />
                {isSelected && (
                  <div className="absolute top-3 right-3 bg-primary rounded-full p-0.5 shadow-glow">
                    <CheckCircle className="w-5 h-5 text-primary-foreground" />
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-display font-bold text-foreground text-lg mb-1">
                  {tmpl.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {tmpl.description}
                </p>
                <button
                  type="button"
                  onClick={() => handleSelect(tmpl.id)}
                  className={`w-full text-sm font-semibold py-2 rounded-lg transition-smooth ${
                    isSelected
                      ? "bg-primary/20 border border-primary/40 text-primary"
                      : "btn-secondary"
                  }`}
                  data-ocid={`template-select-${tmpl.id}`}
                >
                  {isSelected ? "Selected ✓" : "Select Template"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
