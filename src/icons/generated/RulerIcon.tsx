import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RulerIconLight as RulerIconLightClassic, RulerIconRegular as RulerIconRegularClassic, RulerIconSolid as RulerIconSolidClassic, RulerIconThin as RulerIconThinClassic } from "../static/classic/r.js";
import { RulerIconDefault as RulerIconDefaultDuotone, RulerIconLight as RulerIconLightDuotone, RulerIconRegular as RulerIconRegularDuotone, RulerIconThin as RulerIconThinDuotone } from "../static/duotone/r.js";
import { RulerIconLight as RulerIconLightSharp, RulerIconRegular as RulerIconRegularSharp, RulerIconSolid as RulerIconSolidSharp, RulerIconThin as RulerIconThinSharp } from "../static/sharp/r.js";
import { RulerIconLight as RulerIconLightSharpDuotone, RulerIconRegular as RulerIconRegularSharpDuotone, RulerIconSolid as RulerIconSolidSharpDuotone, RulerIconThin as RulerIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RulerIconLightClassic,
    "regular": RulerIconRegularClassic,
    "solid": RulerIconSolidClassic,
    "thin": RulerIconThinClassic,
  },
  "duotone": {
    "default": RulerIconDefaultDuotone,
    "light": RulerIconLightDuotone,
    "regular": RulerIconRegularDuotone,
    "thin": RulerIconThinDuotone,
  },
  "sharp": {
    "light": RulerIconLightSharp,
    "regular": RulerIconRegularSharp,
    "solid": RulerIconSolidSharp,
    "thin": RulerIconThinSharp,
  },
  "sharp-duotone": {
    "light": RulerIconLightSharpDuotone,
    "regular": RulerIconRegularSharpDuotone,
    "solid": RulerIconSolidSharpDuotone,
    "thin": RulerIconThinSharpDuotone,
  },
};

export const RulerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
