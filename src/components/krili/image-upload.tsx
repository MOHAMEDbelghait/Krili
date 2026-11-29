"use client";

import * as React from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/hooks/use-language";
import {
  uploadUserImage,
  validateImageFile,
  pathFromPublicUrl,
  LISTING_IMAGE_MAX_BYTES,
  AVATAR_MAX_BYTES,
  type ImageBucket,
} from "@/lib/supabase/storage";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  bucket: ImageBucket;
  /** Displayed in the format hint, e.g. 5 or 2. */
  maxSizeMB: number;
  /** Current image URL (null = none). */
  value: string | null;
  /**
   * Called after a successful upload (url = new public URL) or removal
   * (url = null). `replacedPath` is the storage object path of the
   * previous image — the caller decides when to delete it (e.g. only
   * after the DB write succeeds).
   */
  onChange: (url: string | null, replacedPath?: string | null) => void;
  /** "card" = landscape preview (listings), "avatar" = circle. */
  shape?: "card" | "avatar";
  disabled?: boolean;
  className?: string;
}

/**
 * Single-image upload field backed by Supabase Storage.
 * Validates type/size client-side, uploads on selection, and removes
 * the stored object when the image is cleared or replaced.
 */
export function ImageUpload({
  bucket,
  maxSizeMB,
  value,
  onChange,
  shape = "card",
  disabled,
  className,
}: ImageUploadProps) {
  const { tx } = useLanguage();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [fileName, setFileName] = React.useState<string | null>(null);

  const maxBytes = bucket === "avatars" ? AVATAR_MAX_BYTES : LISTING_IMAGE_MAX_BYTES;

  const handleFile = async (file: File) => {
    setError(null);
    const invalid = validateImageFile(file, maxBytes);
    if (invalid === "type") {
      setError(tx("upload.invalidType"));
      return;
    }
    if (invalid === "size") {
      setError(tx("upload.fileTooLarge"));
      return;
    }

    setUploading(true);
    try {
      const uploaded = await uploadUserImage(bucket, file);
      const replacedPath = value ? pathFromPublicUrl(value, bucket) : null;
      setFileName(file.name);
      onChange(uploaded.url, replacedPath);
    } catch {
      setError(tx("upload.failed"));
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleRemove = () => {
    setError(null);
    const path = value ? pathFromPublicUrl(value, bucket) : null;
    setFileName(null);
    onChange(null, path);
  };

  const isAvatar = shape === "avatar";

  return (
    <div className={cn("space-y-2", className)}>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
        }}
      />

      {value ? (
        <div
          className={cn(
            "relative overflow-hidden border border-border bg-surface-soft",
            isAvatar
              ? "h-24 w-24 rounded-full"
              : "aspect-[4/3] w-full rounded-lg"
          )}
        >
          <img
            src={value}
            alt=""
            className="h-full w-full object-cover"
            decoding="async"
          />
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/60">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled || uploading}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-2 border border-dashed border-border bg-surface-soft text-text-muted transition-colors hover:border-primary/50 hover:text-primary disabled:opacity-60",
            isAvatar
              ? "h-24 w-24 rounded-full"
              : "aspect-[4/3] rounded-lg py-6"
          )}
        >
          {uploading ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <ImagePlus className={isAvatar ? "h-6 w-6" : "h-8 w-8"} />
          )}
          <span className="text-xs font-medium">
            {uploading ? tx("loading") : tx("upload.chooseImage")}
          </span>
        </button>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || uploading}
          onClick={() => inputRef.current?.click()}
        >
          {value ? tx("upload.replace") : tx("upload.chooseImage")}
        </Button>
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled || uploading}
            onClick={handleRemove}
            className="text-error hover:text-error"
          >
            <Trash2 className="me-1.5 h-3.5 w-3.5" />
            {tx("common.remove")}
          </Button>
        )}
        {fileName && (
          <span className="text-caption text-text-muted truncate max-w-full">
            {fileName}
          </span>
        )}
      </div>

      <p className="text-caption text-text-muted">
        JPEG, PNG or WebP · {tx("upload.maxSize")} {maxSizeMB} MB
      </p>

      {error && (
        <p className="text-sm text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
