import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageUserIconLight as ImageUserIconLightClassic, ImageUserIconRegular as ImageUserIconRegularClassic, ImageUserIconSolid as ImageUserIconSolidClassic, ImageUserIconThin as ImageUserIconThinClassic } from "../static/classic/i.js";
import { ImageUserIconDefault as ImageUserIconDefaultDuotone, ImageUserIconLight as ImageUserIconLightDuotone, ImageUserIconRegular as ImageUserIconRegularDuotone, ImageUserIconThin as ImageUserIconThinDuotone } from "../static/duotone/i.js";
import { ImageUserIconLight as ImageUserIconLightSharp, ImageUserIconRegular as ImageUserIconRegularSharp, ImageUserIconSolid as ImageUserIconSolidSharp, ImageUserIconThin as ImageUserIconThinSharp } from "../static/sharp/i.js";
import { ImageUserIconLight as ImageUserIconLightSharpDuotone, ImageUserIconRegular as ImageUserIconRegularSharpDuotone, ImageUserIconSolid as ImageUserIconSolidSharpDuotone, ImageUserIconThin as ImageUserIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageUserIconLightClassic,
    "regular": ImageUserIconRegularClassic,
    "solid": ImageUserIconSolidClassic,
    "thin": ImageUserIconThinClassic,
  },
  "duotone": {
    "default": ImageUserIconDefaultDuotone,
    "light": ImageUserIconLightDuotone,
    "regular": ImageUserIconRegularDuotone,
    "thin": ImageUserIconThinDuotone,
  },
  "sharp": {
    "light": ImageUserIconLightSharp,
    "regular": ImageUserIconRegularSharp,
    "solid": ImageUserIconSolidSharp,
    "thin": ImageUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageUserIconLightSharpDuotone,
    "regular": ImageUserIconRegularSharpDuotone,
    "solid": ImageUserIconSolidSharpDuotone,
    "thin": ImageUserIconThinSharpDuotone,
  },
};

export const ImageUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
