import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/config';

interface CVDownloadButtonProps {
  label?: string;
  className?: string;
}

function CVDownloadButton({
  label = siteConfig.downloadCvLabel,
  className = 'button button--small button--accent',
}: CVDownloadButtonProps) {
  const [cvUnavailable, setCvUnavailable] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  async function downloadCv() {
    setCvUnavailable(false);

    try {
      const response = await fetch(siteConfig.cvPath, {
        method: 'HEAD',
        cache: 'no-store',
      });
      const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';

      if (!response.ok || contentType.includes('text/html')) {
        setCvUnavailable(true);
        return;
      }

      const downloadLink = document.createElement('a');
      downloadLink.href = siteConfig.cvPath;
      downloadLink.download = 'Fareed-George-CV.pdf';
      document.body.append(downloadLink);
      downloadLink.click();
      downloadLink.remove();
    } catch {
      setCvUnavailable(true);
    }
  }

  return (
    <div className="cv-download">
      <motion.button
        className={className}
        onClick={downloadCv}
        type="button"
        transition={{ duration: 0.16 }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      >
        {label}
      </motion.button>
      {cvUnavailable && (
        <p className="cv-fallback" role="status">
          {siteConfig.cvUnavailableMessage}{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.cvRequestMessage}</a>
        </p>
      )}
    </div>
  );
}

export default CVDownloadButton;
