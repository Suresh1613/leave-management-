/** Attachment validation and the temporary upload-progress simulation. */
export const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_FILE_TYPES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
]);

/** Checks that an attachment has an accepted MIME type and is no larger than 5 MB. */
export const validateAttachment = (file: File): string | undefined => {
  if (!ALLOWED_FILE_TYPES.has(file.type)) return "Only PDF, DOCX, JPG, JPEG and PNG files are allowed.";
  if (file.size > MAX_FILE_SIZE) return "Maximum file size is 5 MB.";
};

/** Simulates an async upload until a real upload API is connected. */
export const simulateUpload = (onProgress: (progress: number) => void) =>
  new Promise<void>((resolve) => {
    let progress = 0;
    const timer = window.setInterval(() => {
      progress += 10;
      onProgress(progress);
      if (progress === 100) {
        window.clearInterval(timer);
        resolve();
      }
    }, 100);
  });
