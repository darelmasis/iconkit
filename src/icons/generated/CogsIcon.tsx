import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CogsIconLight as CogsIconLightClassic, CogsIconRegular as CogsIconRegularClassic, CogsIconSolid as CogsIconSolidClassic, CogsIconThin as CogsIconThinClassic } from "../static/classic/c.js";
import { CogsIconDefault as CogsIconDefaultDuotone, CogsIconLight as CogsIconLightDuotone, CogsIconRegular as CogsIconRegularDuotone, CogsIconThin as CogsIconThinDuotone } from "../static/duotone/c.js";
import { CogsIconLight as CogsIconLightSharp, CogsIconRegular as CogsIconRegularSharp, CogsIconSolid as CogsIconSolidSharp, CogsIconThin as CogsIconThinSharp } from "../static/sharp/c.js";
import { CogsIconLight as CogsIconLightSharpDuotone, CogsIconRegular as CogsIconRegularSharpDuotone, CogsIconSolid as CogsIconSolidSharpDuotone, CogsIconThin as CogsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CogsIconLightClassic,
    "regular": CogsIconRegularClassic,
    "solid": CogsIconSolidClassic,
    "thin": CogsIconThinClassic,
  },
  "duotone": {
    "default": CogsIconDefaultDuotone,
    "light": CogsIconLightDuotone,
    "regular": CogsIconRegularDuotone,
    "thin": CogsIconThinDuotone,
  },
  "sharp": {
    "light": CogsIconLightSharp,
    "regular": CogsIconRegularSharp,
    "solid": CogsIconSolidSharp,
    "thin": CogsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CogsIconLightSharpDuotone,
    "regular": CogsIconRegularSharpDuotone,
    "solid": CogsIconSolidSharpDuotone,
    "thin": CogsIconThinSharpDuotone,
  },
};

export const CogsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
