import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiDownload, HiPrinter, HiExternalLink, HiDocumentText } from "react-icons/hi";

const ResumeModal = ({ isOpen, onClose, resumeUrl = "/resume.pdf" }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    const iframe = document.getElementById("resume-iframe");
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } else {
      window.open(resumeUrl, "_blank");
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/55 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl h-[85vh] bg-white border border-black/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#111111]"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 bg-[#F8F8F8]">
            <div className="flex items-center gap-3">
              <div
                className="p-2 rounded-lg bg-[#111111] text-white"
              >
                <HiDocumentText className="text-xl" style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#111111] flex items-center gap-2">
                  Ankur Patel &mdash; Resume
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium border border-black/10 bg-white text-[#52525B]"
                  >
                    PDF Preview
                  </span>
                </h3>
                <p className="text-xs text-[#6B7280]">Full Stack MERN Developer</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 md:gap-3">
              <a
                href={resumeUrl}
                download="Ankur_Patel_Resume.pdf"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-[#27272A] text-white text-xs font-semibold transition"
                title="Download PDF"
              >
                <HiDownload className="text-base" style={{ color: "var(--accent)" }} />
                <span className="hidden sm:inline">Download</span>
              </a>

              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#EFEFEF] text-[#111111] border border-black/10 text-xs font-semibold transition cursor-pointer"
                title="Print Resume"
              >
                <HiPrinter className="text-base" />
                <span className="hidden sm:inline">Print</span>
              </button>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#EFEFEF] text-[#111111] border border-black/10 text-xs font-semibold transition"
                title="Open in new tab"
              >
                <HiExternalLink className="text-base" />
              </a>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white hover:bg-[#111111] text-[#111111] hover:text-white border border-black/10 text-lg transition cursor-pointer"
              >
                <HiX />
              </button>
            </div>
          </div>

          {/* Modal Body - Embedded Frame */}
          <div className="flex-1 w-full h-full bg-[#EFEFEF] relative">
            <iframe
              id="resume-iframe"
              src={`${resumeUrl}#toolbar=0&navpanes=0`}
              title="Resume Preview"
              className="w-full h-full border-none"
            />

            {/* Fallback Notice */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full border border-black/10 text-xs text-[#52525B] flex items-center gap-3 shadow-md pointer-events-none">
              <span>Can&apos;t see the preview?</span>
              <a
                href={resumeUrl}
                download="Ankur_Patel_Resume.pdf"
                className="font-semibold hover:underline pointer-events-auto"
                style={{ color: "var(--accent-strong)" }}
              >
                Click here to download directly
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ResumeModal;
