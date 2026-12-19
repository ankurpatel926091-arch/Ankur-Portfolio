import FooterBackground from "./FooterBackground";
import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterSocial from "./FooterSocial";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#111111] text-white border-t border-black/10">
      {/* Background */}
      <FooterBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-14">
        {/* Top */}
        <div className="grid lg:grid-cols-[1.2fr_1fr_1fr] gap-8 lg:gap-12">
          <FooterBrand />
          <FooterLinks />
          <FooterSocial />
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-white/10"></div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold" style={{ color: "var(--accent)" }}>
              Ankur Patel
            </span>
            . All Rights Reserved.
          </p>

          <p className="text-center">
            Built with ❤️ using React, Tailwind CSS &amp; Framer Motion
          </p>

          {/* Back To Top */}
          <a
            href="#home"
            title="Back to Top"
            className="w-9 h-9 rounded-full bg-white text-[#111111] hover:opacity-90 font-bold flex items-center justify-center transition-all duration-300 hover:-translate-y-1 shadow-md"
          >
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
