import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImagePolaroidUserIconLight as ImagePolaroidUserIconLightClassic, ImagePolaroidUserIconRegular as ImagePolaroidUserIconRegularClassic, ImagePolaroidUserIconSolid as ImagePolaroidUserIconSolidClassic, ImagePolaroidUserIconThin as ImagePolaroidUserIconThinClassic } from "../static/classic/i.js";
import { ImagePolaroidUserIconDefault as ImagePolaroidUserIconDefaultDuotone, ImagePolaroidUserIconLight as ImagePolaroidUserIconLightDuotone, ImagePolaroidUserIconRegular as ImagePolaroidUserIconRegularDuotone, ImagePolaroidUserIconThin as ImagePolaroidUserIconThinDuotone } from "../static/duotone/i.js";
import { ImagePolaroidUserIconLight as ImagePolaroidUserIconLightSharp, ImagePolaroidUserIconRegular as ImagePolaroidUserIconRegularSharp, ImagePolaroidUserIconSolid as ImagePolaroidUserIconSolidSharp, ImagePolaroidUserIconThin as ImagePolaroidUserIconThinSharp } from "../static/sharp/i.js";
import { ImagePolaroidUserIconLight as ImagePolaroidUserIconLightSharpDuotone, ImagePolaroidUserIconRegular as ImagePolaroidUserIconRegularSharpDuotone, ImagePolaroidUserIconSolid as ImagePolaroidUserIconSolidSharpDuotone, ImagePolaroidUserIconThin as ImagePolaroidUserIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImagePolaroidUserIconLightClassic,
    "regular": ImagePolaroidUserIconRegularClassic,
    "solid": ImagePolaroidUserIconSolidClassic,
    "thin": ImagePolaroidUserIconThinClassic,
  },
  "duotone": {
    "default": ImagePolaroidUserIconDefaultDuotone,
    "light": ImagePolaroidUserIconLightDuotone,
    "regular": ImagePolaroidUserIconRegularDuotone,
    "thin": ImagePolaroidUserIconThinDuotone,
  },
  "sharp": {
    "light": ImagePolaroidUserIconLightSharp,
    "regular": ImagePolaroidUserIconRegularSharp,
    "solid": ImagePolaroidUserIconSolidSharp,
    "thin": ImagePolaroidUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImagePolaroidUserIconLightSharpDuotone,
    "regular": ImagePolaroidUserIconRegularSharpDuotone,
    "solid": ImagePolaroidUserIconSolidSharpDuotone,
    "thin": ImagePolaroidUserIconThinSharpDuotone,
  },
};

export const ImagePolaroidUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
