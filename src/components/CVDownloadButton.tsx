import { CV_PATH, siteConfig } from '../data/config';

interface CVDownloadButtonProps {
  label?: string;
  className?: string;
}

function CVDownloadButton({
  label = siteConfig.downloadCvLabel,
  className = 'button button--small button--accent',
}: CVDownloadButtonProps) {
  return (
    <div className="cv-download">
      {__CV_AVAILABLE__ ? (
        <a
          className={className}
          download="Fareed_George_Front_End_CV.pdf"
          href={CV_PATH}
        >
          {label}
        </a>
      ) : (
        <p className="cv-fallback" role="status">
          {siteConfig.cvUnavailableMessage}{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.cvRequestMessage}</a>
        </p>
      )}
    </div>
  );
}

export default CVDownloadButton;
