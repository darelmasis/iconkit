import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TowerReceiveIconLight as TowerReceiveIconLightClassic, TowerReceiveIconRegular as TowerReceiveIconRegularClassic, TowerReceiveIconSolid as TowerReceiveIconSolidClassic, TowerReceiveIconThin as TowerReceiveIconThinClassic } from "../static/classic/t.js";
import { TowerReceiveIconDefault as TowerReceiveIconDefaultDuotone, TowerReceiveIconLight as TowerReceiveIconLightDuotone, TowerReceiveIconRegular as TowerReceiveIconRegularDuotone, TowerReceiveIconThin as TowerReceiveIconThinDuotone } from "../static/duotone/t.js";
import { TowerReceiveIconLight as TowerReceiveIconLightSharp, TowerReceiveIconRegular as TowerReceiveIconRegularSharp, TowerReceiveIconSolid as TowerReceiveIconSolidSharp, TowerReceiveIconThin as TowerReceiveIconThinSharp } from "../static/sharp/t.js";
import { TowerReceiveIconLight as TowerReceiveIconLightSharpDuotone, TowerReceiveIconRegular as TowerReceiveIconRegularSharpDuotone, TowerReceiveIconSolid as TowerReceiveIconSolidSharpDuotone, TowerReceiveIconThin as TowerReceiveIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TowerReceiveIconLightClassic,
    "regular": TowerReceiveIconRegularClassic,
    "solid": TowerReceiveIconSolidClassic,
    "thin": TowerReceiveIconThinClassic,
  },
  "duotone": {
    "default": TowerReceiveIconDefaultDuotone,
    "light": TowerReceiveIconLightDuotone,
    "regular": TowerReceiveIconRegularDuotone,
    "thin": TowerReceiveIconThinDuotone,
  },
  "sharp": {
    "light": TowerReceiveIconLightSharp,
    "regular": TowerReceiveIconRegularSharp,
    "solid": TowerReceiveIconSolidSharp,
    "thin": TowerReceiveIconThinSharp,
  },
  "sharp-duotone": {
    "light": TowerReceiveIconLightSharpDuotone,
    "regular": TowerReceiveIconRegularSharpDuotone,
    "solid": TowerReceiveIconSolidSharpDuotone,
    "thin": TowerReceiveIconThinSharpDuotone,
  },
};

export const TowerReceiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
