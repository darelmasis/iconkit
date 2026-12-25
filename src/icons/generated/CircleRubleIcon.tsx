import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleRubleIconLight as CircleRubleIconLightClassic, CircleRubleIconRegular as CircleRubleIconRegularClassic, CircleRubleIconSolid as CircleRubleIconSolidClassic, CircleRubleIconThin as CircleRubleIconThinClassic } from "../static/classic/c.js";
import { CircleRubleIconDefault as CircleRubleIconDefaultDuotone, CircleRubleIconLight as CircleRubleIconLightDuotone, CircleRubleIconRegular as CircleRubleIconRegularDuotone, CircleRubleIconThin as CircleRubleIconThinDuotone } from "../static/duotone/c.js";
import { CircleRubleIconLight as CircleRubleIconLightSharp, CircleRubleIconRegular as CircleRubleIconRegularSharp, CircleRubleIconSolid as CircleRubleIconSolidSharp, CircleRubleIconThin as CircleRubleIconThinSharp } from "../static/sharp/c.js";
import { CircleRubleIconLight as CircleRubleIconLightSharpDuotone, CircleRubleIconRegular as CircleRubleIconRegularSharpDuotone, CircleRubleIconSolid as CircleRubleIconSolidSharpDuotone, CircleRubleIconThin as CircleRubleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleRubleIconLightClassic,
    "regular": CircleRubleIconRegularClassic,
    "solid": CircleRubleIconSolidClassic,
    "thin": CircleRubleIconThinClassic,
  },
  "duotone": {
    "default": CircleRubleIconDefaultDuotone,
    "light": CircleRubleIconLightDuotone,
    "regular": CircleRubleIconRegularDuotone,
    "thin": CircleRubleIconThinDuotone,
  },
  "sharp": {
    "light": CircleRubleIconLightSharp,
    "regular": CircleRubleIconRegularSharp,
    "solid": CircleRubleIconSolidSharp,
    "thin": CircleRubleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleRubleIconLightSharpDuotone,
    "regular": CircleRubleIconRegularSharpDuotone,
    "solid": CircleRubleIconSolidSharpDuotone,
    "thin": CircleRubleIconThinSharpDuotone,
  },
};

export const CircleRubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
