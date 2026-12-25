import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageCircleXmarkIconLight as ImageCircleXmarkIconLightClassic, ImageCircleXmarkIconRegular as ImageCircleXmarkIconRegularClassic, ImageCircleXmarkIconSolid as ImageCircleXmarkIconSolidClassic, ImageCircleXmarkIconThin as ImageCircleXmarkIconThinClassic } from "../static/classic/i.js";
import { ImageCircleXmarkIconDefault as ImageCircleXmarkIconDefaultDuotone, ImageCircleXmarkIconLight as ImageCircleXmarkIconLightDuotone, ImageCircleXmarkIconRegular as ImageCircleXmarkIconRegularDuotone, ImageCircleXmarkIconThin as ImageCircleXmarkIconThinDuotone } from "../static/duotone/i.js";
import { ImageCircleXmarkIconLight as ImageCircleXmarkIconLightSharp, ImageCircleXmarkIconRegular as ImageCircleXmarkIconRegularSharp, ImageCircleXmarkIconSolid as ImageCircleXmarkIconSolidSharp, ImageCircleXmarkIconThin as ImageCircleXmarkIconThinSharp } from "../static/sharp/i.js";
import { ImageCircleXmarkIconLight as ImageCircleXmarkIconLightSharpDuotone, ImageCircleXmarkIconRegular as ImageCircleXmarkIconRegularSharpDuotone, ImageCircleXmarkIconSolid as ImageCircleXmarkIconSolidSharpDuotone, ImageCircleXmarkIconThin as ImageCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageCircleXmarkIconLightClassic,
    "regular": ImageCircleXmarkIconRegularClassic,
    "solid": ImageCircleXmarkIconSolidClassic,
    "thin": ImageCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": ImageCircleXmarkIconDefaultDuotone,
    "light": ImageCircleXmarkIconLightDuotone,
    "regular": ImageCircleXmarkIconRegularDuotone,
    "thin": ImageCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": ImageCircleXmarkIconLightSharp,
    "regular": ImageCircleXmarkIconRegularSharp,
    "solid": ImageCircleXmarkIconSolidSharp,
    "thin": ImageCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageCircleXmarkIconLightSharpDuotone,
    "regular": ImageCircleXmarkIconRegularSharpDuotone,
    "solid": ImageCircleXmarkIconSolidSharpDuotone,
    "thin": ImageCircleXmarkIconThinSharpDuotone,
  },
};

export const ImageCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
