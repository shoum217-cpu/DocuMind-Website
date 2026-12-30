import { RELEASE_CONFIG } from '../config/release';
import { useDownload } from '../context/DownloadContext';

/**
 * Standard anchor-based direct download link pointing to the centralized
 * GitHub Release asset URL. Does not use fetch(), Blob, or proxy servers.
 */
export function DownloadLink({
  className,
  children,
  onClick,
  openModal = true,
  ...props
}) {
  const { handleDownloadClick } = useDownload();

  const onAnchorClick = (event) => {
    if (onClick) onClick(event);
    handleDownloadClick(event, { openModal });
  };

  return (
    <a
      href={RELEASE_CONFIG.installerUrl}
      download={RELEASE_CONFIG.installerFilename}
      className={className}
      onClick={onAnchorClick}
      {...props}
    >
      {children}
    </a>
  );
}
