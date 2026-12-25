import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleTIconLight as CircleTIconLightClassic, CircleTIconRegular as CircleTIconRegularClassic, CircleTIconSolid as CircleTIconSolidClassic, CircleTIconThin as CircleTIconThinClassic } from "../static/classic/c.js";
import { CircleTIconDefault as CircleTIconDefaultDuotone, CircleTIconLight as CircleTIconLightDuotone, CircleTIconRegular as CircleTIconRegularDuotone, CircleTIconThin as CircleTIconThinDuotone } from "../static/duotone/c.js";
import { CircleTIconLight as CircleTIconLightSharp, CircleTIconRegular as CircleTIconRegularSharp, CircleTIconSolid as CircleTIconSolidSharp, CircleTIconThin as CircleTIconThinSharp } from "../static/sharp/c.js";
import { CircleTIconLight as CircleTIconLightSharpDuotone, CircleTIconRegular as CircleTIconRegularSharpDuotone, CircleTIconSolid as CircleTIconSolidSharpDuotone, CircleTIconThin as CircleTIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleTIconLightClassic,
    "regular": CircleTIconRegularClassic,
    "solid": CircleTIconSolidClassic,
    "thin": CircleTIconThinClassic,
  },
  "duotone": {
    "default": CircleTIconDefaultDuotone,
    "light": CircleTIconLightDuotone,
    "regular": CircleTIconRegularDuotone,
    "thin": CircleTIconThinDuotone,
  },
  "sharp": {
    "light": CircleTIconLightSharp,
    "regular": CircleTIconRegularSharp,
    "solid": CircleTIconSolidSharp,
    "thin": CircleTIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleTIconLightSharpDuotone,
    "regular": CircleTIconRegularSharpDuotone,
    "solid": CircleTIconSolidSharpDuotone,
    "thin": CircleTIconThinSharpDuotone,
  },
};

export const CircleTIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
