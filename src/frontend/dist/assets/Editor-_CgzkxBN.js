import { c as createLucideIcon, u as usePortfolio, b as useNavigate, r as reactExports, j as jsxRuntimeExports, X } from "./index-buWCpkEi.js";
import { E as Eye } from "./eye-D9GvLbfU.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
function SectionTitle({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-5 pb-2 border-b border-white/10", children });
}
function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  id
}) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: fieldId,
        className: "text-sm font-medium text-muted-foreground",
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: fieldId,
        type,
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
        className: "bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-smooth"
      }
    )
  ] });
}
function Editor() {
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
    setProfileImage
  } = usePortfolio();
  const navigate = useNavigate();
  const [skillInput, setSkillInput] = reactExports.useState("");
  const fileRef = reactExports.useRef(null);
  const handleSkillAdd = () => {
    if (skillInput.trim()) {
      addSkill(skillInput.trim());
      setSkillInput("");
    }
  };
  const handleImageUpload = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setProfileImage(url);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-16 max-w-3xl mx-auto w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12 slide-up", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-bold text-foreground mb-3", children: "Portfolio Editor" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Fill in your details to build your portfolio." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { children: "Profile Photo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-white/5 border-2 border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center", children: data.profileImageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: data.profileImageUrl,
              alt: "Profile",
              className: "w-full h-full object-cover"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-6 h-6 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  var _a;
                  return (_a = fileRef.current) == null ? void 0 : _a.click();
                },
                className: "btn-secondary text-sm",
                "data-ocid": "upload-image-btn",
                children: "Upload Photo"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "JPG or PNG, up to 5MB" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileRef,
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: handleImageUpload,
                "data-ocid": "image-file-input"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { children: "Personal Info" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "Full Name",
              value: data.profile.name,
              onChange: (v) => updateProfile({ name: v }),
              placeholder: "Jane Smith"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "Email",
              value: data.profile.email,
              onChange: (v) => updateProfile({ email: v }),
              placeholder: "jane@university.edu",
              type: "email"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "Phone",
              value: data.profile.phone,
              onChange: (v) => updateProfile({ phone: v }),
              placeholder: "+1 (555) 000-0000"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "LinkedIn URL",
              value: data.profile.linkedin,
              onChange: (v) => updateProfile({ linkedin: v }),
              placeholder: "https://linkedin.com/in/jane-smith"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "about-me",
                className: "text-sm font-medium text-muted-foreground",
                children: "About Me"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: "about-me",
                value: data.profile.aboutMe,
                onChange: (e) => updateProfile({ aboutMe: e.target.value }),
                placeholder: "Write a short bio about yourself...",
                rows: 4,
                className: "bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-smooth resize-none",
                "data-ocid": "about-me-textarea"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { children: "Skills" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: skillInput,
              onChange: (e) => setSkillInput(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleSkillAdd(),
              placeholder: "e.g. React, Python, Figma…",
              className: "flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-smooth",
              "data-ocid": "skill-input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleSkillAdd,
              className: "btn-primary px-4 py-2.5 text-sm",
              "data-ocid": "add-skill-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          data.skills.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "flex items-center gap-1.5 glass px-3 py-1 rounded-full text-sm text-foreground",
              children: [
                skill,
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeSkill(skill),
                    className: "text-muted-foreground hover:text-destructive transition-smooth",
                    "aria-label": `Remove ${skill}`,
                    "data-ocid": `remove-skill-${skill}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
                  }
                )
              ]
            },
            skill
          )),
          data.skills.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No skills added yet. Type one above and press Enter." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { children: "Projects" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
          data.projects.map((proj) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-dark rounded-xl p-4 flex flex-col gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      label: "Project Title",
                      id: `proj-title-${proj.id}`,
                      value: proj.title,
                      onChange: (v) => updateProject(proj.id, { title: v }),
                      placeholder: "My Awesome Project"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removeProject(proj.id),
                      className: "mt-6 p-1.5 text-muted-foreground hover:text-destructive transition-smooth",
                      "aria-label": "Remove project",
                      "data-ocid": `remove-project-${proj.id}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: `proj-desc-${proj.id}`,
                      className: "text-sm font-medium text-muted-foreground",
                      children: "Description"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "textarea",
                    {
                      id: `proj-desc-${proj.id}`,
                      value: proj.description,
                      onChange: (e) => updateProject(proj.id, { description: e.target.value }),
                      placeholder: "Describe what you built and technologies used…",
                      rows: 2,
                      className: "bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-smooth resize-none"
                    }
                  )
                ] })
              ]
            },
            proj.id
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => addProject({ title: "", description: "" }),
              className: "btn-secondary flex items-center justify-center gap-2 text-sm py-3",
              "data-ocid": "add-project-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                " Add Project"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { children: "Certifications" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
          data.certifications.map((cert) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-dark rounded-xl p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InputField,
                {
                  label: "Certificate Name",
                  id: `cert-name-${cert.id}`,
                  value: cert.name,
                  onChange: (v) => updateCertification(cert.id, { name: v }),
                  placeholder: "AWS Certified Cloud Practitioner"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InputField,
                {
                  label: "Issuing Organization",
                  id: `cert-issuer-${cert.id}`,
                  value: cert.issuer,
                  onChange: (v) => updateCertification(cert.id, { issuer: v }),
                  placeholder: "Amazon Web Services"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeCertification(cert.id),
                className: "mt-6 p-1.5 text-muted-foreground hover:text-destructive transition-smooth",
                "aria-label": "Remove certification",
                "data-ocid": `remove-cert-${cert.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }) }, cert.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => addCertification({ name: "", issuer: "" }),
              className: "btn-secondary flex items-center justify-center gap-2 text-sm py-3",
              "data-ocid": "add-cert-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                " Add Certification"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/preview" }),
          className: "btn-primary flex items-center justify-center gap-2 text-base py-4 rounded-xl shadow-glow",
          "data-ocid": "preview-portfolio-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-5 h-5" }),
            " Preview My Portfolio"
          ]
        }
      )
    ] })
  ] });
}
export {
  Editor as default
};
