import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Layers, Palette } from "lucide-react";

const FEATURES = [
  {
    icon: Layers,
    title: "Choose a Template",
    description:
      "Pick from modern, minimal, vibrant, or professional styles tailored for students.",
  },
  {
    icon: Palette,
    title: "Fill In Your Details",
    description:
      "Add your name, skills, projects, and certifications in our intuitive editor.",
  },
  {
    icon: Eye,
    title: "Preview & Publish",
    description:
      "See your portfolio live instantly and share the preview with anyone.",
  },
];

export default function Home() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-24 min-h-[70vh]">
        <div className="max-w-3xl mx-auto text-center slide-up">
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm text-primary font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Student Portfolio Builder — Prototype
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Build Your
            <br />
            <span className="text-primary">Portfolio</span> in Minutes
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Create a stunning student portfolio with no design skills required.
            Choose a template, enter your details, and showcase your work to the
            world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/templates"
              className="btn-primary inline-flex items-center justify-center gap-2 text-base px-8 py-3"
              data-ocid="hero-cta-templates"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/templates"
              className="btn-secondary inline-flex items-center justify-center gap-2 text-base px-8 py-3"
              data-ocid="hero-cta-view-templates"
            >
              View Templates
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center text-foreground mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="glass rounded-2xl p-6 hover-lift"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center mb-4 shadow-glow">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
