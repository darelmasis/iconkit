import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleNotchIconLight as CircleNotchIconLightClassic, CircleNotchIconRegular as CircleNotchIconRegularClassic, CircleNotchIconSolid as CircleNotchIconSolidClassic, CircleNotchIconThin as CircleNotchIconThinClassic } from "../static/classic/c.js";
import { CircleNotchIconLight as CircleNotchIconLightDuotone, CircleNotchIconRegular as CircleNotchIconRegularDuotone, CircleNotchIconThin as CircleNotchIconThinDuotone } from "../static/duotone/c.js";
import { CircleNotchIconLight as CircleNotchIconLightSharp, CircleNotchIconRegular as CircleNotchIconRegularSharp, CircleNotchIconSolid as CircleNotchIconSolidSharp, CircleNotchIconThin as CircleNotchIconThinSharp } from "../static/sharp/c.js";
import { CircleNotchIconLight as CircleNotchIconLightSharpDuotone, CircleNotchIconRegular as CircleNotchIconRegularSharpDuotone, CircleNotchIconThin as CircleNotchIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleNotchIconLightClassic,
    "regular": CircleNotchIconRegularClassic,
    "solid": CircleNotchIconSolidClassic,
    "thin": CircleNotchIconThinClassic,
  },
  "duotone": {
    "light": CircleNotchIconLightDuotone,
    "regular": CircleNotchIconRegularDuotone,
    "thin": CircleNotchIconThinDuotone,
  },
  "sharp": {
    "light": CircleNotchIconLightSharp,
    "regular": CircleNotchIconRegularSharp,
    "solid": CircleNotchIconSolidSharp,
    "thin": CircleNotchIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleNotchIconLightSharpDuotone,
    "regular": CircleNotchIconRegularSharpDuotone,
    "thin": CircleNotchIconThinSharpDuotone,
  },
};

export const CircleNotchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
