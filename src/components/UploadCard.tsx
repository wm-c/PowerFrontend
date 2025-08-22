"use client";
import React from "react";

type Props = {
  title: string;
  accept: string;
  onFileSelected: (file: File | FileList | null) => void;
  file?: File | null;
  helper?: string;
  multiple?: boolean;
};

export default function UploadCard({ title, accept, onFileSelected, file, helper, multiple }: Props) {
  return (
    <div className="card">
      <h3>{title}</h3>

      <input
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          if (multiple) onFileSelected(e.target.files!);
          else onFileSelected(e.target.files?.[0] || null);
        }}
      />

      {helper && <p style={{ fontSize: "12px", color: "#777" }}>{helper}</p>}
      {file && !multiple && <p style={{ fontSize: "13px", color: "green" }}>✓ {file.name}</p>}
    </div>
  );
}