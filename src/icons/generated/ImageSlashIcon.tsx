import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageSlashIconLight as ImageSlashIconLightClassic, ImageSlashIconRegular as ImageSlashIconRegularClassic, ImageSlashIconSolid as ImageSlashIconSolidClassic, ImageSlashIconThin as ImageSlashIconThinClassic } from "../static/classic/i.js";
import { ImageSlashIconDefault as ImageSlashIconDefaultDuotone, ImageSlashIconLight as ImageSlashIconLightDuotone, ImageSlashIconRegular as ImageSlashIconRegularDuotone, ImageSlashIconThin as ImageSlashIconThinDuotone } from "../static/duotone/i.js";
import { ImageSlashIconLight as ImageSlashIconLightSharp, ImageSlashIconRegular as ImageSlashIconRegularSharp, ImageSlashIconSolid as ImageSlashIconSolidSharp, ImageSlashIconThin as ImageSlashIconThinSharp } from "../static/sharp/i.js";
import { ImageSlashIconLight as ImageSlashIconLightSharpDuotone, ImageSlashIconRegular as ImageSlashIconRegularSharpDuotone, ImageSlashIconSolid as ImageSlashIconSolidSharpDuotone, ImageSlashIconThin as ImageSlashIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageSlashIconLightClassic,
    "regular": ImageSlashIconRegularClassic,
    "solid": ImageSlashIconSolidClassic,
    "thin": ImageSlashIconThinClassic,
  },
  "duotone": {
    "default": ImageSlashIconDefaultDuotone,
    "light": ImageSlashIconLightDuotone,
    "regular": ImageSlashIconRegularDuotone,
    "thin": ImageSlashIconThinDuotone,
  },
  "sharp": {
    "light": ImageSlashIconLightSharp,
    "regular": ImageSlashIconRegularSharp,
    "solid": ImageSlashIconSolidSharp,
    "thin": ImageSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageSlashIconLightSharpDuotone,
    "regular": ImageSlashIconRegularSharpDuotone,
    "solid": ImageSlashIconSolidSharpDuotone,
    "thin": ImageSlashIconThinSharpDuotone,
  },
};

export const ImageSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
