import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DoveIconLight as DoveIconLightClassic, DoveIconRegular as DoveIconRegularClassic, DoveIconSolid as DoveIconSolidClassic, DoveIconThin as DoveIconThinClassic } from "../static/classic/d.js";
import { DoveIconDefault as DoveIconDefaultDuotone, DoveIconLight as DoveIconLightDuotone, DoveIconRegular as DoveIconRegularDuotone, DoveIconThin as DoveIconThinDuotone } from "../static/duotone/d.js";
import { DoveIconLight as DoveIconLightSharp, DoveIconRegular as DoveIconRegularSharp, DoveIconSolid as DoveIconSolidSharp, DoveIconThin as DoveIconThinSharp } from "../static/sharp/d.js";
import { DoveIconLight as DoveIconLightSharpDuotone, DoveIconRegular as DoveIconRegularSharpDuotone, DoveIconSolid as DoveIconSolidSharpDuotone, DoveIconThin as DoveIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DoveIconLightClassic,
    "regular": DoveIconRegularClassic,
    "solid": DoveIconSolidClassic,
    "thin": DoveIconThinClassic,
  },
  "duotone": {
    "default": DoveIconDefaultDuotone,
    "light": DoveIconLightDuotone,
    "regular": DoveIconRegularDuotone,
    "thin": DoveIconThinDuotone,
  },
  "sharp": {
    "light": DoveIconLightSharp,
    "regular": DoveIconRegularSharp,
    "solid": DoveIconSolidSharp,
    "thin": DoveIconThinSharp,
  },
  "sharp-duotone": {
    "light": DoveIconLightSharpDuotone,
    "regular": DoveIconRegularSharpDuotone,
    "solid": DoveIconSolidSharpDuotone,
    "thin": DoveIconThinSharpDuotone,
  },
};

export const DoveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
