import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleWonIconLight as CircleWonIconLightClassic, CircleWonIconRegular as CircleWonIconRegularClassic, CircleWonIconSolid as CircleWonIconSolidClassic, CircleWonIconThin as CircleWonIconThinClassic } from "../static/classic/c.js";
import { CircleWonIconDefault as CircleWonIconDefaultDuotone, CircleWonIconLight as CircleWonIconLightDuotone, CircleWonIconRegular as CircleWonIconRegularDuotone, CircleWonIconThin as CircleWonIconThinDuotone } from "../static/duotone/c.js";
import { CircleWonIconLight as CircleWonIconLightSharp, CircleWonIconRegular as CircleWonIconRegularSharp, CircleWonIconSolid as CircleWonIconSolidSharp, CircleWonIconThin as CircleWonIconThinSharp } from "../static/sharp/c.js";
import { CircleWonIconLight as CircleWonIconLightSharpDuotone, CircleWonIconRegular as CircleWonIconRegularSharpDuotone, CircleWonIconSolid as CircleWonIconSolidSharpDuotone, CircleWonIconThin as CircleWonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleWonIconLightClassic,
    "regular": CircleWonIconRegularClassic,
    "solid": CircleWonIconSolidClassic,
    "thin": CircleWonIconThinClassic,
  },
  "duotone": {
    "default": CircleWonIconDefaultDuotone,
    "light": CircleWonIconLightDuotone,
    "regular": CircleWonIconRegularDuotone,
    "thin": CircleWonIconThinDuotone,
  },
  "sharp": {
    "light": CircleWonIconLightSharp,
    "regular": CircleWonIconRegularSharp,
    "solid": CircleWonIconSolidSharp,
    "thin": CircleWonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleWonIconLightSharpDuotone,
    "regular": CircleWonIconRegularSharpDuotone,
    "solid": CircleWonIconSolidSharpDuotone,
    "thin": CircleWonIconThinSharpDuotone,
  },
};

export const CircleWonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
