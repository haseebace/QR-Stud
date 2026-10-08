import Image from "next/image";
import barcode from "@/icons/Barcode_and_QR_generator_icon_2K_20261008155933.jpg";
import guides from "@/icons/Guidebook_with_QR_code_bookmark_2K_20261008160033.jpg";
import privacy from "@/icons/Private_browser_shield_icon_2K_20261008155947.jpg";
import batch from "@/icons/QR_code_batch_generator_icon_2K_20261008155915.jpg";
import printSize from "@/icons/QR_tile_and_measurement_guide_2K_20261008155842.jpg";
import correction from "@/icons/Shield_protecting_QR_tile_2K_20261008155826.jpg";
import spreadsheet from "@/icons/Spreadsheet_generating_QR_codes_…_2K_20261008155900.jpg";
import upload from "@/icons/Spreadsheet_upload_icon_design_2K_20261008155653.jpg";
import vcard from "@/icons/vCard_QR_code_icon_2K_20261008160010.jpg";

const artwork = {
  barcode, guides, privacy, batch,
  printSize, correction, spreadsheet, upload, vcard,
} as const;

export type ArtworkName = keyof typeof artwork;

interface ArtworkIconProps {
  name: ArtworkName;
  size?: 48 | 64 | 80 | 96 | 128;
  alt?: string;
  className?: string;
}

/** Decorative artwork by default; never use these illustrations as encoded QR previews. */
export function ArtworkIcon({ name, size = 80, alt = "", className = "" }: ArtworkIconProps) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-2xl bg-white ${className}`}
      style={{ width: size, height: size }}
      data-artwork={name}
    >
      <Image
        src={artwork[name]}
        alt={alt}
        width={size}
        height={size}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
