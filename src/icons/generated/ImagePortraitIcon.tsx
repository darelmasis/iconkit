import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImagePortraitIconLight as ImagePortraitIconLightClassic, ImagePortraitIconRegular as ImagePortraitIconRegularClassic, ImagePortraitIconSolid as ImagePortraitIconSolidClassic, ImagePortraitIconThin as ImagePortraitIconThinClassic } from "../static/classic/i.js";
import { ImagePortraitIconDefault as ImagePortraitIconDefaultDuotone, ImagePortraitIconLight as ImagePortraitIconLightDuotone, ImagePortraitIconRegular as ImagePortraitIconRegularDuotone, ImagePortraitIconThin as ImagePortraitIconThinDuotone } from "../static/duotone/i.js";
import { ImagePortraitIconLight as ImagePortraitIconLightSharp, ImagePortraitIconRegular as ImagePortraitIconRegularSharp, ImagePortraitIconSolid as ImagePortraitIconSolidSharp, ImagePortraitIconThin as ImagePortraitIconThinSharp } from "../static/sharp/i.js";
import { ImagePortraitIconLight as ImagePortraitIconLightSharpDuotone, ImagePortraitIconRegular as ImagePortraitIconRegularSharpDuotone, ImagePortraitIconSolid as ImagePortraitIconSolidSharpDuotone, ImagePortraitIconThin as ImagePortraitIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImagePortraitIconLightClassic,
    "regular": ImagePortraitIconRegularClassic,
    "solid": ImagePortraitIconSolidClassic,
    "thin": ImagePortraitIconThinClassic,
  },
  "duotone": {
    "default": ImagePortraitIconDefaultDuotone,
    "light": ImagePortraitIconLightDuotone,
    "regular": ImagePortraitIconRegularDuotone,
    "thin": ImagePortraitIconThinDuotone,
  },
  "sharp": {
    "light": ImagePortraitIconLightSharp,
    "regular": ImagePortraitIconRegularSharp,
    "solid": ImagePortraitIconSolidSharp,
    "thin": ImagePortraitIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImagePortraitIconLightSharpDuotone,
    "regular": ImagePortraitIconRegularSharpDuotone,
    "solid": ImagePortraitIconSolidSharpDuotone,
    "thin": ImagePortraitIconThinSharpDuotone,
  },
};

export const ImagePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
