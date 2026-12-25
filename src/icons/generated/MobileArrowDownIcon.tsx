import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileArrowDownIconLight as MobileArrowDownIconLightClassic, MobileArrowDownIconRegular as MobileArrowDownIconRegularClassic, MobileArrowDownIconSolid as MobileArrowDownIconSolidClassic, MobileArrowDownIconThin as MobileArrowDownIconThinClassic } from "../static/classic/m.js";
import { MobileArrowDownIconDefault as MobileArrowDownIconDefaultDuotone, MobileArrowDownIconLight as MobileArrowDownIconLightDuotone, MobileArrowDownIconRegular as MobileArrowDownIconRegularDuotone, MobileArrowDownIconThin as MobileArrowDownIconThinDuotone } from "../static/duotone/m.js";
import { MobileArrowDownIconLight as MobileArrowDownIconLightSharp, MobileArrowDownIconRegular as MobileArrowDownIconRegularSharp, MobileArrowDownIconSolid as MobileArrowDownIconSolidSharp, MobileArrowDownIconThin as MobileArrowDownIconThinSharp } from "../static/sharp/m.js";
import { MobileArrowDownIconLight as MobileArrowDownIconLightSharpDuotone, MobileArrowDownIconRegular as MobileArrowDownIconRegularSharpDuotone, MobileArrowDownIconSolid as MobileArrowDownIconSolidSharpDuotone, MobileArrowDownIconThin as MobileArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileArrowDownIconLightClassic,
    "regular": MobileArrowDownIconRegularClassic,
    "solid": MobileArrowDownIconSolidClassic,
    "thin": MobileArrowDownIconThinClassic,
  },
  "duotone": {
    "default": MobileArrowDownIconDefaultDuotone,
    "light": MobileArrowDownIconLightDuotone,
    "regular": MobileArrowDownIconRegularDuotone,
    "thin": MobileArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": MobileArrowDownIconLightSharp,
    "regular": MobileArrowDownIconRegularSharp,
    "solid": MobileArrowDownIconSolidSharp,
    "thin": MobileArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileArrowDownIconLightSharpDuotone,
    "regular": MobileArrowDownIconRegularSharpDuotone,
    "solid": MobileArrowDownIconSolidSharpDuotone,
    "thin": MobileArrowDownIconThinSharpDuotone,
  },
};

export const MobileArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
