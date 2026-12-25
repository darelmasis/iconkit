import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BottleWaterIconLight as BottleWaterIconLightClassic, BottleWaterIconRegular as BottleWaterIconRegularClassic, BottleWaterIconSolid as BottleWaterIconSolidClassic, BottleWaterIconThin as BottleWaterIconThinClassic } from "../static/classic/b.js";
import { BottleWaterIconDefault as BottleWaterIconDefaultDuotone, BottleWaterIconLight as BottleWaterIconLightDuotone, BottleWaterIconRegular as BottleWaterIconRegularDuotone, BottleWaterIconThin as BottleWaterIconThinDuotone } from "../static/duotone/b.js";
import { BottleWaterIconLight as BottleWaterIconLightSharp, BottleWaterIconRegular as BottleWaterIconRegularSharp, BottleWaterIconSolid as BottleWaterIconSolidSharp, BottleWaterIconThin as BottleWaterIconThinSharp } from "../static/sharp/b.js";
import { BottleWaterIconLight as BottleWaterIconLightSharpDuotone, BottleWaterIconRegular as BottleWaterIconRegularSharpDuotone, BottleWaterIconSolid as BottleWaterIconSolidSharpDuotone, BottleWaterIconThin as BottleWaterIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BottleWaterIconLightClassic,
    "regular": BottleWaterIconRegularClassic,
    "solid": BottleWaterIconSolidClassic,
    "thin": BottleWaterIconThinClassic,
  },
  "duotone": {
    "default": BottleWaterIconDefaultDuotone,
    "light": BottleWaterIconLightDuotone,
    "regular": BottleWaterIconRegularDuotone,
    "thin": BottleWaterIconThinDuotone,
  },
  "sharp": {
    "light": BottleWaterIconLightSharp,
    "regular": BottleWaterIconRegularSharp,
    "solid": BottleWaterIconSolidSharp,
    "thin": BottleWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": BottleWaterIconLightSharpDuotone,
    "regular": BottleWaterIconRegularSharpDuotone,
    "solid": BottleWaterIconSolidSharpDuotone,
    "thin": BottleWaterIconThinSharpDuotone,
  },
};

export const BottleWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
