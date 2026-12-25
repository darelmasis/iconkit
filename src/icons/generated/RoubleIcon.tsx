import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoubleIconLight as RoubleIconLightClassic, RoubleIconRegular as RoubleIconRegularClassic, RoubleIconSolid as RoubleIconSolidClassic, RoubleIconThin as RoubleIconThinClassic } from "../static/classic/r.js";
import { RoubleIconDefault as RoubleIconDefaultDuotone, RoubleIconLight as RoubleIconLightDuotone, RoubleIconRegular as RoubleIconRegularDuotone, RoubleIconThin as RoubleIconThinDuotone } from "../static/duotone/r.js";
import { RoubleIconLight as RoubleIconLightSharp, RoubleIconRegular as RoubleIconRegularSharp, RoubleIconSolid as RoubleIconSolidSharp, RoubleIconThin as RoubleIconThinSharp } from "../static/sharp/r.js";
import { RoubleIconLight as RoubleIconLightSharpDuotone, RoubleIconRegular as RoubleIconRegularSharpDuotone, RoubleIconSolid as RoubleIconSolidSharpDuotone, RoubleIconThin as RoubleIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoubleIconLightClassic,
    "regular": RoubleIconRegularClassic,
    "solid": RoubleIconSolidClassic,
    "thin": RoubleIconThinClassic,
  },
  "duotone": {
    "default": RoubleIconDefaultDuotone,
    "light": RoubleIconLightDuotone,
    "regular": RoubleIconRegularDuotone,
    "thin": RoubleIconThinDuotone,
  },
  "sharp": {
    "light": RoubleIconLightSharp,
    "regular": RoubleIconRegularSharp,
    "solid": RoubleIconSolidSharp,
    "thin": RoubleIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoubleIconLightSharpDuotone,
    "regular": RoubleIconRegularSharpDuotone,
    "solid": RoubleIconSolidSharpDuotone,
    "thin": RoubleIconThinSharpDuotone,
  },
};

export const RoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
