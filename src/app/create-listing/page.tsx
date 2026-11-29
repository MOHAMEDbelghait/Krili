"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/hooks/use-language";
import { useAuthUser } from "@/lib/hooks/use-auth-user";
import { useCategories } from "@/lib/hooks/use-categories";
import { createListing } from "@/lib/supabase/mutations";
import {
  LISTING_IMAGES_BUCKET,
  deleteUserImage,
  pathFromPublicUrl,
} from "@/lib/supabase/storage";
import { ImageUpload } from "@/components/krili/image-upload";
import { toast } from "@/components/ui/toast";

const MAX_TITLE = 120;

export default function CreateListingPage() {
  const { tx, locale } = useLanguage();
  const router = useRouter();
  const { user, loading: authLoading } = useAuthUser();
  const { categories, loading: categoriesLoading, error: categoriesError } =
    useCategories();

  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [categoryId, setCategoryId] = React.useState("");
  const [city, setCity] = React.useState("");
  const [dailyPrice, setDailyPrice] = React.useState("");
  const [imageUrl, setImageUrl] = React.useState<string | null>(null);

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);

  // Unauthenticated visitors go to login with the intended destination.
  React.useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login?next=/create-listing");
    }
  }, [authLoading, user, router]);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!title.trim()) next.title = tx("common.required");
    else if (title.trim().length > MAX_TITLE) next.title = tx("common.tooShort");
    if (!description.trim()) next.description = tx("common.required");
    if (!categoryId) next.category = tx("common.required");
    if (!city.trim()) next.city = tx("common.required");
    const price = parseFloat(dailyPrice);
    if (!dailyPrice || isNaN(price) || !isFinite(price) || price <= 0) {
      next.price = tx("common.invalidPrice");
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !user) return;
    if (!validate()) return;

    setSubmitting(true);
    try {
      const { data, error } = await createListing({
        title: title.trim(),
        description: description.trim(),
        categoryId,
        city: city.trim(),
        dailyPrice: parseFloat(dailyPrice),
        imageUrl: imageUrl || null,
      });

      if (error || !data) {
        // Don't leave an orphaned upload behind when listing creation fails.
        const uploadedPath = imageUrl
          ? pathFromPublicUrl(imageUrl, LISTING_IMAGES_BUCKET)
          : null;
        if (uploadedPath) void deleteUserImage(LISTING_IMAGES_BUCKET, uploadedPath);
        toast(error?.message || tx("common.createFailed"));
        return;
      }

      toast(tx("common.listingCreated"));
      router.push(`/explore/${data.id}`);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const shell = (children: React.ReactNode) => (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />
      {children}
      <Footer />
    </div>
  );

  if (authLoading || !user) {
    return shell(
      <section className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md p-8 text-center">
          <p className="text-text-secondary text-sm">{tx("loading")}</p>
        </Card>
      </section>
    );
  }

  return shell(
    <section className="flex-1 flex items-start justify-center px-4 py-12">
      <Card className="w-full max-w-2xl p-8">
        <h1 className="text-heading-2 font-semibold text-text-primary mb-1">
          {tx("createListing.title")}
        </h1>
        <p className="text-text-secondary text-sm mb-8">
          {tx("createListing.subhead")}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="space-y-2">
            <label htmlFor="title" className="text-label font-semibold text-text-primary block">
              {tx("createListing.step1")}
            </label>
            <Input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={MAX_TITLE}
              required
            />
            {errors.title && (
              <p className="text-sm text-error" role="alert">{errors.title}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-label font-semibold text-text-primary block">
              {tx("createListing.step2")}
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              required
            />
            {errors.description && (
              <p className="text-sm text-error" role="alert">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="category" className="text-label font-semibold text-text-primary block">
                {tx("createListing.step3")}
              </label>
              <Select
                value={categoryId}
                onValueChange={setCategoryId}
                disabled={categoriesLoading}
                required
              >
                <SelectTrigger id="category" aria-label={tx("createListing.step3")}>
                  <SelectValue
                    placeholder={
                      categoriesLoading ? tx("loading") : tx("category")
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.label[locale] ?? cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {categoriesError && (
                <p className="text-sm text-error" role="alert">{tx("error")}</p>
              )}
              {errors.category && (
                <p className="text-sm text-error" role="alert">{errors.category}</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="city" className="text-label font-semibold text-text-primary block">
                {tx("createListing.step6")}
              </label>
              <Input
                id="city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
              {errors.city && (
                <p className="text-sm text-error" role="alert">{errors.city}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-label font-semibold text-text-primary block">
                {tx("common.dailyPrice")}{" "}
                <span className="text-text-muted font-normal">
                  DZD {tx("perDay")}
                </span>
              </span>
              <Input
                id="daily-price"
                type="number"
                min="1"
                step="0.01"
                value={dailyPrice}
                onChange={(e) => setDailyPrice(e.target.value)}
                required
              />
              {errors.price && (
                <p className="text-sm text-error" role="alert">{errors.price}</p>
              )}
            </div>

            <div className="space-y-2">
              <span className="text-label font-semibold text-text-primary block">
                {tx("common.image")}{" "}
                <span className="text-text-muted font-normal">
                  ({tx("common.optional")})
                </span>
              </span>
              <ImageUpload
                bucket={LISTING_IMAGES_BUCKET}
                maxSizeMB={5}
                value={imageUrl}
                onChange={(url, replacedPath) => {
                  // No DB row references the image yet — safe to drop
                  // the previously uploaded object immediately.
                  if (replacedPath) {
                    void deleteUserImage(LISTING_IMAGES_BUCKET, replacedPath);
                  }
                  setImageUrl(url);
                }}
              />
            </div>
          </div>

          <div className="pt-2">
            <Button type="submit" className="w-full" disabled={submitting || categoriesLoading}>
              {submitting ? tx("loading") : tx("createListing.publish")}
            </Button>
          </div>
        </form>
      </Card>
    </section>
  );
}
