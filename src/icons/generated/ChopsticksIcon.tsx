import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChopsticksIconLight as ChopsticksIconLightClassic, ChopsticksIconRegular as ChopsticksIconRegularClassic, ChopsticksIconSolid as ChopsticksIconSolidClassic, ChopsticksIconThin as ChopsticksIconThinClassic } from "../static/classic/c.js";
import { ChopsticksIconDefault as ChopsticksIconDefaultDuotone, ChopsticksIconLight as ChopsticksIconLightDuotone, ChopsticksIconRegular as ChopsticksIconRegularDuotone, ChopsticksIconThin as ChopsticksIconThinDuotone } from "../static/duotone/c.js";
import { ChopsticksIconLight as ChopsticksIconLightSharp, ChopsticksIconRegular as ChopsticksIconRegularSharp, ChopsticksIconSolid as ChopsticksIconSolidSharp, ChopsticksIconThin as ChopsticksIconThinSharp } from "../static/sharp/c.js";
import { ChopsticksIconLight as ChopsticksIconLightSharpDuotone, ChopsticksIconRegular as ChopsticksIconRegularSharpDuotone, ChopsticksIconSolid as ChopsticksIconSolidSharpDuotone, ChopsticksIconThin as ChopsticksIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChopsticksIconLightClassic,
    "regular": ChopsticksIconRegularClassic,
    "solid": ChopsticksIconSolidClassic,
    "thin": ChopsticksIconThinClassic,
  },
  "duotone": {
    "default": ChopsticksIconDefaultDuotone,
    "light": ChopsticksIconLightDuotone,
    "regular": ChopsticksIconRegularDuotone,
    "thin": ChopsticksIconThinDuotone,
  },
  "sharp": {
    "light": ChopsticksIconLightSharp,
    "regular": ChopsticksIconRegularSharp,
    "solid": ChopsticksIconSolidSharp,
    "thin": ChopsticksIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChopsticksIconLightSharpDuotone,
    "regular": ChopsticksIconRegularSharpDuotone,
    "solid": ChopsticksIconSolidSharpDuotone,
    "thin": ChopsticksIconThinSharpDuotone,
  },
};

export const ChopsticksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
