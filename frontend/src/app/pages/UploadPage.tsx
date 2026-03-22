import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/app/components/Button";
import { GlassCard } from "@/app/components/GlassCard";
import { ProgressIndicator } from "@/app/components/ProgressIndicator";
import { PageTransition } from "@/app/components/PageTransition";
import { motion, AnimatePresence } from "motion/react";
import { Upload, Camera, AlertCircle, X, Check } from "lucide-react";
import { useAuth } from "@/app/contexts/AuthContext"; // Ensure this is correct
import { toast } from "sonner";
import axios from "axios";

export function UploadPage() {
  const navigate = useNavigate();
  const { keycloak } = useAuth() as any; // Get keycloak from context
  const [uploading, setUploading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const MAX_FILES = 5;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      const remainingSlots = MAX_FILES - files.length;
      const filesToAdd = newFiles.slice(0, remainingSlots);
      setFiles([...files, ...filesToAdd]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  // ✅ THIS IS THE MERGED AND FIXED FUNCTION
  const handleAnalyze = async () => {
    if (files.length === 0) {
      toast.error("Please upload at least one photo.");
      return;
    }

    if (!keycloak?.token) {
      toast.error("You must be logged in to analyze your skin.");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    
    // Append all files to the "files" field expected by NestJS
    files.forEach((file) => {
      formData.append("files", file);
    });

    const loadingToast = toast.loading("Uploading and analyzing your skin...");

    try {
      // 1. Call your NestJS Backend
      await axios.post(
        "http://localhost:3000/users/upload-analysis",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${keycloak.token}`,
          },
        }
      );

      toast.success("Analysis started successfully! ✨", { id: loadingToast });
      
      // 2. Redirect to results
      setTimeout(() => {
        navigate("/results");
      }, 1500);

    } catch (error: any) {
      console.error("Upload error:", error);
      const errorMsg = error.response?.data?.message || "Upload failed. Please try again.";
      toast.error(errorMsg, { id: loadingToast });
    } finally {
      setUploading(false);
    }
  };

  return (
    <PageTransition direction="left">
      <div className="min-h-screen bg-[#fbf3fe] flex items-center justify-center p-6 pt-24">
        <div className="w-full max-w-4xl">
          <ProgressIndicator currentStep={3} totalSteps={4} />

          <GlassCard>
            <div className="text-center mb-8">
              <h2 className="text-4xl text-gray-800 dark:text-white mb-2">Upload Your Photos</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Upload clear photos for AI analysis. Limits: 1 for Free, 3 for Gold, 5 for Platinum.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between px-4 py-3 bg-purple-50 dark:bg-purple-900/20 rounded-2xl">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Photos uploaded: <strong>{files.length} / {MAX_FILES}</strong>
                </span>
                <div className="flex gap-1">
                  {Array.from({ length: MAX_FILES }).map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index < files.length ? "bg-[#8b63d3] scale-110" : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <motion.label
                className={`block border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${
                  files.length >= MAX_FILES || uploading
                    ? "border-gray-300 bg-gray-50/50 cursor-not-allowed opacity-60"
                    : "border-purple-300 hover:border-[#8b63d3] hover:bg-purple-50/30"
                }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  disabled={uploading || files.length >= MAX_FILES}
                />
                <div className="inline-block mb-4">
                  {uploading ? (
                    <div className="w-16 h-16 rounded-full border-4 border-[#8b63d3] border-t-transparent animate-spin" />
                  ) : files.length >= MAX_FILES ? (
                    <Check className="w-16 h-16 text-[#8b63d3]" />
                  ) : (
                    <Upload className="w-16 h-16 text-[#8b63d3]" />
                  )}
                </div>
                <div className="text-gray-700">
                  <p className="text-xl mb-2">
                    {uploading ? "Analyzing..." : "Click to upload your photos"}
                  </p>
                </div>
              </motion.label>

              {/* Preview Grid */}
              {files.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {files.map((file, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square rounded-2xl overflow-hidden border-2 border-purple-200">
                        <img
                          src={URL.createObjectURL(file)}
                          alt="preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <Button
                glow
                className="w-full"
                onClick={handleAnalyze}
                disabled={files.length === 0 || uploading}
              >
                {uploading ? "Analyzing..." : `Start Analysis (${files.length} Photos)`}
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}