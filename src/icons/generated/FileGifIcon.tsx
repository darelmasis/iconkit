import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileGifIconLight as FileGifIconLightClassic, FileGifIconRegular as FileGifIconRegularClassic, FileGifIconSolid as FileGifIconSolidClassic, FileGifIconThin as FileGifIconThinClassic } from "../static/classic/f.js";
import { FileGifIconDefault as FileGifIconDefaultDuotone, FileGifIconLight as FileGifIconLightDuotone, FileGifIconRegular as FileGifIconRegularDuotone, FileGifIconThin as FileGifIconThinDuotone } from "../static/duotone/f.js";
import { FileGifIconLight as FileGifIconLightSharp, FileGifIconRegular as FileGifIconRegularSharp, FileGifIconSolid as FileGifIconSolidSharp, FileGifIconThin as FileGifIconThinSharp } from "../static/sharp/f.js";
import { FileGifIconLight as FileGifIconLightSharpDuotone, FileGifIconRegular as FileGifIconRegularSharpDuotone, FileGifIconSolid as FileGifIconSolidSharpDuotone, FileGifIconThin as FileGifIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileGifIconLightClassic,
    "regular": FileGifIconRegularClassic,
    "solid": FileGifIconSolidClassic,
    "thin": FileGifIconThinClassic,
  },
  "duotone": {
    "default": FileGifIconDefaultDuotone,
    "light": FileGifIconLightDuotone,
    "regular": FileGifIconRegularDuotone,
    "thin": FileGifIconThinDuotone,
  },
  "sharp": {
    "light": FileGifIconLightSharp,
    "regular": FileGifIconRegularSharp,
    "solid": FileGifIconSolidSharp,
    "thin": FileGifIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileGifIconLightSharpDuotone,
    "regular": FileGifIconRegularSharpDuotone,
    "solid": FileGifIconSolidSharpDuotone,
    "thin": FileGifIconThinSharpDuotone,
  },
};

export const FileGifIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
