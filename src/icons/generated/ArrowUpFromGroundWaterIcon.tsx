import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpFromGroundWaterIconLight as ArrowUpFromGroundWaterIconLightClassic, ArrowUpFromGroundWaterIconRegular as ArrowUpFromGroundWaterIconRegularClassic, ArrowUpFromGroundWaterIconSolid as ArrowUpFromGroundWaterIconSolidClassic, ArrowUpFromGroundWaterIconThin as ArrowUpFromGroundWaterIconThinClassic } from "../static/classic/a.js";
import { ArrowUpFromGroundWaterIconDefault as ArrowUpFromGroundWaterIconDefaultDuotone, ArrowUpFromGroundWaterIconLight as ArrowUpFromGroundWaterIconLightDuotone, ArrowUpFromGroundWaterIconRegular as ArrowUpFromGroundWaterIconRegularDuotone, ArrowUpFromGroundWaterIconThin as ArrowUpFromGroundWaterIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpFromGroundWaterIconLight as ArrowUpFromGroundWaterIconLightSharp, ArrowUpFromGroundWaterIconRegular as ArrowUpFromGroundWaterIconRegularSharp, ArrowUpFromGroundWaterIconSolid as ArrowUpFromGroundWaterIconSolidSharp, ArrowUpFromGroundWaterIconThin as ArrowUpFromGroundWaterIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpFromGroundWaterIconLight as ArrowUpFromGroundWaterIconLightSharpDuotone, ArrowUpFromGroundWaterIconRegular as ArrowUpFromGroundWaterIconRegularSharpDuotone, ArrowUpFromGroundWaterIconSolid as ArrowUpFromGroundWaterIconSolidSharpDuotone, ArrowUpFromGroundWaterIconThin as ArrowUpFromGroundWaterIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpFromGroundWaterIconLightClassic,
    "regular": ArrowUpFromGroundWaterIconRegularClassic,
    "solid": ArrowUpFromGroundWaterIconSolidClassic,
    "thin": ArrowUpFromGroundWaterIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpFromGroundWaterIconDefaultDuotone,
    "light": ArrowUpFromGroundWaterIconLightDuotone,
    "regular": ArrowUpFromGroundWaterIconRegularDuotone,
    "thin": ArrowUpFromGroundWaterIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpFromGroundWaterIconLightSharp,
    "regular": ArrowUpFromGroundWaterIconRegularSharp,
    "solid": ArrowUpFromGroundWaterIconSolidSharp,
    "thin": ArrowUpFromGroundWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpFromGroundWaterIconLightSharpDuotone,
    "regular": ArrowUpFromGroundWaterIconRegularSharpDuotone,
    "solid": ArrowUpFromGroundWaterIconSolidSharpDuotone,
    "thin": ArrowUpFromGroundWaterIconThinSharpDuotone,
  },
};

export const ArrowUpFromGroundWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
