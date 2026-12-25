import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TowerCellIconLight as TowerCellIconLightClassic, TowerCellIconRegular as TowerCellIconRegularClassic, TowerCellIconSolid as TowerCellIconSolidClassic, TowerCellIconThin as TowerCellIconThinClassic } from "../static/classic/t.js";
import { TowerCellIconDefault as TowerCellIconDefaultDuotone, TowerCellIconLight as TowerCellIconLightDuotone, TowerCellIconRegular as TowerCellIconRegularDuotone, TowerCellIconThin as TowerCellIconThinDuotone } from "../static/duotone/t.js";
import { TowerCellIconLight as TowerCellIconLightSharp, TowerCellIconRegular as TowerCellIconRegularSharp, TowerCellIconSolid as TowerCellIconSolidSharp, TowerCellIconThin as TowerCellIconThinSharp } from "../static/sharp/t.js";
import { TowerCellIconLight as TowerCellIconLightSharpDuotone, TowerCellIconRegular as TowerCellIconRegularSharpDuotone, TowerCellIconSolid as TowerCellIconSolidSharpDuotone, TowerCellIconThin as TowerCellIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TowerCellIconLightClassic,
    "regular": TowerCellIconRegularClassic,
    "solid": TowerCellIconSolidClassic,
    "thin": TowerCellIconThinClassic,
  },
  "duotone": {
    "default": TowerCellIconDefaultDuotone,
    "light": TowerCellIconLightDuotone,
    "regular": TowerCellIconRegularDuotone,
    "thin": TowerCellIconThinDuotone,
  },
  "sharp": {
    "light": TowerCellIconLightSharp,
    "regular": TowerCellIconRegularSharp,
    "solid": TowerCellIconSolidSharp,
    "thin": TowerCellIconThinSharp,
  },
  "sharp-duotone": {
    "light": TowerCellIconLightSharpDuotone,
    "regular": TowerCellIconRegularSharpDuotone,
    "solid": TowerCellIconSolidSharpDuotone,
    "thin": TowerCellIconThinSharpDuotone,
  },
};

export const TowerCellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
