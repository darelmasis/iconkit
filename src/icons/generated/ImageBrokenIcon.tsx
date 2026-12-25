import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageBrokenIconLight as ImageBrokenIconLightClassic, ImageBrokenIconRegular as ImageBrokenIconRegularClassic, ImageBrokenIconSolid as ImageBrokenIconSolidClassic, ImageBrokenIconThin as ImageBrokenIconThinClassic } from "../static/classic/i.js";
import { ImageBrokenIconDefault as ImageBrokenIconDefaultDuotone, ImageBrokenIconLight as ImageBrokenIconLightDuotone, ImageBrokenIconRegular as ImageBrokenIconRegularDuotone, ImageBrokenIconThin as ImageBrokenIconThinDuotone } from "../static/duotone/i.js";
import { ImageBrokenIconLight as ImageBrokenIconLightSharp, ImageBrokenIconRegular as ImageBrokenIconRegularSharp, ImageBrokenIconSolid as ImageBrokenIconSolidSharp, ImageBrokenIconThin as ImageBrokenIconThinSharp } from "../static/sharp/i.js";
import { ImageBrokenIconLight as ImageBrokenIconLightSharpDuotone, ImageBrokenIconRegular as ImageBrokenIconRegularSharpDuotone, ImageBrokenIconSolid as ImageBrokenIconSolidSharpDuotone, ImageBrokenIconThin as ImageBrokenIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageBrokenIconLightClassic,
    "regular": ImageBrokenIconRegularClassic,
    "solid": ImageBrokenIconSolidClassic,
    "thin": ImageBrokenIconThinClassic,
  },
  "duotone": {
    "default": ImageBrokenIconDefaultDuotone,
    "light": ImageBrokenIconLightDuotone,
    "regular": ImageBrokenIconRegularDuotone,
    "thin": ImageBrokenIconThinDuotone,
  },
  "sharp": {
    "light": ImageBrokenIconLightSharp,
    "regular": ImageBrokenIconRegularSharp,
    "solid": ImageBrokenIconSolidSharp,
    "thin": ImageBrokenIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageBrokenIconLightSharpDuotone,
    "regular": ImageBrokenIconRegularSharpDuotone,
    "solid": ImageBrokenIconSolidSharpDuotone,
    "thin": ImageBrokenIconThinSharpDuotone,
  },
};

export const ImageBrokenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
