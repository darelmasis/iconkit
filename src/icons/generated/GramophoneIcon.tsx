import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GramophoneIconLight as GramophoneIconLightClassic, GramophoneIconRegular as GramophoneIconRegularClassic, GramophoneIconSolid as GramophoneIconSolidClassic, GramophoneIconThin as GramophoneIconThinClassic } from "../static/classic/g.js";
import { GramophoneIconDefault as GramophoneIconDefaultDuotone, GramophoneIconLight as GramophoneIconLightDuotone, GramophoneIconRegular as GramophoneIconRegularDuotone, GramophoneIconThin as GramophoneIconThinDuotone } from "../static/duotone/g.js";
import { GramophoneIconLight as GramophoneIconLightSharp, GramophoneIconRegular as GramophoneIconRegularSharp, GramophoneIconSolid as GramophoneIconSolidSharp, GramophoneIconThin as GramophoneIconThinSharp } from "../static/sharp/g.js";
import { GramophoneIconLight as GramophoneIconLightSharpDuotone, GramophoneIconRegular as GramophoneIconRegularSharpDuotone, GramophoneIconSolid as GramophoneIconSolidSharpDuotone, GramophoneIconThin as GramophoneIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GramophoneIconLightClassic,
    "regular": GramophoneIconRegularClassic,
    "solid": GramophoneIconSolidClassic,
    "thin": GramophoneIconThinClassic,
  },
  "duotone": {
    "default": GramophoneIconDefaultDuotone,
    "light": GramophoneIconLightDuotone,
    "regular": GramophoneIconRegularDuotone,
    "thin": GramophoneIconThinDuotone,
  },
  "sharp": {
    "light": GramophoneIconLightSharp,
    "regular": GramophoneIconRegularSharp,
    "solid": GramophoneIconSolidSharp,
    "thin": GramophoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": GramophoneIconLightSharpDuotone,
    "regular": GramophoneIconRegularSharpDuotone,
    "solid": GramophoneIconSolidSharpDuotone,
    "thin": GramophoneIconThinSharpDuotone,
  },
};

export const GramophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
