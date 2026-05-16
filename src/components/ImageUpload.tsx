import React, { useState } from "react";

type ImageUploadProps = {
  id: string; // unique ID for input/label
  label: string; // label text (e.g., "Fabric Image")
  register?: any; // react-hook-form register
};

export default function ImageUpload({ id, label, register }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File | null) => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0] || null;
    handleFile(file);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition-colors"
    >
      {preview ? (
        <img
          src={preview}
          alt={`${label} Preview`}
          className="mx-auto max-h-64 rounded-lg shadow-md"
        />
      ) : (
        <p className="text-gray-500">Drag & drop or click to upload {label}</p>
      )}

      <input
        type="file"
        accept="image/*"
        {...(register ? register(id) : {})} // hook form integration
        onChange={(e) => handleFile(e.target.files?.[0] || null)}
        className="hidden"
        id={id}
      />
      <label
        htmlFor={id}
        className="mt-4 inline-block px-4 py-2 bg-[#0966BD] text-white rounded-md shadow hover:bg-blue-700 transition-colors"
      >
        Choose {label}
      </label>

      {preview && (
        <button
          type="button"
          onClick={() => handleFile(null)}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md shadow hover:bg-red-600 transition-colors dark:bg-slate-300 dark:text-blue-400 dark:hover:bg-slate-400 dark:hover:text-blue-500 mx-2"
        >
          Remove
        </button>
      )}
    </div>
  );
}
