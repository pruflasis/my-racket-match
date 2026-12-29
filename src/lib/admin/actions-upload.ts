"use server";

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { createClient } from "@/lib/supabase/server";
import { requireAdminSession } from "./actions-auth";

const SUPABASE_BUCKET_NAME = "gear-images";
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
];

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

/**
 * Upload an image file to Cloudflare R2 (or fallback to Supabase Storage)
 */
export async function uploadGearImage(formData: FormData): Promise<UploadResult> {
  try {
    await requireAdminSession();

    const file = formData.get("file") as File | null;
    if (!file) {
      return { success: false, error: "No file provided for upload" };
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return {
        success: false,
        error: "File size exceeds 5MB limit. Please optimize the image.",
      };
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return {
        success: false,
        error: "Invalid file format. Supported formats: WebP, PNG, JPEG, AVIF, SVG.",
      };
    }

    // Determine category / folder prefix (default: "gear")
    const folderInput = formData.get("folder");
    const folder =
      typeof folderInput === "string" && folderInput.trim()
        ? folderInput.trim().replace(/[^a-zA-Z0-9_-]/g, "_")
        : "gear";

    // Sanitize filename & create unique key
    const extension = file.name.split(".").pop() || "webp";
    const cleanBaseName = file.name
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .toLowerCase();
    const fileName = `${Date.now()}_${cleanBaseName}.${extension}`;
    const key = `${folder}/${fileName}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Check Cloudflare R2 Environment Variables
    const r2AccessKeyId = process.env.R2_ACCESS_KEY_ID;
    const r2SecretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
    const r2Endpoint = process.env.R2_ENDPOINT;
    const r2BucketName = process.env.R2_BUCKET_NAME;
    const r2PublicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL;

    const hasR2Config = Boolean(
      r2AccessKeyId &&
        r2SecretAccessKey &&
        r2Endpoint &&
        r2BucketName &&
        r2PublicUrl
    );

    if (hasR2Config) {
      const s3Client = new S3Client({
        region: "auto",
        endpoint: r2Endpoint,
        credentials: {
          accessKeyId: r2AccessKeyId!,
          secretAccessKey: r2SecretAccessKey!,
        },
      });

      await s3Client.send(
        new PutObjectCommand({
          Bucket: r2BucketName!,
          Key: key,
          Body: buffer,
          ContentType: file.type,
        })
      );

      const publicBaseUrl = r2PublicUrl!.replace(/\/+$/, "");
      return {
        success: true,
        url: `${publicBaseUrl}/${key}`,
      };
    }

    // Fallback: Supabase Storage
    const supabase = await createClient();
    const fallbackPath = `uploads/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(SUPABASE_BUCKET_NAME)
      .upload(fallbackPath, buffer, {
        contentType: file.type,
        upsert: true,
      });

    if (uploadError) {
      return {
        success: false,
        error: `Storage upload error: ${uploadError.message}`,
      };
    }

    const { data: publicUrlData } = supabase.storage
      .from(SUPABASE_BUCKET_NAME)
      .getPublicUrl(fallbackPath);

    return {
      success: true,
      url: publicUrlData.publicUrl,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to upload image",
    };
  }
}

