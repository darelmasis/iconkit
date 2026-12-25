import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RulerCombinedIconLight as RulerCombinedIconLightClassic, RulerCombinedIconRegular as RulerCombinedIconRegularClassic, RulerCombinedIconSolid as RulerCombinedIconSolidClassic, RulerCombinedIconThin as RulerCombinedIconThinClassic } from "../static/classic/r.js";
import { RulerCombinedIconDefault as RulerCombinedIconDefaultDuotone, RulerCombinedIconLight as RulerCombinedIconLightDuotone, RulerCombinedIconRegular as RulerCombinedIconRegularDuotone, RulerCombinedIconThin as RulerCombinedIconThinDuotone } from "../static/duotone/r.js";
import { RulerCombinedIconLight as RulerCombinedIconLightSharp, RulerCombinedIconRegular as RulerCombinedIconRegularSharp, RulerCombinedIconSolid as RulerCombinedIconSolidSharp, RulerCombinedIconThin as RulerCombinedIconThinSharp } from "../static/sharp/r.js";
import { RulerCombinedIconLight as RulerCombinedIconLightSharpDuotone, RulerCombinedIconRegular as RulerCombinedIconRegularSharpDuotone, RulerCombinedIconSolid as RulerCombinedIconSolidSharpDuotone, RulerCombinedIconThin as RulerCombinedIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RulerCombinedIconLightClassic,
    "regular": RulerCombinedIconRegularClassic,
    "solid": RulerCombinedIconSolidClassic,
    "thin": RulerCombinedIconThinClassic,
  },
  "duotone": {
    "default": RulerCombinedIconDefaultDuotone,
    "light": RulerCombinedIconLightDuotone,
    "regular": RulerCombinedIconRegularDuotone,
    "thin": RulerCombinedIconThinDuotone,
  },
  "sharp": {
    "light": RulerCombinedIconLightSharp,
    "regular": RulerCombinedIconRegularSharp,
    "solid": RulerCombinedIconSolidSharp,
    "thin": RulerCombinedIconThinSharp,
  },
  "sharp-duotone": {
    "light": RulerCombinedIconLightSharpDuotone,
    "regular": RulerCombinedIconRegularSharpDuotone,
    "solid": RulerCombinedIconSolidSharpDuotone,
    "thin": RulerCombinedIconThinSharpDuotone,
  },
};

export const RulerCombinedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
