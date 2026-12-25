import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FireAltIconLight as FireAltIconLightClassic, FireAltIconRegular as FireAltIconRegularClassic, FireAltIconSolid as FireAltIconSolidClassic, FireAltIconThin as FireAltIconThinClassic } from "../static/classic/f.js";
import { FireAltIconDefault as FireAltIconDefaultDuotone, FireAltIconLight as FireAltIconLightDuotone, FireAltIconRegular as FireAltIconRegularDuotone, FireAltIconThin as FireAltIconThinDuotone } from "../static/duotone/f.js";
import { FireAltIconLight as FireAltIconLightSharp, FireAltIconRegular as FireAltIconRegularSharp, FireAltIconSolid as FireAltIconSolidSharp, FireAltIconThin as FireAltIconThinSharp } from "../static/sharp/f.js";
import { FireAltIconLight as FireAltIconLightSharpDuotone, FireAltIconRegular as FireAltIconRegularSharpDuotone, FireAltIconSolid as FireAltIconSolidSharpDuotone, FireAltIconThin as FireAltIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FireAltIconLightClassic,
    "regular": FireAltIconRegularClassic,
    "solid": FireAltIconSolidClassic,
    "thin": FireAltIconThinClassic,
  },
  "duotone": {
    "default": FireAltIconDefaultDuotone,
    "light": FireAltIconLightDuotone,
    "regular": FireAltIconRegularDuotone,
    "thin": FireAltIconThinDuotone,
  },
  "sharp": {
    "light": FireAltIconLightSharp,
    "regular": FireAltIconRegularSharp,
    "solid": FireAltIconSolidSharp,
    "thin": FireAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": FireAltIconLightSharpDuotone,
    "regular": FireAltIconRegularSharpDuotone,
    "solid": FireAltIconSolidSharpDuotone,
    "thin": FireAltIconThinSharpDuotone,
  },
};

export const FireAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
