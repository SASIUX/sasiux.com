export function trackEvent(eventName: string, eventData?: Record<string, any>) {
  // Integrate with Google Analytics, Mixpanel, etc. here in the future
  console.log(`[Analytics Event]: ${eventName}`, eventData || {});
}

export async function handleResumeDownload() {
  trackEvent('resume_download_click', { method: 'programmatic_blob' });
  
  try {
    // Fetching the PDF as a blob to bypass iframe sandbox restrictions 
    // that sometimes block standard `target="_blank"` downloads.
    const response = await fetch('/Sasitharan_A_Resume_2026.pdf');
    if (!response.ok) throw new Error('Network response was not ok');
    
    // Protect against SPA router returning HTML fallback (which creates corrupted PDF downloads)
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      throw new Error('Received HTML fallback instead of PDF');
    }
    
    const blob = await response.blob();
    // Enforce PDF MIME-type on the blob
    const pdfBlob = new Blob([blob], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(pdfBlob);
    
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = 'Sasitharan_A_Resume_2026.pdf';
    
    document.body.appendChild(a);
    a.click();
    
    // Cleanup with slight delay to ensure download initiates before URL is revoked
    setTimeout(() => {
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      trackEvent('resume_download_success');
    }, 500);
  } catch (error) {
    console.error('Download failed:', error);
    trackEvent('resume_download_error', { error: String(error) });
    
    // Fallback exactly to the old method if blob fails
    window.open('/Sasitharan_A_Resume_2026.pdf', '_blank');
  }
}
