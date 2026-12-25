import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScytheIconLight as ScytheIconLightClassic, ScytheIconRegular as ScytheIconRegularClassic, ScytheIconSolid as ScytheIconSolidClassic, ScytheIconThin as ScytheIconThinClassic } from "../static/classic/s.js";
import { ScytheIconDefault as ScytheIconDefaultDuotone, ScytheIconLight as ScytheIconLightDuotone, ScytheIconRegular as ScytheIconRegularDuotone, ScytheIconThin as ScytheIconThinDuotone } from "../static/duotone/s.js";
import { ScytheIconLight as ScytheIconLightSharp, ScytheIconRegular as ScytheIconRegularSharp, ScytheIconSolid as ScytheIconSolidSharp, ScytheIconThin as ScytheIconThinSharp } from "../static/sharp/s.js";
import { ScytheIconLight as ScytheIconLightSharpDuotone, ScytheIconRegular as ScytheIconRegularSharpDuotone, ScytheIconSolid as ScytheIconSolidSharpDuotone, ScytheIconThin as ScytheIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScytheIconLightClassic,
    "regular": ScytheIconRegularClassic,
    "solid": ScytheIconSolidClassic,
    "thin": ScytheIconThinClassic,
  },
  "duotone": {
    "default": ScytheIconDefaultDuotone,
    "light": ScytheIconLightDuotone,
    "regular": ScytheIconRegularDuotone,
    "thin": ScytheIconThinDuotone,
  },
  "sharp": {
    "light": ScytheIconLightSharp,
    "regular": ScytheIconRegularSharp,
    "solid": ScytheIconSolidSharp,
    "thin": ScytheIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScytheIconLightSharpDuotone,
    "regular": ScytheIconRegularSharpDuotone,
    "solid": ScytheIconSolidSharpDuotone,
    "thin": ScytheIconThinSharpDuotone,
  },
};

export const ScytheIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
