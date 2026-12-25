import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleChfIconLight as CircleChfIconLightClassic, CircleChfIconRegular as CircleChfIconRegularClassic, CircleChfIconSolid as CircleChfIconSolidClassic, CircleChfIconThin as CircleChfIconThinClassic } from "../static/classic/c.js";
import { CircleChfIconDefault as CircleChfIconDefaultDuotone, CircleChfIconLight as CircleChfIconLightDuotone, CircleChfIconRegular as CircleChfIconRegularDuotone, CircleChfIconThin as CircleChfIconThinDuotone } from "../static/duotone/c.js";
import { CircleChfIconLight as CircleChfIconLightSharp, CircleChfIconRegular as CircleChfIconRegularSharp, CircleChfIconSolid as CircleChfIconSolidSharp, CircleChfIconThin as CircleChfIconThinSharp } from "../static/sharp/c.js";
import { CircleChfIconLight as CircleChfIconLightSharpDuotone, CircleChfIconRegular as CircleChfIconRegularSharpDuotone, CircleChfIconSolid as CircleChfIconSolidSharpDuotone, CircleChfIconThin as CircleChfIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleChfIconLightClassic,
    "regular": CircleChfIconRegularClassic,
    "solid": CircleChfIconSolidClassic,
    "thin": CircleChfIconThinClassic,
  },
  "duotone": {
    "default": CircleChfIconDefaultDuotone,
    "light": CircleChfIconLightDuotone,
    "regular": CircleChfIconRegularDuotone,
    "thin": CircleChfIconThinDuotone,
  },
  "sharp": {
    "light": CircleChfIconLightSharp,
    "regular": CircleChfIconRegularSharp,
    "solid": CircleChfIconSolidSharp,
    "thin": CircleChfIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleChfIconLightSharpDuotone,
    "regular": CircleChfIconRegularSharpDuotone,
    "solid": CircleChfIconSolidSharpDuotone,
    "thin": CircleChfIconThinSharpDuotone,
  },
};

export const CircleChfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
