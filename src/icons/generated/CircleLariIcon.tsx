import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleLariIconLight as CircleLariIconLightClassic, CircleLariIconRegular as CircleLariIconRegularClassic, CircleLariIconSolid as CircleLariIconSolidClassic, CircleLariIconThin as CircleLariIconThinClassic } from "../static/classic/c.js";
import { CircleLariIconDefault as CircleLariIconDefaultDuotone, CircleLariIconLight as CircleLariIconLightDuotone, CircleLariIconRegular as CircleLariIconRegularDuotone, CircleLariIconThin as CircleLariIconThinDuotone } from "../static/duotone/c.js";
import { CircleLariIconLight as CircleLariIconLightSharp, CircleLariIconRegular as CircleLariIconRegularSharp, CircleLariIconSolid as CircleLariIconSolidSharp, CircleLariIconThin as CircleLariIconThinSharp } from "../static/sharp/c.js";
import { CircleLariIconLight as CircleLariIconLightSharpDuotone, CircleLariIconRegular as CircleLariIconRegularSharpDuotone, CircleLariIconSolid as CircleLariIconSolidSharpDuotone, CircleLariIconThin as CircleLariIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleLariIconLightClassic,
    "regular": CircleLariIconRegularClassic,
    "solid": CircleLariIconSolidClassic,
    "thin": CircleLariIconThinClassic,
  },
  "duotone": {
    "default": CircleLariIconDefaultDuotone,
    "light": CircleLariIconLightDuotone,
    "regular": CircleLariIconRegularDuotone,
    "thin": CircleLariIconThinDuotone,
  },
  "sharp": {
    "light": CircleLariIconLightSharp,
    "regular": CircleLariIconRegularSharp,
    "solid": CircleLariIconSolidSharp,
    "thin": CircleLariIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleLariIconLightSharpDuotone,
    "regular": CircleLariIconRegularSharpDuotone,
    "solid": CircleLariIconSolidSharpDuotone,
    "thin": CircleLariIconThinSharpDuotone,
  },
};

export const CircleLariIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
