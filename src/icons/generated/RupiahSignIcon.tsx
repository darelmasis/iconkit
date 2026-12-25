import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RupiahSignIconLight as RupiahSignIconLightClassic, RupiahSignIconRegular as RupiahSignIconRegularClassic, RupiahSignIconSolid as RupiahSignIconSolidClassic, RupiahSignIconThin as RupiahSignIconThinClassic } from "../static/classic/r.js";
import { RupiahSignIconDefault as RupiahSignIconDefaultDuotone, RupiahSignIconLight as RupiahSignIconLightDuotone, RupiahSignIconRegular as RupiahSignIconRegularDuotone, RupiahSignIconThin as RupiahSignIconThinDuotone } from "../static/duotone/r.js";
import { RupiahSignIconLight as RupiahSignIconLightSharp, RupiahSignIconRegular as RupiahSignIconRegularSharp, RupiahSignIconSolid as RupiahSignIconSolidSharp, RupiahSignIconThin as RupiahSignIconThinSharp } from "../static/sharp/r.js";
import { RupiahSignIconLight as RupiahSignIconLightSharpDuotone, RupiahSignIconRegular as RupiahSignIconRegularSharpDuotone, RupiahSignIconSolid as RupiahSignIconSolidSharpDuotone, RupiahSignIconThin as RupiahSignIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RupiahSignIconLightClassic,
    "regular": RupiahSignIconRegularClassic,
    "solid": RupiahSignIconSolidClassic,
    "thin": RupiahSignIconThinClassic,
  },
  "duotone": {
    "default": RupiahSignIconDefaultDuotone,
    "light": RupiahSignIconLightDuotone,
    "regular": RupiahSignIconRegularDuotone,
    "thin": RupiahSignIconThinDuotone,
  },
  "sharp": {
    "light": RupiahSignIconLightSharp,
    "regular": RupiahSignIconRegularSharp,
    "solid": RupiahSignIconSolidSharp,
    "thin": RupiahSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": RupiahSignIconLightSharpDuotone,
    "regular": RupiahSignIconRegularSharpDuotone,
    "solid": RupiahSignIconSolidSharpDuotone,
    "thin": RupiahSignIconThinSharpDuotone,
  },
};

export const RupiahSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
