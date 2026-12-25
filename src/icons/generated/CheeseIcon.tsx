import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CheeseIconLight as CheeseIconLightClassic, CheeseIconRegular as CheeseIconRegularClassic, CheeseIconSolid as CheeseIconSolidClassic, CheeseIconThin as CheeseIconThinClassic } from "../static/classic/c.js";
import { CheeseIconDefault as CheeseIconDefaultDuotone, CheeseIconLight as CheeseIconLightDuotone, CheeseIconRegular as CheeseIconRegularDuotone, CheeseIconThin as CheeseIconThinDuotone } from "../static/duotone/c.js";
import { CheeseIconLight as CheeseIconLightSharp, CheeseIconRegular as CheeseIconRegularSharp, CheeseIconSolid as CheeseIconSolidSharp, CheeseIconThin as CheeseIconThinSharp } from "../static/sharp/c.js";
import { CheeseIconLight as CheeseIconLightSharpDuotone, CheeseIconRegular as CheeseIconRegularSharpDuotone, CheeseIconSolid as CheeseIconSolidSharpDuotone, CheeseIconThin as CheeseIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CheeseIconLightClassic,
    "regular": CheeseIconRegularClassic,
    "solid": CheeseIconSolidClassic,
    "thin": CheeseIconThinClassic,
  },
  "duotone": {
    "default": CheeseIconDefaultDuotone,
    "light": CheeseIconLightDuotone,
    "regular": CheeseIconRegularDuotone,
    "thin": CheeseIconThinDuotone,
  },
  "sharp": {
    "light": CheeseIconLightSharp,
    "regular": CheeseIconRegularSharp,
    "solid": CheeseIconSolidSharp,
    "thin": CheeseIconThinSharp,
  },
  "sharp-duotone": {
    "light": CheeseIconLightSharpDuotone,
    "regular": CheeseIconRegularSharpDuotone,
    "solid": CheeseIconSolidSharpDuotone,
    "thin": CheeseIconThinSharpDuotone,
  },
};

export const CheeseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
