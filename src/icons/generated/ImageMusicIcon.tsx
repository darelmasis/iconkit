import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageMusicIconLight as ImageMusicIconLightClassic, ImageMusicIconRegular as ImageMusicIconRegularClassic, ImageMusicIconSolid as ImageMusicIconSolidClassic, ImageMusicIconThin as ImageMusicIconThinClassic } from "../static/classic/i.js";
import { ImageMusicIconDefault as ImageMusicIconDefaultDuotone, ImageMusicIconLight as ImageMusicIconLightDuotone, ImageMusicIconRegular as ImageMusicIconRegularDuotone, ImageMusicIconThin as ImageMusicIconThinDuotone } from "../static/duotone/i.js";
import { ImageMusicIconLight as ImageMusicIconLightSharp, ImageMusicIconRegular as ImageMusicIconRegularSharp, ImageMusicIconSolid as ImageMusicIconSolidSharp, ImageMusicIconThin as ImageMusicIconThinSharp } from "../static/sharp/i.js";
import { ImageMusicIconLight as ImageMusicIconLightSharpDuotone, ImageMusicIconRegular as ImageMusicIconRegularSharpDuotone, ImageMusicIconSolid as ImageMusicIconSolidSharpDuotone, ImageMusicIconThin as ImageMusicIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageMusicIconLightClassic,
    "regular": ImageMusicIconRegularClassic,
    "solid": ImageMusicIconSolidClassic,
    "thin": ImageMusicIconThinClassic,
  },
  "duotone": {
    "default": ImageMusicIconDefaultDuotone,
    "light": ImageMusicIconLightDuotone,
    "regular": ImageMusicIconRegularDuotone,
    "thin": ImageMusicIconThinDuotone,
  },
  "sharp": {
    "light": ImageMusicIconLightSharp,
    "regular": ImageMusicIconRegularSharp,
    "solid": ImageMusicIconSolidSharp,
    "thin": ImageMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageMusicIconLightSharpDuotone,
    "regular": ImageMusicIconRegularSharpDuotone,
    "solid": ImageMusicIconSolidSharpDuotone,
    "thin": ImageMusicIconThinSharpDuotone,
  },
};

export const ImageMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
