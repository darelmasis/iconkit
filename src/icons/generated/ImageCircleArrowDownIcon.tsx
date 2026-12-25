import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageCircleArrowDownIconLight as ImageCircleArrowDownIconLightClassic, ImageCircleArrowDownIconRegular as ImageCircleArrowDownIconRegularClassic, ImageCircleArrowDownIconSolid as ImageCircleArrowDownIconSolidClassic, ImageCircleArrowDownIconThin as ImageCircleArrowDownIconThinClassic } from "../static/classic/i.js";
import { ImageCircleArrowDownIconDefault as ImageCircleArrowDownIconDefaultDuotone, ImageCircleArrowDownIconLight as ImageCircleArrowDownIconLightDuotone, ImageCircleArrowDownIconRegular as ImageCircleArrowDownIconRegularDuotone, ImageCircleArrowDownIconThin as ImageCircleArrowDownIconThinDuotone } from "../static/duotone/i.js";
import { ImageCircleArrowDownIconLight as ImageCircleArrowDownIconLightSharp, ImageCircleArrowDownIconRegular as ImageCircleArrowDownIconRegularSharp, ImageCircleArrowDownIconSolid as ImageCircleArrowDownIconSolidSharp, ImageCircleArrowDownIconThin as ImageCircleArrowDownIconThinSharp } from "../static/sharp/i.js";
import { ImageCircleArrowDownIconLight as ImageCircleArrowDownIconLightSharpDuotone, ImageCircleArrowDownIconRegular as ImageCircleArrowDownIconRegularSharpDuotone, ImageCircleArrowDownIconSolid as ImageCircleArrowDownIconSolidSharpDuotone, ImageCircleArrowDownIconThin as ImageCircleArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImageCircleArrowDownIconLightClassic,
    "regular": ImageCircleArrowDownIconRegularClassic,
    "solid": ImageCircleArrowDownIconSolidClassic,
    "thin": ImageCircleArrowDownIconThinClassic,
  },
  "duotone": {
    "default": ImageCircleArrowDownIconDefaultDuotone,
    "light": ImageCircleArrowDownIconLightDuotone,
    "regular": ImageCircleArrowDownIconRegularDuotone,
    "thin": ImageCircleArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": ImageCircleArrowDownIconLightSharp,
    "regular": ImageCircleArrowDownIconRegularSharp,
    "solid": ImageCircleArrowDownIconSolidSharp,
    "thin": ImageCircleArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageCircleArrowDownIconLightSharpDuotone,
    "regular": ImageCircleArrowDownIconRegularSharpDuotone,
    "solid": ImageCircleArrowDownIconSolidSharpDuotone,
    "thin": ImageCircleArrowDownIconThinSharpDuotone,
  },
};

export const ImageCircleArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
