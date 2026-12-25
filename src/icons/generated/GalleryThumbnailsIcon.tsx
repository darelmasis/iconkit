import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GalleryThumbnailsIconLight as GalleryThumbnailsIconLightClassic, GalleryThumbnailsIconRegular as GalleryThumbnailsIconRegularClassic, GalleryThumbnailsIconSolid as GalleryThumbnailsIconSolidClassic, GalleryThumbnailsIconThin as GalleryThumbnailsIconThinClassic } from "../static/classic/g.js";
import { GalleryThumbnailsIconDefault as GalleryThumbnailsIconDefaultDuotone, GalleryThumbnailsIconLight as GalleryThumbnailsIconLightDuotone, GalleryThumbnailsIconRegular as GalleryThumbnailsIconRegularDuotone, GalleryThumbnailsIconThin as GalleryThumbnailsIconThinDuotone } from "../static/duotone/g.js";
import { GalleryThumbnailsIconLight as GalleryThumbnailsIconLightSharp, GalleryThumbnailsIconRegular as GalleryThumbnailsIconRegularSharp, GalleryThumbnailsIconSolid as GalleryThumbnailsIconSolidSharp, GalleryThumbnailsIconThin as GalleryThumbnailsIconThinSharp } from "../static/sharp/g.js";
import { GalleryThumbnailsIconLight as GalleryThumbnailsIconLightSharpDuotone, GalleryThumbnailsIconRegular as GalleryThumbnailsIconRegularSharpDuotone, GalleryThumbnailsIconSolid as GalleryThumbnailsIconSolidSharpDuotone, GalleryThumbnailsIconThin as GalleryThumbnailsIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GalleryThumbnailsIconLightClassic,
    "regular": GalleryThumbnailsIconRegularClassic,
    "solid": GalleryThumbnailsIconSolidClassic,
    "thin": GalleryThumbnailsIconThinClassic,
  },
  "duotone": {
    "default": GalleryThumbnailsIconDefaultDuotone,
    "light": GalleryThumbnailsIconLightDuotone,
    "regular": GalleryThumbnailsIconRegularDuotone,
    "thin": GalleryThumbnailsIconThinDuotone,
  },
  "sharp": {
    "light": GalleryThumbnailsIconLightSharp,
    "regular": GalleryThumbnailsIconRegularSharp,
    "solid": GalleryThumbnailsIconSolidSharp,
    "thin": GalleryThumbnailsIconThinSharp,
  },
  "sharp-duotone": {
    "light": GalleryThumbnailsIconLightSharpDuotone,
    "regular": GalleryThumbnailsIconRegularSharpDuotone,
    "solid": GalleryThumbnailsIconSolidSharpDuotone,
    "thin": GalleryThumbnailsIconThinSharpDuotone,
  },
};

export const GalleryThumbnailsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
