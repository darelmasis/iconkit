import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommaIconLight as CommaIconLightClassic, CommaIconRegular as CommaIconRegularClassic, CommaIconSolid as CommaIconSolidClassic, CommaIconThin as CommaIconThinClassic } from "../static/classic/c.js";
import { CommaIconLight as CommaIconLightDuotone, CommaIconRegular as CommaIconRegularDuotone, CommaIconThin as CommaIconThinDuotone } from "../static/duotone/c.js";
import { CommaIconLight as CommaIconLightSharp, CommaIconRegular as CommaIconRegularSharp, CommaIconSolid as CommaIconSolidSharp, CommaIconThin as CommaIconThinSharp } from "../static/sharp/c.js";
import { CommaIconLight as CommaIconLightSharpDuotone, CommaIconRegular as CommaIconRegularSharpDuotone, CommaIconThin as CommaIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommaIconLightClassic,
    "regular": CommaIconRegularClassic,
    "solid": CommaIconSolidClassic,
    "thin": CommaIconThinClassic,
  },
  "duotone": {
    "light": CommaIconLightDuotone,
    "regular": CommaIconRegularDuotone,
    "thin": CommaIconThinDuotone,
  },
  "sharp": {
    "light": CommaIconLightSharp,
    "regular": CommaIconRegularSharp,
    "solid": CommaIconSolidSharp,
    "thin": CommaIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommaIconLightSharpDuotone,
    "regular": CommaIconRegularSharpDuotone,
    "thin": CommaIconThinSharpDuotone,
  },
};

export const CommaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
