import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageStackIconLight as ImageStackIconLightClassic, ImageStackIconRegular as ImageStackIconRegularClassic, ImageStackIconSolid as ImageStackIconSolidClassic, ImageStackIconThin as ImageStackIconThinClassic } from "../static/classic/i.js";
import { ImageStackIconDefault as ImageStackIconDefaultDuotone, ImageStackIconLight as ImageStackIconLightDuotone, ImageStackIconRegular as ImageStackIconRegularDuotone, ImageStackIconThin as ImageStackIconThinDuotone } from "../static/duotone/i.js";
import { ImageStackIconLight as ImageStackIconLightSharp, ImageStackIconRegular as ImageStackIconRegularSharp, ImageStackIconSolid as ImageStackIconSolidSharp, ImageStackIconThin as ImageStackIconThinSharp } from "../static/sharp/i.js";
import { ImageStackIconLight as ImageStackIconLightSharpDuotone, ImageStackIconRegular as ImageStackIconRegularSharpDuotone, ImageStackIconSolid as ImageStackIconSolidSharpDuotone, ImageStackIconThin as ImageStackIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageStackIconLightClassic,
    "regular": ImageStackIconRegularClassic,
    "solid": ImageStackIconSolidClassic,
    "thin": ImageStackIconThinClassic,
  },
  "duotone": {
    "default": ImageStackIconDefaultDuotone,
    "light": ImageStackIconLightDuotone,
    "regular": ImageStackIconRegularDuotone,
    "thin": ImageStackIconThinDuotone,
  },
  "sharp": {
    "light": ImageStackIconLightSharp,
    "regular": ImageStackIconRegularSharp,
    "solid": ImageStackIconSolidSharp,
    "thin": ImageStackIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageStackIconLightSharpDuotone,
    "regular": ImageStackIconRegularSharpDuotone,
    "solid": ImageStackIconSolidSharpDuotone,
    "thin": ImageStackIconThinSharpDuotone,
  },
};

export const ImageStackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
