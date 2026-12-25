import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PompebledIconLight as PompebledIconLightClassic, PompebledIconRegular as PompebledIconRegularClassic, PompebledIconSolid as PompebledIconSolidClassic, PompebledIconThin as PompebledIconThinClassic } from "../static/classic/p.js";
import { PompebledIconLight as PompebledIconLightDuotone, PompebledIconRegular as PompebledIconRegularDuotone, PompebledIconThin as PompebledIconThinDuotone } from "../static/duotone/p.js";
import { PompebledIconLight as PompebledIconLightSharp, PompebledIconRegular as PompebledIconRegularSharp, PompebledIconSolid as PompebledIconSolidSharp, PompebledIconThin as PompebledIconThinSharp } from "../static/sharp/p.js";
import { PompebledIconLight as PompebledIconLightSharpDuotone, PompebledIconRegular as PompebledIconRegularSharpDuotone, PompebledIconThin as PompebledIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PompebledIconLightClassic,
    "regular": PompebledIconRegularClassic,
    "solid": PompebledIconSolidClassic,
    "thin": PompebledIconThinClassic,
  },
  "duotone": {
    "light": PompebledIconLightDuotone,
    "regular": PompebledIconRegularDuotone,
    "thin": PompebledIconThinDuotone,
  },
  "sharp": {
    "light": PompebledIconLightSharp,
    "regular": PompebledIconRegularSharp,
    "solid": PompebledIconSolidSharp,
    "thin": PompebledIconThinSharp,
  },
  "sharp-duotone": {
    "light": PompebledIconLightSharpDuotone,
    "regular": PompebledIconRegularSharpDuotone,
    "thin": PompebledIconThinSharpDuotone,
  },
};

export const PompebledIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
