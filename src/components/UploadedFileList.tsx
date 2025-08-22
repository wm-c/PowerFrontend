import React from "react";

type Props = {
  files: File[];
  onRemove: (idx: number) => void;
};

export default function UploadedFileList({ files, onRemove }: Props) {
  return (
    <ul style={{ listStyle: "none", padding: 0, marginTop: 8 }}>
      {files.map((file, idx) => (
        <li key={idx} style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
          <span style={{ flex: 1 }}>{file.name}</span>
          <button
            style={{
              background: "none",
              border: "none",
              color: "#d32f2f",
              cursor: "pointer",
              fontSize: 16,
              marginLeft: 8,
            }}
            onClick={() => onRemove(idx)}
            title="Remove"
          >
            &times;
          </button>
        </li>
      ))}
    </ul>
  );
}