export type NavChild = { label: string; href: string; children?: NavChild[] };

export type MegaParent = {
  label: string;
  slug: string;
  areas: NavChild[];
};

export type NavItem =
  | { label: string; href: string; external?: boolean; children?: undefined; mega?: undefined }
  | { label: string; href?: undefined; children: NavChild[]; mega?: undefined }
  | { label: string; href?: undefined; children?: undefined; mega: MegaParent[] };

export const navItems: NavItem[] = [
  {
    label: "Company",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Our History", href: "/our-history" },
      { label: "Board of Directors", href: "/board-of-directors" },
      { label: "Certifications", href: "/certifications" },
      { label: "Life at Torque", href: "/life-at-torque" },
      { label: "Career", href: "/career" },
    ],
  },
  { label: "Global Presence", href: "/global-presence" },
  {
    label: "Products",
    mega: [
      {
        label: "Domestic",
        slug: "domestic",
        areas: [
          { label: "Dermatology", href: "/category/domestic/dermatology" },
          { label: "Gastrointestinal", href: "/category/domestic/gastrointestinal" },
          { label: "Multi-Vitamins", href: "/category/domestic/multivitamins" },
          { label: "Haematinics", href: "/category/domestic/haematinics" },
          { label: "Antibiotics", href: "/category/domestic/antibiotics" },
          { label: "Respiratory", href: "/category/domestic/respiratory" },
          // Backend merged Eye/Ear and Nasal into a single category
          { label: "Eye/Ear/Nasal", href: "/category/domestic/eye-ear-nasal" },
          { label: "Painkillers", href: "/category/domestic/painkillers" },
          { label: "Urinary Alkalizer", href: "/category/domestic/urinary-alkalizer" },
          { label: "Anti-Allergy", href: "/category/domestic/anti-allergy" },
          { label: "Antigout", href: "/category/domestic/anti-gout" },
          { label: "Anti-Cardiac", href: "/category/domestic/anti-cardiac" },
          { label: "Anti-Diabetic", href: "/category/domestic/anti-diabetic" },
          { label: "Hormones", href: "/category/domestic/hormones" },
          { label: "Sexual Wellness", href: "/category/domestic/sexual-wellness" },
          { label: "Medical Devices", href: "/category/domestic/medical-devices" },
          { label: "Ayurveda & Personal Care", href: "/category/domestic/ayurveda-and-personal-care" },
        ],
      },
      {
        label: "International",
        slug: "export",
        // hrefs use the real export category slugs from the API; labels
        // stay as the curated menu names. Laravel cleaned up the old
        // "-export"/"-1"/"-2" suffixed slugs — domestic/export categories
        // are now cleanly namespaced by parent instead.
        areas: [
          { label: "Anti-Allergies", href: "/category/export/anti-allergies" },
          { label: "Antibiotics", href: "/category/export/antibiotics" },
          { label: "Dermatology", href: "/category/export/dermatology" },
          { label: "Gastro", href: "/category/export/gastro" },
          { label: "Haematinics", href: "/category/export/haematinics" },
          { label: "Multi Vitamins", href: "/category/export/multi-vitamins" },
          { label: "Painkillers", href: "/category/export/painkillers" },
          { label: "Respiratory", href: "/category/export/respiratory" },
          { label: "Miscellaneous", href: "/category/export/miscellaneous" },
          { label: "Eye/Ear/Nasal", href: "/category/export/eye-ear-nasal" },
          { label: "Ayurveda & Personal Care", href: "/category/export/ayurveda-and-personal-care" },
        ],
      },
    ],
  },
  {
    label: "Capabilities",
    children: [
      { label: "Manufacturing Facilities", href: "/manufacturing-facility" },
      {
        label: "Third-Party Manufacturing",
        href: "/third-party-manufacturing",
        children: [
          { label: "Ayurveda Manufacturing", href: "/ayurveda-manufacturing" },
          { label: "Soap Manufacturing", href: "/soap-manufacturing" },
          { label: "Export Manufacturing (Pharma & Ayurveda)", href: "/export-manufacturing-pharma-ayurveda" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "Blogs", href: "/blogs" },
      { label: "Events", href: "/events" },
      { label: "Become a Dealer", href: "/become-a-dealer" },
      { label: "Certifications & Accreditations", href: "/certifications" },
    ],
  },
  { label: "Visit Our Store", href: "https://www.torqueonline.co.in/", external: true },
];
