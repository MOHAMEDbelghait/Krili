/**
 * Krili — Supabase Storage helpers.
 *
 * Two public buckets are used:
 *   - "listing-images"  (max 5 MB, jpeg/png/webp)
 *   - "avatars"         (max 2 MB, jpeg/png/webp)
 *
 * Object paths are always `<auth-user-id>/<unique-name>.<ext>` so the
 * storage RLS policies (bucket + first folder = auth.uid()) can enforce
 * per-user ownership. The service-role key is never used here.
 */

import { createClient } from "./client";

export const LISTING_IMAGES_BUCKET = "listing-images";
export const AVATARS_BUCKET = "avatars";

export const LISTING_IMAGE_MAX_BYTES = 5 * 1024 * 1024;
export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export type ImageBucket = typeof LISTING_IMAGES_BUCKET | typeof AVATARS_BUCKET;

export interface UploadedImage {
  /** Public URL safe to store in image_url / avatar_url. */
  url: string;
  /** Storage object path — needed to delete the object later. */
  path: string;
}

export function validateImageFile(
  file: File,
  maxBytes: number
): "type" | "size" | null {
  if (!ALLOWED_TYPES.has(file.type)) return "type";
  if (file.size > maxBytes) return "size";
  return null;
}

function extensionFor(file: File): string {
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  return "jpg";
}

/**
 * Upload an image into the user's own folder of the given bucket and
 * return its public URL + object path. Throws on failure.
 */
export async function uploadUserImage(
  bucket: ImageBucket,
  file: File
): Promise<UploadedImage> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const maxBytes =
    bucket === AVATARS_BUCKET ? AVATAR_MAX_BYTES : LISTING_IMAGE_MAX_BYTES;
  const invalid = validateImageFile(file, maxBytes);
  if (invalid === "type") throw new Error("invalidType");
  if (invalid === "size") throw new Error("fileTooLarge");

  const path = `${user.id}/${crypto.randomUUID()}.${extensionFor(file)}`;
  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(path);

  return { url: publicUrl, path };
}

/** Extract the object path from a Supabase public URL, if it is one. */
export function pathFromPublicUrl(
  url: string,
  bucket: ImageBucket
): string | null {
  const marker = `/object/public/${bucket}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  const path = url.slice(idx + marker.length).split("?")[0];
  return path || null;
}

/** Best-effort delete; ignores "not found" so callers can fire-and-forget. */
export async function deleteUserImage(
  bucket: ImageBucket,
  path: string
): Promise<void> {
  const supabase = createClient();
  await supabase.storage.from(bucket).remove([path]);
}
