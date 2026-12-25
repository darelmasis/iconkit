import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PillsIconLight as PillsIconLightClassic, PillsIconRegular as PillsIconRegularClassic, PillsIconSolid as PillsIconSolidClassic, PillsIconThin as PillsIconThinClassic } from "../static/classic/p.js";
import { PillsIconDefault as PillsIconDefaultDuotone, PillsIconLight as PillsIconLightDuotone, PillsIconRegular as PillsIconRegularDuotone, PillsIconThin as PillsIconThinDuotone } from "../static/duotone/p.js";
import { PillsIconLight as PillsIconLightSharp, PillsIconRegular as PillsIconRegularSharp, PillsIconSolid as PillsIconSolidSharp, PillsIconThin as PillsIconThinSharp } from "../static/sharp/p.js";
import { PillsIconLight as PillsIconLightSharpDuotone, PillsIconRegular as PillsIconRegularSharpDuotone, PillsIconSolid as PillsIconSolidSharpDuotone, PillsIconThin as PillsIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PillsIconLightClassic,
    "regular": PillsIconRegularClassic,
    "solid": PillsIconSolidClassic,
    "thin": PillsIconThinClassic,
  },
  "duotone": {
    "default": PillsIconDefaultDuotone,
    "light": PillsIconLightDuotone,
    "regular": PillsIconRegularDuotone,
    "thin": PillsIconThinDuotone,
  },
  "sharp": {
    "light": PillsIconLightSharp,
    "regular": PillsIconRegularSharp,
    "solid": PillsIconSolidSharp,
    "thin": PillsIconThinSharp,
  },
  "sharp-duotone": {
    "light": PillsIconLightSharpDuotone,
    "regular": PillsIconRegularSharpDuotone,
    "solid": PillsIconSolidSharpDuotone,
    "thin": PillsIconThinSharpDuotone,
  },
};

export const PillsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
