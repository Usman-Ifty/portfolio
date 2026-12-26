const dev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  // Next.js and the theme script are inline; no third-party scripts are allowed.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const to = (source, destination) => ({ source, destination, permanent: true });

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      to("/about", "/"),
      to("/work", "/#work"),
      to("/gallery", "/"),
      to("/blog/:path*", "/"),
      // Removed case studies
      to(
        "/work/:slug(ecommerce-store|gpt2-pseudocode-generator|hireboard-job-board|project-management-tool|social-media-platform|taskflow-project-management|urdu-conversational-chatbot)",
        "/#work",
      ),
      // Old CV addresses
      to("/:file(Usman_Awan_AI_Engineer.pdf|Muhammad_Usman_Awan_CV_AI_ML.pdf)", "/cv/Usman_Awan_AI_ML_Engineer.pdf"),
      to("/:file(Usman_Awan_Web_Engineer.pdf|Muhammad_Usman_Awan_CV_Full_Stack.pdf)", "/cv/Usman_Awan_Full_Stack_Developer.pdf"),
    ];
  },
};

export default nextConfig;
