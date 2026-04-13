import { usePortfolio } from "@/context/PortfolioContext";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Linkedin, Mail, Phone, Share2 } from "lucide-react";
import { useRef } from "react";

function EmptyPortfolio() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-24 text-center">
      <div className="glass rounded-2xl p-12 max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center mx-auto mb-6">
          <Share2 className="w-7 h-7 text-primary" />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-3">
          Nothing to preview yet
        </h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          Fill in your details in the editor first, then come back here to see
          your live portfolio preview.
        </p>
        <Link
          to="/editor"
          className="btn-primary inline-flex items-center gap-2"
          data-ocid="empty-preview-editor-link"
        >
          Open Editor
        </Link>
      </div>
    </div>
  );
}

function SkillBadge({ skill }: { skill: string }) {
  return (
    <span className="px-3 py-1 rounded-full glass text-sm text-primary font-medium border border-primary/20">
      {skill}
    </span>
  );
}

export default function Preview() {
  const { data } = usePortfolio();
  const previewRef = useRef<HTMLDivElement>(null);
  const isEmpty =
    !data.profile.name &&
    data.skills.length === 0 &&
    data.projects.length === 0;

  if (isEmpty) return <EmptyPortfolio />;

  const handlePublish = () => {
    alert(
      "Portfolio published! (In a future version, this will generate a unique shareable link.)",
    );
  };

  return (
    <div className="px-4 py-12 max-w-4xl mx-auto w-full">
      {/* Actions bar */}
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <Link
          to="/editor"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth"
          data-ocid="preview-back-link"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Editor
        </Link>
        <button
          type="button"
          onClick={handlePublish}
          className="btn-primary flex items-center gap-2 text-sm shadow-glow"
          data-ocid="publish-btn"
        >
          <Share2 className="w-4 h-4" /> Publish Portfolio
        </button>
      </div>

      {/* Portfolio card */}
      <div
        ref={previewRef}
        className="glass rounded-3xl overflow-hidden border border-white/10 shadow-elevated fade-in"
      >
        {/* Header / hero */}
        <div
          className="relative px-8 py-12 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,200,255,0.1) 0%, rgba(120,60,255,0.12) 100%)",
          }}
        >
          <div className="w-24 h-24 rounded-full mx-auto mb-5 ring-4 ring-primary/30 overflow-hidden bg-white/10 flex items-center justify-center">
            {data.profileImageUrl ? (
              <img
                src={data.profileImageUrl}
                alt={data.profile.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl font-display font-bold text-primary">
                {data.profile.name ? data.profile.name[0].toUpperCase() : "?"}
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
            {data.profile.name || "Your Name"}
          </h1>
          {data.profile.aboutMe && (
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
              {data.profile.aboutMe}
            </p>
          )}
          {/* Contact links */}
          <div className="flex items-center justify-center gap-4 mt-5 flex-wrap">
            {data.profile.email && (
              <a
                href={`mailto:${data.profile.email}`}
                className="flex items-center gap-1.5 text-sm text-primary hover:underline"
                data-ocid="preview-email"
              >
                <Mail className="w-4 h-4" /> {data.profile.email}
              </a>
            )}
            {data.profile.phone && (
              <a
                href={`tel:${data.profile.phone}`}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
              >
                <Phone className="w-4 h-4" /> {data.profile.phone}
              </a>
            )}
            {data.profile.linkedin && (
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            )}
          </div>
        </div>

        <div className="px-8 py-10 flex flex-col gap-10">
          {/* Skills */}
          {data.skills.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-4 border-b border-white/10 pb-2">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-4 border-b border-white/10 pb-2">
                Projects
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="glass-dark rounded-xl p-5 hover-lift"
                    data-ocid={`preview-project-${proj.id}`}
                  >
                    <h3 className="font-display font-semibold text-foreground mb-2">
                      {proj.title || "Untitled Project"}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {proj.description || "No description provided."}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {data.certifications.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-4 border-b border-white/10 pb-2">
                Certifications
              </h2>
              <div className="flex flex-col gap-3">
                {data.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-start justify-between glass-dark rounded-xl px-5 py-4"
                    data-ocid={`preview-cert-${cert.id}`}
                  >
                    <div>
                      <p className="font-medium text-foreground">
                        {cert.name || "Certificate Name"}
                      </p>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {cert.issuer || "Issuing Organization"}
                      </p>
                    </div>
                    <span className="text-xs text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full mt-0.5 ml-4 flex-shrink-0">
                      Certified
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-6">
        This is a prototype preview. In a future version, clicking "Publish"
        will generate a unique shareable link.
      </p>
    </div>
  );
}
