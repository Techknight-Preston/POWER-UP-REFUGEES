import { useRef, useState } from "react";
import { FileUp, Loader2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/lib/store";

const ALLOWED = ["application/pdf", "image/jpeg", "image/png"];
const MAX_BYTES = 10 * 1024 * 1024;

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function CredentialUploader() {
  const { addCredential, updateCredential } = useApp();
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});
  const [fields, setFields] = useState({ qualification: "", institution: "", country: "", year: "" });

  const set = (key) => (event) => {
    setFields((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  function acceptFile(nextFile) {
    if (!nextFile) return;
    if (!ALLOWED.includes(nextFile.type)) {
      toast.error("Only PDF, JPG or PNG files are accepted.");
      return;
    }
    if (nextFile.size > MAX_BYTES) {
      toast.error("Please keep documents under 10 MB.");
      return;
    }
    setFile(nextFile);
    setErrors((prev) => ({ ...prev, file: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!fields.qualification.trim()) next.qualification = "Name the qualification or certificate.";
    if (!fields.institution.trim()) next.institution = "Who issued it?";
    if (!/^\d{4}$/.test(fields.year)) next.year = "Use a four-digit year.";
    if (!file) next.file = "Attach a PDF, JPG or PNG of the document.";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    setBusy(true);
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "pdf";
    const credential = addCredential({
      qualification: fields.qualification.trim(),
      institution: fields.institution.trim(),
      country: fields.country.trim() || "Not stated",
      year: fields.year,
      fileName: file.name,
      fileType: extension,
      fileSize: formatSize(file.size),
    });

    setFields({ qualification: "", institution: "", country: "", year: "" });
    setFile(null);
    setErrors({});
    setBusy(false);
    toast.success("Document submitted. A reviewer will open it shortly.");

    window.setTimeout(() => {
      updateCredential(credential.id, { status: "in_review" });
      toast.message("Review started", {
        description: "Simulated: your document moved into the review queue.",
      });
    }, 4000);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
    >
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-electric/12 text-blue-300">
          <FileUp className="h-4 w-4" />
        </span>
        <div>
          <h2 className="font-display text-base font-bold text-white">Submit a credential</h2>
          <p className="text-xs text-slate-500">PDF, JPG or PNG · up to 10 MB</p>
        </div>
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          acceptFile(event.dataTransfer.files?.[0]);
        }}
        className={`mt-4 rounded-xl border border-dashed p-5 text-center transition-colors ${
          dragging
            ? "border-electric bg-electric/10"
            : file
              ? "border-verified/40 bg-verified/[0.06]"
              : "border-white/15 bg-[#0b1322]/50"
        }`}
      >
        <UploadCloud className={`mx-auto h-6 w-6 ${file ? "text-emerald-300" : "text-slate-500"}`} />
        {file ? (
          <>
            <p className="mt-2 truncate text-sm font-semibold text-white">{file.name}</p>
            <p className="text-xs text-slate-400">{formatSize(file.size)} · ready to submit</p>
            <button
              type="button"
              onClick={() => setFile(null)}
              className="mt-2 text-[0.7rem] font-semibold text-slate-400 underline hover:text-white"
            >
              Remove file
            </button>
          </>
        ) : (
          <>
            <p className="mt-2 text-sm text-slate-300">Drag a document here, or choose a file</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => inputRef.current?.click()}
              className="mt-3 rounded-lg border-white/15 bg-white/[0.03] text-xs text-white hover:bg-white/[0.08] hover:text-white"
            >
              Choose file
            </Button>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          className="hidden"
          onChange={(event) => acceptFile(event.target.files?.[0])}
        />
      </div>
      {errors.file ? <p className="mt-1.5 text-[0.7rem] text-red-300">{errors.file}</p> : null}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Qualification or certificate" error={errors.qualification} className="sm:col-span-2">
          <Input value={fields.qualification} onChange={set("qualification")} placeholder="BSc Nursing" />
        </Field>
        <Field label="Institution" error={errors.institution}>
          <Input value={fields.institution} onChange={set("institution")} placeholder="University of Aleppo" />
        </Field>
        <Field label="Country">
          <Input value={fields.country} onChange={set("country")} placeholder="Syria" />
        </Field>
        <Field label="Year awarded" error={errors.year}>
          <Input value={fields.year} onChange={set("year")} placeholder="2013" inputMode="numeric" maxLength={4} />
        </Field>
      </div>

      <Button type="submit" className="mt-4 w-full rounded-xl shadow-glow" disabled={busy}>
        {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        Submit for review
      </Button>
      <p className="mt-2 text-center text-[0.65rem] text-slate-500">
        Files stay in this browser. Nothing is uploaded to a server.
      </p>
    </form>
  );
}

function Field({ label, error, children, className = "" }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <Label className="text-xs font-medium text-slate-300">{label}</Label>
      {children}
      {error ? <p className="text-[0.7rem] text-red-300">{error}</p> : null}
    </div>
  );
}