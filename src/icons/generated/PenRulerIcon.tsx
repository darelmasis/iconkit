import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenRulerIconLight as PenRulerIconLightClassic, PenRulerIconRegular as PenRulerIconRegularClassic, PenRulerIconSolid as PenRulerIconSolidClassic, PenRulerIconThin as PenRulerIconThinClassic } from "../static/classic/p.js";
import { PenRulerIconDefault as PenRulerIconDefaultDuotone, PenRulerIconLight as PenRulerIconLightDuotone, PenRulerIconRegular as PenRulerIconRegularDuotone, PenRulerIconThin as PenRulerIconThinDuotone } from "../static/duotone/p.js";
import { PenRulerIconLight as PenRulerIconLightSharp, PenRulerIconRegular as PenRulerIconRegularSharp, PenRulerIconSolid as PenRulerIconSolidSharp, PenRulerIconThin as PenRulerIconThinSharp } from "../static/sharp/p.js";
import { PenRulerIconLight as PenRulerIconLightSharpDuotone, PenRulerIconRegular as PenRulerIconRegularSharpDuotone, PenRulerIconSolid as PenRulerIconSolidSharpDuotone, PenRulerIconThin as PenRulerIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenRulerIconLightClassic,
    "regular": PenRulerIconRegularClassic,
    "solid": PenRulerIconSolidClassic,
    "thin": PenRulerIconThinClassic,
  },
  "duotone": {
    "default": PenRulerIconDefaultDuotone,
    "light": PenRulerIconLightDuotone,
    "regular": PenRulerIconRegularDuotone,
    "thin": PenRulerIconThinDuotone,
  },
  "sharp": {
    "light": PenRulerIconLightSharp,
    "regular": PenRulerIconRegularSharp,
    "solid": PenRulerIconSolidSharp,
    "thin": PenRulerIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenRulerIconLightSharpDuotone,
    "regular": PenRulerIconRegularSharpDuotone,
    "solid": PenRulerIconSolidSharpDuotone,
    "thin": PenRulerIconThinSharpDuotone,
  },
};

export const PenRulerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
