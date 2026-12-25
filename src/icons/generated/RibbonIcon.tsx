import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RibbonIconLight as RibbonIconLightClassic, RibbonIconRegular as RibbonIconRegularClassic, RibbonIconSolid as RibbonIconSolidClassic, RibbonIconThin as RibbonIconThinClassic } from "../static/classic/r.js";
import { RibbonIconDefault as RibbonIconDefaultDuotone, RibbonIconLight as RibbonIconLightDuotone, RibbonIconRegular as RibbonIconRegularDuotone, RibbonIconThin as RibbonIconThinDuotone } from "../static/duotone/r.js";
import { RibbonIconLight as RibbonIconLightSharp, RibbonIconRegular as RibbonIconRegularSharp, RibbonIconSolid as RibbonIconSolidSharp, RibbonIconThin as RibbonIconThinSharp } from "../static/sharp/r.js";
import { RibbonIconLight as RibbonIconLightSharpDuotone, RibbonIconRegular as RibbonIconRegularSharpDuotone, RibbonIconSolid as RibbonIconSolidSharpDuotone, RibbonIconThin as RibbonIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RibbonIconLightClassic,
    "regular": RibbonIconRegularClassic,
    "solid": RibbonIconSolidClassic,
    "thin": RibbonIconThinClassic,
  },
  "duotone": {
    "default": RibbonIconDefaultDuotone,
    "light": RibbonIconLightDuotone,
    "regular": RibbonIconRegularDuotone,
    "thin": RibbonIconThinDuotone,
  },
  "sharp": {
    "light": RibbonIconLightSharp,
    "regular": RibbonIconRegularSharp,
    "solid": RibbonIconSolidSharp,
    "thin": RibbonIconThinSharp,
  },
  "sharp-duotone": {
    "light": RibbonIconLightSharpDuotone,
    "regular": RibbonIconRegularSharpDuotone,
    "solid": RibbonIconSolidSharpDuotone,
    "thin": RibbonIconThinSharpDuotone,
  },
};

export const RibbonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
