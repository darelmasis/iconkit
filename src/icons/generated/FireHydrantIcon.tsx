import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FireHydrantIconLight as FireHydrantIconLightClassic, FireHydrantIconRegular as FireHydrantIconRegularClassic, FireHydrantIconSolid as FireHydrantIconSolidClassic, FireHydrantIconThin as FireHydrantIconThinClassic } from "../static/classic/f.js";
import { FireHydrantIconDefault as FireHydrantIconDefaultDuotone, FireHydrantIconLight as FireHydrantIconLightDuotone, FireHydrantIconRegular as FireHydrantIconRegularDuotone, FireHydrantIconThin as FireHydrantIconThinDuotone } from "../static/duotone/f.js";
import { FireHydrantIconLight as FireHydrantIconLightSharp, FireHydrantIconRegular as FireHydrantIconRegularSharp, FireHydrantIconSolid as FireHydrantIconSolidSharp, FireHydrantIconThin as FireHydrantIconThinSharp } from "../static/sharp/f.js";
import { FireHydrantIconLight as FireHydrantIconLightSharpDuotone, FireHydrantIconRegular as FireHydrantIconRegularSharpDuotone, FireHydrantIconSolid as FireHydrantIconSolidSharpDuotone, FireHydrantIconThin as FireHydrantIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FireHydrantIconLightClassic,
    "regular": FireHydrantIconRegularClassic,
    "solid": FireHydrantIconSolidClassic,
    "thin": FireHydrantIconThinClassic,
  },
  "duotone": {
    "default": FireHydrantIconDefaultDuotone,
    "light": FireHydrantIconLightDuotone,
    "regular": FireHydrantIconRegularDuotone,
    "thin": FireHydrantIconThinDuotone,
  },
  "sharp": {
    "light": FireHydrantIconLightSharp,
    "regular": FireHydrantIconRegularSharp,
    "solid": FireHydrantIconSolidSharp,
    "thin": FireHydrantIconThinSharp,
  },
  "sharp-duotone": {
    "light": FireHydrantIconLightSharpDuotone,
    "regular": FireHydrantIconRegularSharpDuotone,
    "solid": FireHydrantIconSolidSharpDuotone,
    "thin": FireHydrantIconThinSharpDuotone,
  },
};

export const FireHydrantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
