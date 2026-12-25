import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SailboatIconLight as SailboatIconLightClassic, SailboatIconRegular as SailboatIconRegularClassic, SailboatIconSolid as SailboatIconSolidClassic, SailboatIconThin as SailboatIconThinClassic } from "../static/classic/s.js";
import { SailboatIconDefault as SailboatIconDefaultDuotone, SailboatIconLight as SailboatIconLightDuotone, SailboatIconRegular as SailboatIconRegularDuotone, SailboatIconThin as SailboatIconThinDuotone } from "../static/duotone/s.js";
import { SailboatIconLight as SailboatIconLightSharp, SailboatIconRegular as SailboatIconRegularSharp, SailboatIconSolid as SailboatIconSolidSharp, SailboatIconThin as SailboatIconThinSharp } from "../static/sharp/s.js";
import { SailboatIconLight as SailboatIconLightSharpDuotone, SailboatIconRegular as SailboatIconRegularSharpDuotone, SailboatIconSolid as SailboatIconSolidSharpDuotone, SailboatIconThin as SailboatIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SailboatIconLightClassic,
    "regular": SailboatIconRegularClassic,
    "solid": SailboatIconSolidClassic,
    "thin": SailboatIconThinClassic,
  },
  "duotone": {
    "default": SailboatIconDefaultDuotone,
    "light": SailboatIconLightDuotone,
    "regular": SailboatIconRegularDuotone,
    "thin": SailboatIconThinDuotone,
  },
  "sharp": {
    "light": SailboatIconLightSharp,
    "regular": SailboatIconRegularSharp,
    "solid": SailboatIconSolidSharp,
    "thin": SailboatIconThinSharp,
  },
  "sharp-duotone": {
    "light": SailboatIconLightSharpDuotone,
    "regular": SailboatIconRegularSharpDuotone,
    "solid": SailboatIconSolidSharpDuotone,
    "thin": SailboatIconThinSharpDuotone,
  },
};

export const SailboatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
