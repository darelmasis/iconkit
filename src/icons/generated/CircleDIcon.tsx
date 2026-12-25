import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleDIconLight as CircleDIconLightClassic, CircleDIconRegular as CircleDIconRegularClassic, CircleDIconSolid as CircleDIconSolidClassic, CircleDIconThin as CircleDIconThinClassic } from "../static/classic/c.js";
import { CircleDIconDefault as CircleDIconDefaultDuotone, CircleDIconLight as CircleDIconLightDuotone, CircleDIconRegular as CircleDIconRegularDuotone, CircleDIconThin as CircleDIconThinDuotone } from "../static/duotone/c.js";
import { CircleDIconLight as CircleDIconLightSharp, CircleDIconRegular as CircleDIconRegularSharp, CircleDIconSolid as CircleDIconSolidSharp, CircleDIconThin as CircleDIconThinSharp } from "../static/sharp/c.js";
import { CircleDIconLight as CircleDIconLightSharpDuotone, CircleDIconRegular as CircleDIconRegularSharpDuotone, CircleDIconSolid as CircleDIconSolidSharpDuotone, CircleDIconThin as CircleDIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleDIconLightClassic,
    "regular": CircleDIconRegularClassic,
    "solid": CircleDIconSolidClassic,
    "thin": CircleDIconThinClassic,
  },
  "duotone": {
    "default": CircleDIconDefaultDuotone,
    "light": CircleDIconLightDuotone,
    "regular": CircleDIconRegularDuotone,
    "thin": CircleDIconThinDuotone,
  },
  "sharp": {
    "light": CircleDIconLightSharp,
    "regular": CircleDIconRegularSharp,
    "solid": CircleDIconSolidSharp,
    "thin": CircleDIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleDIconLightSharpDuotone,
    "regular": CircleDIconRegularSharpDuotone,
    "solid": CircleDIconSolidSharpDuotone,
    "thin": CircleDIconThinSharpDuotone,
  },
};

export const CircleDIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
