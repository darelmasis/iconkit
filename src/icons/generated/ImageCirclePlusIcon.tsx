import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageCirclePlusIconLight as ImageCirclePlusIconLightClassic, ImageCirclePlusIconRegular as ImageCirclePlusIconRegularClassic, ImageCirclePlusIconSolid as ImageCirclePlusIconSolidClassic, ImageCirclePlusIconThin as ImageCirclePlusIconThinClassic } from "../static/classic/i.js";
import { ImageCirclePlusIconDefault as ImageCirclePlusIconDefaultDuotone, ImageCirclePlusIconLight as ImageCirclePlusIconLightDuotone, ImageCirclePlusIconRegular as ImageCirclePlusIconRegularDuotone, ImageCirclePlusIconThin as ImageCirclePlusIconThinDuotone } from "../static/duotone/i.js";
import { ImageCirclePlusIconLight as ImageCirclePlusIconLightSharp, ImageCirclePlusIconRegular as ImageCirclePlusIconRegularSharp, ImageCirclePlusIconSolid as ImageCirclePlusIconSolidSharp, ImageCirclePlusIconThin as ImageCirclePlusIconThinSharp } from "../static/sharp/i.js";
import { ImageCirclePlusIconLight as ImageCirclePlusIconLightSharpDuotone, ImageCirclePlusIconRegular as ImageCirclePlusIconRegularSharpDuotone, ImageCirclePlusIconSolid as ImageCirclePlusIconSolidSharpDuotone, ImageCirclePlusIconThin as ImageCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageCirclePlusIconLightClassic,
    "regular": ImageCirclePlusIconRegularClassic,
    "solid": ImageCirclePlusIconSolidClassic,
    "thin": ImageCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": ImageCirclePlusIconDefaultDuotone,
    "light": ImageCirclePlusIconLightDuotone,
    "regular": ImageCirclePlusIconRegularDuotone,
    "thin": ImageCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": ImageCirclePlusIconLightSharp,
    "regular": ImageCirclePlusIconRegularSharp,
    "solid": ImageCirclePlusIconSolidSharp,
    "thin": ImageCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageCirclePlusIconLightSharpDuotone,
    "regular": ImageCirclePlusIconRegularSharpDuotone,
    "solid": ImageCirclePlusIconSolidSharpDuotone,
    "thin": ImageCirclePlusIconThinSharpDuotone,
  },
};

export const ImageCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
