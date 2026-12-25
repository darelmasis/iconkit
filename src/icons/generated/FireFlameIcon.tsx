import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FireFlameIconLight as FireFlameIconLightClassic, FireFlameIconRegular as FireFlameIconRegularClassic, FireFlameIconSolid as FireFlameIconSolidClassic, FireFlameIconThin as FireFlameIconThinClassic } from "../static/classic/f.js";
import { FireFlameIconDefault as FireFlameIconDefaultDuotone, FireFlameIconLight as FireFlameIconLightDuotone, FireFlameIconRegular as FireFlameIconRegularDuotone, FireFlameIconThin as FireFlameIconThinDuotone } from "../static/duotone/f.js";
import { FireFlameIconLight as FireFlameIconLightSharp, FireFlameIconRegular as FireFlameIconRegularSharp, FireFlameIconSolid as FireFlameIconSolidSharp, FireFlameIconThin as FireFlameIconThinSharp } from "../static/sharp/f.js";
import { FireFlameIconLight as FireFlameIconLightSharpDuotone, FireFlameIconRegular as FireFlameIconRegularSharpDuotone, FireFlameIconSolid as FireFlameIconSolidSharpDuotone, FireFlameIconThin as FireFlameIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FireFlameIconLightClassic,
    "regular": FireFlameIconRegularClassic,
    "solid": FireFlameIconSolidClassic,
    "thin": FireFlameIconThinClassic,
  },
  "duotone": {
    "default": FireFlameIconDefaultDuotone,
    "light": FireFlameIconLightDuotone,
    "regular": FireFlameIconRegularDuotone,
    "thin": FireFlameIconThinDuotone,
  },
  "sharp": {
    "light": FireFlameIconLightSharp,
    "regular": FireFlameIconRegularSharp,
    "solid": FireFlameIconSolidSharp,
    "thin": FireFlameIconThinSharp,
  },
  "sharp-duotone": {
    "light": FireFlameIconLightSharpDuotone,
    "regular": FireFlameIconRegularSharpDuotone,
    "solid": FireFlameIconSolidSharpDuotone,
    "thin": FireFlameIconThinSharpDuotone,
  },
};

export const FireFlameIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
