import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleNairaIconLight as CircleNairaIconLightClassic, CircleNairaIconRegular as CircleNairaIconRegularClassic, CircleNairaIconSolid as CircleNairaIconSolidClassic, CircleNairaIconThin as CircleNairaIconThinClassic } from "../static/classic/c.js";
import { CircleNairaIconDefault as CircleNairaIconDefaultDuotone, CircleNairaIconLight as CircleNairaIconLightDuotone, CircleNairaIconRegular as CircleNairaIconRegularDuotone, CircleNairaIconThin as CircleNairaIconThinDuotone } from "../static/duotone/c.js";
import { CircleNairaIconLight as CircleNairaIconLightSharp, CircleNairaIconRegular as CircleNairaIconRegularSharp, CircleNairaIconSolid as CircleNairaIconSolidSharp, CircleNairaIconThin as CircleNairaIconThinSharp } from "../static/sharp/c.js";
import { CircleNairaIconLight as CircleNairaIconLightSharpDuotone, CircleNairaIconRegular as CircleNairaIconRegularSharpDuotone, CircleNairaIconSolid as CircleNairaIconSolidSharpDuotone, CircleNairaIconThin as CircleNairaIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleNairaIconLightClassic,
    "regular": CircleNairaIconRegularClassic,
    "solid": CircleNairaIconSolidClassic,
    "thin": CircleNairaIconThinClassic,
  },
  "duotone": {
    "default": CircleNairaIconDefaultDuotone,
    "light": CircleNairaIconLightDuotone,
    "regular": CircleNairaIconRegularDuotone,
    "thin": CircleNairaIconThinDuotone,
  },
  "sharp": {
    "light": CircleNairaIconLightSharp,
    "regular": CircleNairaIconRegularSharp,
    "solid": CircleNairaIconSolidSharp,
    "thin": CircleNairaIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleNairaIconLightSharpDuotone,
    "regular": CircleNairaIconRegularSharpDuotone,
    "solid": CircleNairaIconSolidSharpDuotone,
    "thin": CircleNairaIconThinSharpDuotone,
  },
};

export const CircleNairaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
