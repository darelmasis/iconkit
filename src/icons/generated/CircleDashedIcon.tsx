import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleDashedIconLight as CircleDashedIconLightClassic, CircleDashedIconRegular as CircleDashedIconRegularClassic, CircleDashedIconSolid as CircleDashedIconSolidClassic, CircleDashedIconThin as CircleDashedIconThinClassic } from "../static/classic/c.js";
import { CircleDashedIconDefault as CircleDashedIconDefaultDuotone, CircleDashedIconLight as CircleDashedIconLightDuotone, CircleDashedIconRegular as CircleDashedIconRegularDuotone, CircleDashedIconThin as CircleDashedIconThinDuotone } from "../static/duotone/c.js";
import { CircleDashedIconLight as CircleDashedIconLightSharp, CircleDashedIconRegular as CircleDashedIconRegularSharp, CircleDashedIconSolid as CircleDashedIconSolidSharp, CircleDashedIconThin as CircleDashedIconThinSharp } from "../static/sharp/c.js";
import { CircleDashedIconLight as CircleDashedIconLightSharpDuotone, CircleDashedIconRegular as CircleDashedIconRegularSharpDuotone, CircleDashedIconSolid as CircleDashedIconSolidSharpDuotone, CircleDashedIconThin as CircleDashedIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleDashedIconLightClassic,
    "regular": CircleDashedIconRegularClassic,
    "solid": CircleDashedIconSolidClassic,
    "thin": CircleDashedIconThinClassic,
  },
  "duotone": {
    "default": CircleDashedIconDefaultDuotone,
    "light": CircleDashedIconLightDuotone,
    "regular": CircleDashedIconRegularDuotone,
    "thin": CircleDashedIconThinDuotone,
  },
  "sharp": {
    "light": CircleDashedIconLightSharp,
    "regular": CircleDashedIconRegularSharp,
    "solid": CircleDashedIconSolidSharp,
    "thin": CircleDashedIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleDashedIconLightSharpDuotone,
    "regular": CircleDashedIconRegularSharpDuotone,
    "solid": CircleDashedIconSolidSharpDuotone,
    "thin": CircleDashedIconThinSharpDuotone,
  },
};

export const CircleDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
