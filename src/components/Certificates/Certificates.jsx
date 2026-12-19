import { motion } from "framer-motion";
import { useState } from "react";

import CertificatesBackground from "./CertificatesBackground";
import CertificateCard from "./CertificateCard";
import { certificates } from "./certificatesData";

import CertificateModal from "../CertificateModal/CertificateModal";

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const openModal = (certificate) => {
    setSelectedCertificate(certificate);
    setIsOpen(true);
  };

  const closeModal = () => {
    setSelectedCertificate(null);
    setIsOpen(false);
  };

  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-[var(--bg-base)] py-24 text-[#111111]"
    >
      <CertificatesBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span
            className="uppercase tracking-[4px] font-semibold text-xs"
            style={{ color: "var(--accent-strong)" }}
          >
            Achievements
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl xl:text-6xl font-bold text-[#111111]">
            My{" "}
            <span className="relative inline-block">
              <span
                className="absolute -left-2.5 top-1 w-9 h-9 md:w-11 md:h-11 rounded-full -z-10"
                style={{ backgroundColor: "var(--accent)" }}
              ></span>
              Certificates
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-7 text-[#52525B]">
            Certifications that reflect my continuous learning in MERN Stack,
            Frontend Development and Modern Web Technologies.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              viewport={{ once: true }}
            >
              <CertificateCard
                certificate={certificate}
                onClick={() => openModal(certificate)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        isOpen={isOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default Certificates;
