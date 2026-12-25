import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleBahtIconLight as CircleBahtIconLightClassic, CircleBahtIconRegular as CircleBahtIconRegularClassic, CircleBahtIconSolid as CircleBahtIconSolidClassic, CircleBahtIconThin as CircleBahtIconThinClassic } from "../static/classic/c.js";
import { CircleBahtIconDefault as CircleBahtIconDefaultDuotone, CircleBahtIconLight as CircleBahtIconLightDuotone, CircleBahtIconRegular as CircleBahtIconRegularDuotone, CircleBahtIconThin as CircleBahtIconThinDuotone } from "../static/duotone/c.js";
import { CircleBahtIconLight as CircleBahtIconLightSharp, CircleBahtIconRegular as CircleBahtIconRegularSharp, CircleBahtIconSolid as CircleBahtIconSolidSharp, CircleBahtIconThin as CircleBahtIconThinSharp } from "../static/sharp/c.js";
import { CircleBahtIconLight as CircleBahtIconLightSharpDuotone, CircleBahtIconRegular as CircleBahtIconRegularSharpDuotone, CircleBahtIconSolid as CircleBahtIconSolidSharpDuotone, CircleBahtIconThin as CircleBahtIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleBahtIconLightClassic,
    "regular": CircleBahtIconRegularClassic,
    "solid": CircleBahtIconSolidClassic,
    "thin": CircleBahtIconThinClassic,
  },
  "duotone": {
    "default": CircleBahtIconDefaultDuotone,
    "light": CircleBahtIconLightDuotone,
    "regular": CircleBahtIconRegularDuotone,
    "thin": CircleBahtIconThinDuotone,
  },
  "sharp": {
    "light": CircleBahtIconLightSharp,
    "regular": CircleBahtIconRegularSharp,
    "solid": CircleBahtIconSolidSharp,
    "thin": CircleBahtIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleBahtIconLightSharpDuotone,
    "regular": CircleBahtIconRegularSharpDuotone,
    "solid": CircleBahtIconSolidSharpDuotone,
    "thin": CircleBahtIconThinSharpDuotone,
  },
};

export const CircleBahtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
