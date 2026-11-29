"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar } from "@/components/ui/avatar";
import { ImageUpload } from "@/components/krili/image-upload";
import { useLanguage } from "@/lib/hooks/use-language";
import { useMyProfile } from "@/lib/hooks/use-my-profile";
import { updateMyAvatar } from "@/lib/supabase/mutations";
import {
  AVATARS_BUCKET,
  deleteUserImage,
} from "@/lib/supabase/storage";
import { toast } from "@/components/ui/toast";

interface AvatarDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Minimal profile-photo manager: upload / replace / remove the signed-in
 * user's avatar. Persists immediately to profiles.avatar_url (RLS limits
 * the update to the user's own row).
 */
export function AvatarDialog({ open, onOpenChange }: AvatarDialogProps) {
  const { tx } = useLanguage();
  const { profile, refresh } = useMyProfile();
  const [avatarUrl, setAvatarUrl] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  // Reset the editable value whenever the dialog opens or the stored
  // avatar changes — adjust-state-during-render, keyed on both.
  const syncKey = `${open}:${profile?.avatarUrl ?? ""}`;
  const [prevSyncKey, setPrevSyncKey] = React.useState(syncKey);
  if (prevSyncKey !== syncKey) {
    setPrevSyncKey(syncKey);
    if (open) setAvatarUrl(profile?.avatarUrl ?? null);
  }

  const displayName = profile?.fullName || tx("nav.profile");

  const handleChange = async (
    url: string | null,
    replacedPath?: string | null
  ) => {
    const previous = avatarUrl;
    setAvatarUrl(url); // optimistic — the navbar updates on refresh
    setSaving(true);
    try {
      // DB write first (new URL or NULL), old object deleted only
      // after it succeeds — never leaves avatar_url pointing at a
      // deleted file.
      const { error } = await updateMyAvatar(url);
      if (error) {
        setAvatarUrl(previous);
        toast(error.message || tx("upload.failed"));
        return;
      }
      if (replacedPath) {
        void deleteUserImage(AVATARS_BUCKET, replacedPath);
      }
      await refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{tx("common.profilePhoto")}</DialogTitle>
          <DialogDescription>{displayName}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4 py-2">
          <Avatar
            src={avatarUrl}
            fallback={displayName.charAt(0).toUpperCase()}
            size="xl"
            className={saving ? "opacity-60" : undefined}
          />
          <ImageUpload
            bucket={AVATARS_BUCKET}
            maxSizeMB={2}
            value={avatarUrl}
            onChange={(url) => void handleChange(url)}
            shape="avatar"
            disabled={saving}
            className="w-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
