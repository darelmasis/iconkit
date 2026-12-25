import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImagePolaroidIconLight as ImagePolaroidIconLightClassic, ImagePolaroidIconRegular as ImagePolaroidIconRegularClassic, ImagePolaroidIconSolid as ImagePolaroidIconSolidClassic, ImagePolaroidIconThin as ImagePolaroidIconThinClassic } from "../static/classic/i.js";
import { ImagePolaroidIconDefault as ImagePolaroidIconDefaultDuotone, ImagePolaroidIconLight as ImagePolaroidIconLightDuotone, ImagePolaroidIconRegular as ImagePolaroidIconRegularDuotone, ImagePolaroidIconThin as ImagePolaroidIconThinDuotone } from "../static/duotone/i.js";
import { ImagePolaroidIconLight as ImagePolaroidIconLightSharp, ImagePolaroidIconRegular as ImagePolaroidIconRegularSharp, ImagePolaroidIconSolid as ImagePolaroidIconSolidSharp, ImagePolaroidIconThin as ImagePolaroidIconThinSharp } from "../static/sharp/i.js";
import { ImagePolaroidIconLight as ImagePolaroidIconLightSharpDuotone, ImagePolaroidIconRegular as ImagePolaroidIconRegularSharpDuotone, ImagePolaroidIconSolid as ImagePolaroidIconSolidSharpDuotone, ImagePolaroidIconThin as ImagePolaroidIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImagePolaroidIconLightClassic,
    "regular": ImagePolaroidIconRegularClassic,
    "solid": ImagePolaroidIconSolidClassic,
    "thin": ImagePolaroidIconThinClassic,
  },
  "duotone": {
    "default": ImagePolaroidIconDefaultDuotone,
    "light": ImagePolaroidIconLightDuotone,
    "regular": ImagePolaroidIconRegularDuotone,
    "thin": ImagePolaroidIconThinDuotone,
  },
  "sharp": {
    "light": ImagePolaroidIconLightSharp,
    "regular": ImagePolaroidIconRegularSharp,
    "solid": ImagePolaroidIconSolidSharp,
    "thin": ImagePolaroidIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImagePolaroidIconLightSharpDuotone,
    "regular": ImagePolaroidIconRegularSharpDuotone,
    "solid": ImagePolaroidIconSolidSharpDuotone,
    "thin": ImagePolaroidIconThinSharpDuotone,
  },
};

export const ImagePolaroidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
