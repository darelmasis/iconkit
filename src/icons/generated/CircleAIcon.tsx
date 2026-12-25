import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleAIconLight as CircleAIconLightClassic, CircleAIconRegular as CircleAIconRegularClassic, CircleAIconSolid as CircleAIconSolidClassic, CircleAIconThin as CircleAIconThinClassic } from "../static/classic/c.js";
import { CircleAIconDefault as CircleAIconDefaultDuotone, CircleAIconLight as CircleAIconLightDuotone, CircleAIconRegular as CircleAIconRegularDuotone, CircleAIconThin as CircleAIconThinDuotone } from "../static/duotone/c.js";
import { CircleAIconLight as CircleAIconLightSharp, CircleAIconRegular as CircleAIconRegularSharp, CircleAIconSolid as CircleAIconSolidSharp, CircleAIconThin as CircleAIconThinSharp } from "../static/sharp/c.js";
import { CircleAIconLight as CircleAIconLightSharpDuotone, CircleAIconRegular as CircleAIconRegularSharpDuotone, CircleAIconSolid as CircleAIconSolidSharpDuotone, CircleAIconThin as CircleAIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleAIconLightClassic,
    "regular": CircleAIconRegularClassic,
    "solid": CircleAIconSolidClassic,
    "thin": CircleAIconThinClassic,
  },
  "duotone": {
    "default": CircleAIconDefaultDuotone,
    "light": CircleAIconLightDuotone,
    "regular": CircleAIconRegularDuotone,
    "thin": CircleAIconThinDuotone,
  },
  "sharp": {
    "light": CircleAIconLightSharp,
    "regular": CircleAIconRegularSharp,
    "solid": CircleAIconSolidSharp,
    "thin": CircleAIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleAIconLightSharpDuotone,
    "regular": CircleAIconRegularSharpDuotone,
    "solid": CircleAIconSolidSharpDuotone,
    "thin": CircleAIconThinSharpDuotone,
  },
};

export const CircleAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
