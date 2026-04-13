import { usePortfolio } from "@/context/PortfolioContext";
import { useNavigate } from "@tanstack/react-router";
import { Eye, Plus, Upload, X } from "lucide-react";
import { useRef, useState } from "react";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-xl font-semibold text-foreground mb-5 pb-2 border-b border-white/10">
      {children}
    </h2>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  id,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  id?: string;
}) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-sm font-medium text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={fieldId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-smooth"
      />
    </div>
  );
}

export default function Editor() {
  const {
    data,
    updateProfile,
    addSkill,
    removeSkill,
    addProject,
    removeProject,
    updateProject,
    addCertification,
    removeCertification,
    updateCertification,
    setProfileImage,
  } = usePortfolio();
  const navigate = useNavigate();
  const [skillInput, setSkillInput] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSkillAdd = () => {
    if (skillInput.trim()) {
      addSkill(skillInput.trim());
      setSkillInput("");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setProfileImage(url);
  };

  return (
    <div className="px-4 py-16 max-w-3xl mx-auto w-full">
      <div className="text-center mb-12 slide-up">
        <h1 className="font-display text-4xl font-bold text-foreground mb-3">
          Portfolio Editor
        </h1>
        <p className="text-muted-foreground">
          Fill in your details to build your portfolio.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {/* Profile Image */}
        <div className="glass rounded-2xl p-6">
          <SectionTitle>Profile Photo</SectionTitle>
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-white/5 border-2 border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
              {data.profileImageUrl ? (
                <img
                  src={data.profileImageUrl}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Upload className="w-6 h-6 text-muted-foreground" />
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="btn-secondary text-sm"
                data-ocid="upload-image-btn"
              >
                Upload Photo
              </button>
              <p className="text-xs text-muted-foreground mt-1">
                JPG or PNG, up to 5MB
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
                data-ocid="image-file-input"
              />
            </div>
          </div>
        </div>

        {/* About */}
        <div className="glass rounded-2xl p-6">
          <SectionTitle>Personal Info</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <InputField
                label="Full Name"
                value={data.profile.name}
                onChange={(v) => updateProfile({ name: v })}
                placeholder="Jane Smith"
              />
            </div>
            <InputField
              label="Email"
              value={data.profile.email}
              onChange={(v) => updateProfile({ email: v })}
              placeholder="jane@university.edu"
              type="email"
            />
            <InputField
              label="Phone"
              value={data.profile.phone}
              onChange={(v) => updateProfile({ phone: v })}
              placeholder="+1 (555) 000-0000"
            />
            <div className="sm:col-span-2">
              <InputField
                label="LinkedIn URL"
                value={data.profile.linkedin}
                onChange={(v) => updateProfile({ linkedin: v })}
                placeholder="https://linkedin.com/in/jane-smith"
              />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label
                htmlFor="about-me"
                className="text-sm font-medium text-muted-foreground"
              >
                About Me
              </label>
              <textarea
                id="about-me"
                value={data.profile.aboutMe}
                onChange={(e) => updateProfile({ aboutMe: e.target.value })}
                placeholder="Write a short bio about yourself..."
                rows={4}
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-smooth resize-none"
                data-ocid="about-me-textarea"
              />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="glass rounded-2xl p-6">
          <SectionTitle>Skills</SectionTitle>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSkillAdd()}
              placeholder="e.g. React, Python, Figma…"
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-smooth"
              data-ocid="skill-input"
            />
            <button
              type="button"
              onClick={handleSkillAdd}
              className="btn-primary px-4 py-2.5 text-sm"
              data-ocid="add-skill-btn"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span
                key={skill}
                className="flex items-center gap-1.5 glass px-3 py-1 rounded-full text-sm text-foreground"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="text-muted-foreground hover:text-destructive transition-smooth"
                  aria-label={`Remove ${skill}`}
                  data-ocid={`remove-skill-${skill}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
            {data.skills.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No skills added yet. Type one above and press Enter.
              </p>
            )}
          </div>
        </div>

        {/* Projects */}
        <div className="glass rounded-2xl p-6">
          <SectionTitle>Projects</SectionTitle>
          <div className="flex flex-col gap-4">
            {data.projects.map((proj) => (
              <div
                key={proj.id}
                className="glass-dark rounded-xl p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <InputField
                    label="Project Title"
                    id={`proj-title-${proj.id}`}
                    value={proj.title}
                    onChange={(v) => updateProject(proj.id, { title: v })}
                    placeholder="My Awesome Project"
                  />
                  <button
                    type="button"
                    onClick={() => removeProject(proj.id)}
                    className="mt-6 p-1.5 text-muted-foreground hover:text-destructive transition-smooth"
                    aria-label="Remove project"
                    data-ocid={`remove-project-${proj.id}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`proj-desc-${proj.id}`}
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Description
                  </label>
                  <textarea
                    id={`proj-desc-${proj.id}`}
                    value={proj.description}
                    onChange={(e) =>
                      updateProject(proj.id, { description: e.target.value })
                    }
                    placeholder="Describe what you built and technologies used…"
                    rows={2}
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-smooth resize-none"
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addProject({ title: "", description: "" })}
              className="btn-secondary flex items-center justify-center gap-2 text-sm py-3"
              data-ocid="add-project-btn"
            >
              <Plus className="w-4 h-4" /> Add Project
            </button>
          </div>
        </div>

        {/* Certifications */}
        <div className="glass rounded-2xl p-6">
          <SectionTitle>Certifications</SectionTitle>
          <div className="flex flex-col gap-4">
            {data.certifications.map((cert) => (
              <div key={cert.id} className="glass-dark rounded-xl p-4">
                <div className="flex gap-4 items-start">
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <InputField
                      label="Certificate Name"
                      id={`cert-name-${cert.id}`}
                      value={cert.name}
                      onChange={(v) =>
                        updateCertification(cert.id, { name: v })
                      }
                      placeholder="AWS Certified Cloud Practitioner"
                    />
                    <InputField
                      label="Issuing Organization"
                      id={`cert-issuer-${cert.id}`}
                      value={cert.issuer}
                      onChange={(v) =>
                        updateCertification(cert.id, { issuer: v })
                      }
                      placeholder="Amazon Web Services"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCertification(cert.id)}
                    className="mt-6 p-1.5 text-muted-foreground hover:text-destructive transition-smooth"
                    aria-label="Remove certification"
                    data-ocid={`remove-cert-${cert.id}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addCertification({ name: "", issuer: "" })}
              className="btn-secondary flex items-center justify-center gap-2 text-sm py-3"
              data-ocid="add-cert-btn"
            >
              <Plus className="w-4 h-4" /> Add Certification
            </button>
          </div>
        </div>

        {/* Preview CTA */}
        <button
          type="button"
          onClick={() => navigate({ to: "/preview" })}
          className="btn-primary flex items-center justify-center gap-2 text-base py-4 rounded-xl shadow-glow"
          data-ocid="preview-portfolio-btn"
        >
          <Eye className="w-5 h-5" /> Preview My Portfolio
        </button>
      </div>
    </div>
  );
}
