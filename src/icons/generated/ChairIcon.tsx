import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChairIconLight as ChairIconLightClassic, ChairIconRegular as ChairIconRegularClassic, ChairIconSolid as ChairIconSolidClassic, ChairIconThin as ChairIconThinClassic } from "../static/classic/c.js";
import { ChairIconDefault as ChairIconDefaultDuotone, ChairIconLight as ChairIconLightDuotone, ChairIconRegular as ChairIconRegularDuotone, ChairIconThin as ChairIconThinDuotone } from "../static/duotone/c.js";
import { ChairIconLight as ChairIconLightSharp, ChairIconRegular as ChairIconRegularSharp, ChairIconSolid as ChairIconSolidSharp, ChairIconThin as ChairIconThinSharp } from "../static/sharp/c.js";
import { ChairIconLight as ChairIconLightSharpDuotone, ChairIconRegular as ChairIconRegularSharpDuotone, ChairIconSolid as ChairIconSolidSharpDuotone, ChairIconThin as ChairIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChairIconLightClassic,
    "regular": ChairIconRegularClassic,
    "solid": ChairIconSolidClassic,
    "thin": ChairIconThinClassic,
  },
  "duotone": {
    "default": ChairIconDefaultDuotone,
    "light": ChairIconLightDuotone,
    "regular": ChairIconRegularDuotone,
    "thin": ChairIconThinDuotone,
  },
  "sharp": {
    "light": ChairIconLightSharp,
    "regular": ChairIconRegularSharp,
    "solid": ChairIconSolidSharp,
    "thin": ChairIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChairIconLightSharpDuotone,
    "regular": ChairIconRegularSharpDuotone,
    "solid": ChairIconSolidSharpDuotone,
    "thin": ChairIconThinSharpDuotone,
  },
};

export const ChairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
