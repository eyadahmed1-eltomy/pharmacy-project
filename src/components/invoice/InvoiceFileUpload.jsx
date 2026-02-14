import { useRef, useState } from "react";
import { Upload, X, Image } from "lucide-react";

const InvoiceFileUpload = ({ file, onFileChange }) => {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (f) => {
    if (f && (f.type.startsWith("image/") || f.type === "application/pdf")) {
      onFileChange(f);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  };

  const preview =
    file && file.type.startsWith("image/") ? URL.createObjectURL(file) : null;

  return (
    <div className="mt-6">
      <label className="text-sm text-gray-400 font-medium mb-2 block">
        صورة الفاتورة الممسوحة
      </label>

      {!file ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${
            dragActive
              ? "border-cyan-500 bg-cyan-500/5"
              : "border-white/10 hover:border-white/20 hover:bg-white/2"
          }`}
        >
          <Upload size={32} className="text-gray-500" />
          <p className="text-sm text-gray-400">
            اسحب وأفلت الملف هنا أو{" "}
            <span className="text-cyan-400 font-medium">اضغط للاختيار</span>
          </p>
          <p className="text-xs text-gray-600">PNG, JPG, PDF — Max 10MB</p>
        </div>
      ) : (
        <div className="glass rounded-2xl p-4 flex items-center gap-4">
          {preview ? (
            <img
              src={preview}
              alt="Invoice scan"
              className="w-20 h-20 rounded-xl object-cover border border-white/10"
            />
          ) : (
            <div className="w-20 h-20 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
              <Image size={28} className="text-gray-500" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white font-medium truncate">
              {file.name}
            </p>
            <p className="text-xs text-gray-500">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <button
            onClick={() => onFileChange(null)}
            className="p-2 rounded-xl hover:bg-red-500/10 text-red-400 transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*,application/pdf"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
};

export default InvoiceFileUpload;
