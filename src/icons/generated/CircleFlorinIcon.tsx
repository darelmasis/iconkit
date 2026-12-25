import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleFlorinIconLight as CircleFlorinIconLightClassic, CircleFlorinIconRegular as CircleFlorinIconRegularClassic, CircleFlorinIconSolid as CircleFlorinIconSolidClassic, CircleFlorinIconThin as CircleFlorinIconThinClassic } from "../static/classic/c.js";
import { CircleFlorinIconDefault as CircleFlorinIconDefaultDuotone, CircleFlorinIconLight as CircleFlorinIconLightDuotone, CircleFlorinIconRegular as CircleFlorinIconRegularDuotone, CircleFlorinIconThin as CircleFlorinIconThinDuotone } from "../static/duotone/c.js";
import { CircleFlorinIconLight as CircleFlorinIconLightSharp, CircleFlorinIconRegular as CircleFlorinIconRegularSharp, CircleFlorinIconSolid as CircleFlorinIconSolidSharp, CircleFlorinIconThin as CircleFlorinIconThinSharp } from "../static/sharp/c.js";
import { CircleFlorinIconLight as CircleFlorinIconLightSharpDuotone, CircleFlorinIconRegular as CircleFlorinIconRegularSharpDuotone, CircleFlorinIconSolid as CircleFlorinIconSolidSharpDuotone, CircleFlorinIconThin as CircleFlorinIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleFlorinIconLightClassic,
    "regular": CircleFlorinIconRegularClassic,
    "solid": CircleFlorinIconSolidClassic,
    "thin": CircleFlorinIconThinClassic,
  },
  "duotone": {
    "default": CircleFlorinIconDefaultDuotone,
    "light": CircleFlorinIconLightDuotone,
    "regular": CircleFlorinIconRegularDuotone,
    "thin": CircleFlorinIconThinDuotone,
  },
  "sharp": {
    "light": CircleFlorinIconLightSharp,
    "regular": CircleFlorinIconRegularSharp,
    "solid": CircleFlorinIconSolidSharp,
    "thin": CircleFlorinIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleFlorinIconLightSharpDuotone,
    "regular": CircleFlorinIconRegularSharpDuotone,
    "solid": CircleFlorinIconSolidSharpDuotone,
    "thin": CircleFlorinIconThinSharpDuotone,
  },
};

export const CircleFlorinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
