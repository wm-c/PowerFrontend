"use client";
import React from "react";
import { UploadedFile } from "../types";

type Props = {
  files: UploadedFile[];
};

export default function FileList({ files }: Props) {
  return (
    <div className="card">
      <h3>Uploaded Files</h3>
      <ul className="file-list">
        {files.length === 0 ? (
          <li style={{ fontSize: "13px", color: "#666" }}>No files uploaded yet.</li>
        ) : (
          files.map((f, i) => (
            <li key={i} className="file-item">
              {f.name} ({Math.round(f.size / 1024)} KB) — {f.kind}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
