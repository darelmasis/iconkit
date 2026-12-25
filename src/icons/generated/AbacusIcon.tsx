import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AbacusIconLight as AbacusIconLightClassic, AbacusIconRegular as AbacusIconRegularClassic, AbacusIconSolid as AbacusIconSolidClassic, AbacusIconThin as AbacusIconThinClassic } from "../static/classic/a.js";
import { AbacusIconDefault as AbacusIconDefaultDuotone, AbacusIconLight as AbacusIconLightDuotone, AbacusIconRegular as AbacusIconRegularDuotone, AbacusIconThin as AbacusIconThinDuotone } from "../static/duotone/a.js";
import { AbacusIconLight as AbacusIconLightSharp, AbacusIconRegular as AbacusIconRegularSharp, AbacusIconSolid as AbacusIconSolidSharp, AbacusIconThin as AbacusIconThinSharp } from "../static/sharp/a.js";
import { AbacusIconLight as AbacusIconLightSharpDuotone, AbacusIconRegular as AbacusIconRegularSharpDuotone, AbacusIconSolid as AbacusIconSolidSharpDuotone, AbacusIconThin as AbacusIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AbacusIconLightClassic,
    "regular": AbacusIconRegularClassic,
    "solid": AbacusIconSolidClassic,
    "thin": AbacusIconThinClassic,
  },
  "duotone": {
    "default": AbacusIconDefaultDuotone,
    "light": AbacusIconLightDuotone,
    "regular": AbacusIconRegularDuotone,
    "thin": AbacusIconThinDuotone,
  },
  "sharp": {
    "light": AbacusIconLightSharp,
    "regular": AbacusIconRegularSharp,
    "solid": AbacusIconSolidSharp,
    "thin": AbacusIconThinSharp,
  },
  "sharp-duotone": {
    "light": AbacusIconLightSharpDuotone,
    "regular": AbacusIconRegularSharpDuotone,
    "solid": AbacusIconSolidSharpDuotone,
    "thin": AbacusIconThinSharpDuotone,
  },
};

export const AbacusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
