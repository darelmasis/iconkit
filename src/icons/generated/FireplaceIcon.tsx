import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FireplaceIconLight as FireplaceIconLightClassic, FireplaceIconRegular as FireplaceIconRegularClassic, FireplaceIconSolid as FireplaceIconSolidClassic, FireplaceIconThin as FireplaceIconThinClassic } from "../static/classic/f.js";
import { FireplaceIconDefault as FireplaceIconDefaultDuotone, FireplaceIconLight as FireplaceIconLightDuotone, FireplaceIconRegular as FireplaceIconRegularDuotone, FireplaceIconThin as FireplaceIconThinDuotone } from "../static/duotone/f.js";
import { FireplaceIconLight as FireplaceIconLightSharp, FireplaceIconRegular as FireplaceIconRegularSharp, FireplaceIconSolid as FireplaceIconSolidSharp, FireplaceIconThin as FireplaceIconThinSharp } from "../static/sharp/f.js";
import { FireplaceIconLight as FireplaceIconLightSharpDuotone, FireplaceIconRegular as FireplaceIconRegularSharpDuotone, FireplaceIconSolid as FireplaceIconSolidSharpDuotone, FireplaceIconThin as FireplaceIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FireplaceIconLightClassic,
    "regular": FireplaceIconRegularClassic,
    "solid": FireplaceIconSolidClassic,
    "thin": FireplaceIconThinClassic,
  },
  "duotone": {
    "default": FireplaceIconDefaultDuotone,
    "light": FireplaceIconLightDuotone,
    "regular": FireplaceIconRegularDuotone,
    "thin": FireplaceIconThinDuotone,
  },
  "sharp": {
    "light": FireplaceIconLightSharp,
    "regular": FireplaceIconRegularSharp,
    "solid": FireplaceIconSolidSharp,
    "thin": FireplaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": FireplaceIconLightSharpDuotone,
    "regular": FireplaceIconRegularSharpDuotone,
    "solid": FireplaceIconSolidSharpDuotone,
    "thin": FireplaceIconThinSharpDuotone,
  },
};

export const FireplaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
