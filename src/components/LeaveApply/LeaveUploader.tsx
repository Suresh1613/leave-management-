import type { ChangeEvent } from "react";
import "./LeaveUploader.css";
/** Inputs and callbacks required to display attachment upload state. */
interface LeaveUploaderProps { selectedFile: File | null; uploading: boolean; uploadProgress: number; error?: string; onFileSelect: (file: File) => void; onRemove: () => void; }
/** Presentational attachment picker; validation and upload logic belong to useLeave. */
const LeaveUploader = ({ selectedFile, uploading, uploadProgress, error, onFileSelect, onRemove }: LeaveUploaderProps) => {
  // Clear the native input after selection so the same file can be chosen again.
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => { const file = event.target.files?.[0]; if (file) onFileSelect(file); event.target.value = ""; };
  return <div className="dropzone"><h3>Upload Attachment</h3><label className="glass-btn accent">Browse File<input type="file" accept=".pdf,.docx,.png,.jpg,.jpeg" onChange={handleFileChange} /></label>{uploading && <div className="upload-progress"><div className="progress"><span style={{ width: `${uploadProgress}%` }} /></div><p className="text-small">Uploading {uploadProgress}%</p></div>}{selectedFile && !uploading && <div className="upload-preview"><div><strong>{selectedFile.name}</strong><p className="text-small">{(selectedFile.size / 1024).toFixed(2)} KB</p></div><button type="button" className="glass-btn" onClick={onRemove}>Remove</button></div>}{error && <div className="status error">{error}</div>}</div>;
};
export default LeaveUploader;
