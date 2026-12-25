import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageCircleCheckIconLight as ImageCircleCheckIconLightClassic, ImageCircleCheckIconRegular as ImageCircleCheckIconRegularClassic, ImageCircleCheckIconSolid as ImageCircleCheckIconSolidClassic, ImageCircleCheckIconThin as ImageCircleCheckIconThinClassic } from "../static/classic/i.js";
import { ImageCircleCheckIconDefault as ImageCircleCheckIconDefaultDuotone, ImageCircleCheckIconLight as ImageCircleCheckIconLightDuotone, ImageCircleCheckIconRegular as ImageCircleCheckIconRegularDuotone, ImageCircleCheckIconThin as ImageCircleCheckIconThinDuotone } from "../static/duotone/i.js";
import { ImageCircleCheckIconLight as ImageCircleCheckIconLightSharp, ImageCircleCheckIconRegular as ImageCircleCheckIconRegularSharp, ImageCircleCheckIconSolid as ImageCircleCheckIconSolidSharp, ImageCircleCheckIconThin as ImageCircleCheckIconThinSharp } from "../static/sharp/i.js";
import { ImageCircleCheckIconLight as ImageCircleCheckIconLightSharpDuotone, ImageCircleCheckIconRegular as ImageCircleCheckIconRegularSharpDuotone, ImageCircleCheckIconSolid as ImageCircleCheckIconSolidSharpDuotone, ImageCircleCheckIconThin as ImageCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageCircleCheckIconLightClassic,
    "regular": ImageCircleCheckIconRegularClassic,
    "solid": ImageCircleCheckIconSolidClassic,
    "thin": ImageCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": ImageCircleCheckIconDefaultDuotone,
    "light": ImageCircleCheckIconLightDuotone,
    "regular": ImageCircleCheckIconRegularDuotone,
    "thin": ImageCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": ImageCircleCheckIconLightSharp,
    "regular": ImageCircleCheckIconRegularSharp,
    "solid": ImageCircleCheckIconSolidSharp,
    "thin": ImageCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageCircleCheckIconLightSharpDuotone,
    "regular": ImageCircleCheckIconRegularSharpDuotone,
    "solid": ImageCircleCheckIconSolidSharpDuotone,
    "thin": ImageCircleCheckIconThinSharpDuotone,
  },
};

export const ImageCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
