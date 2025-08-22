"use client";
import React, { useState } from "react";
import UploadCard from "../components/UploadCard";
import UploadedFileList from "../components/UploadedFileList";
import TemplateTypeSelector from "../components/TemplateTypeSelector";

export default function Home() {
  const [dataFiles, setDataFiles] = useState<File[]>([]);
  const [pptxUrl, setPptxUrl] = useState<string | null>(null);
  const [downloadName, setDownloadName] = useState<string>("output.pptx");
  const [loading, setLoading] = useState<boolean>(false);
  const [templateType, setTemplateType] = useState<string>("");

  // Add new data files to the list
  const handleDataFilesChange = (files: FileList) => {
    setDataFiles((prev) => [...prev, ...Array.from(files)]);
  };

  // Remove a data file from the list
  const removeDataFile = (idx: number) => {
    setDataFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleGenerate = async () => {
    if (!templateType || dataFiles.length === 0) {
      alert("Please select a template type and upload at least one data file.");
      return;
    }

    setLoading(true);
    setPptxUrl(null);

    const formData = new FormData();
    dataFiles.forEach((file) => formData.append("data", file));
    formData.append("template_type", templateType);

    try {
      const res = await fetch("https://sea-lion-app-d4r3v.ondigitalocean.app/api/generate", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        alert("Failed to generate PowerPoint");
        setLoading(false);
        return;
      }

      let filename = "output.pptx";
      const contentDisposition = res.headers.get("Content-Disposition");
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?([^"]+)"?/);
        if (match && match[1]) filename = match[1];
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setPptxUrl(url);
      setDownloadName(filename);

    } catch (err) {
      alert("An error occurred while generating the PowerPoint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 32 }}>
      <h2 style={{ textAlign: "center", marginBottom: 32 }}>Generate PowerPoint</h2>
      {/* Card 1: Template Type */}
      <div className="card" style={{ marginBottom: 24, padding: 24 }}>
        <TemplateTypeSelector value={templateType} onChange={setTemplateType} />
      </div>
      {/* Card 2: Data Files Upload */}
      <div className="card" style={{ marginBottom: 24, padding: 24 }}>
        <h3>Upload Data Files</h3>
        <UploadCard
          title=""
          accept=".csv,.json,.txt,.pdf"
          onFileSelected={(files) => handleDataFilesChange(files as FileList)}
          multiple={true}
        />
        <UploadedFileList files={dataFiles} onRemove={removeDataFile} />
      </div>
      {/* Submit Button */}
      <div style={{ textAlign: "center" }}>
        <button
          style={{
            padding: "10px 24px",
            fontSize: 16,
            background: "#0078d4",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: !templateType || dataFiles.length === 0 ? 0.6 : 1,
            transition: "opacity 0.2s"
          }}
          onClick={handleGenerate}
          disabled={loading || !templateType || dataFiles.length === 0}
        >
          {loading ? "Generating..." : "Generate PowerPoint"}
        </button>
      </div>
      {/* Download and Status */}
      <div style={{ marginTop: 32, textAlign: "center" }}>
        {loading && (
          <img src="/loading.gif" alt="Loading..." style={{ width: 64, height: 64, margin: "40px" }} />
        )}
        {!loading && pptxUrl && (
          <a href={pptxUrl} download={downloadName}>
            <button style={{ marginTop: "16px" }}>Download PowerPoint</button>
          </a>
        )}
        {!loading && !pptxUrl && (
          <p style={{ color: "#666" }}>Generated PowerPoint will be available for download here.</p>
        )}
      </div>
    </div>
  );
}