import React from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function TemplateTypeSelector({ value, onChange }: Props) {
  return (
    <div style={{ margin: "16px 0" }}>
      <label>
        <input
          type="radio"
          name="templateType"
          value="lot"
          checked={value === "lot"}
          onChange={() => onChange("lot")}
        />
        Lot Development Template
      </label>
      <label style={{ marginLeft: "16px" }}>
        <input
          type="radio"
          name="templateType"
          value="multi-family"
          checked={value === "multi-family"}
          onChange={() => onChange("multi-family")}
        />
        Multi-Family Template
      </label>
    </div>
  );
}