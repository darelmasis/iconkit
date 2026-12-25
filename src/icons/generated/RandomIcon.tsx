import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RandomIconLight as RandomIconLightClassic, RandomIconRegular as RandomIconRegularClassic, RandomIconSolid as RandomIconSolidClassic, RandomIconThin as RandomIconThinClassic } from "../static/classic/r.js";
import { RandomIconDefault as RandomIconDefaultDuotone, RandomIconLight as RandomIconLightDuotone, RandomIconRegular as RandomIconRegularDuotone, RandomIconThin as RandomIconThinDuotone } from "../static/duotone/r.js";
import { RandomIconLight as RandomIconLightSharp, RandomIconRegular as RandomIconRegularSharp, RandomIconSolid as RandomIconSolidSharp, RandomIconThin as RandomIconThinSharp } from "../static/sharp/r.js";
import { RandomIconLight as RandomIconLightSharpDuotone, RandomIconRegular as RandomIconRegularSharpDuotone, RandomIconSolid as RandomIconSolidSharpDuotone, RandomIconThin as RandomIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RandomIconLightClassic,
    "regular": RandomIconRegularClassic,
    "solid": RandomIconSolidClassic,
    "thin": RandomIconThinClassic,
  },
  "duotone": {
    "default": RandomIconDefaultDuotone,
    "light": RandomIconLightDuotone,
    "regular": RandomIconRegularDuotone,
    "thin": RandomIconThinDuotone,
  },
  "sharp": {
    "light": RandomIconLightSharp,
    "regular": RandomIconRegularSharp,
    "solid": RandomIconSolidSharp,
    "thin": RandomIconThinSharp,
  },
  "sharp-duotone": {
    "light": RandomIconLightSharpDuotone,
    "regular": RandomIconRegularSharpDuotone,
    "solid": RandomIconSolidSharpDuotone,
    "thin": RandomIconThinSharpDuotone,
  },
};

export const RandomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
