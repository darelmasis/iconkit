import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TowerControlIconLight as TowerControlIconLightClassic, TowerControlIconRegular as TowerControlIconRegularClassic, TowerControlIconSolid as TowerControlIconSolidClassic, TowerControlIconThin as TowerControlIconThinClassic } from "../static/classic/t.js";
import { TowerControlIconDefault as TowerControlIconDefaultDuotone, TowerControlIconLight as TowerControlIconLightDuotone, TowerControlIconRegular as TowerControlIconRegularDuotone, TowerControlIconThin as TowerControlIconThinDuotone } from "../static/duotone/t.js";
import { TowerControlIconLight as TowerControlIconLightSharp, TowerControlIconRegular as TowerControlIconRegularSharp, TowerControlIconSolid as TowerControlIconSolidSharp, TowerControlIconThin as TowerControlIconThinSharp } from "../static/sharp/t.js";
import { TowerControlIconLight as TowerControlIconLightSharpDuotone, TowerControlIconRegular as TowerControlIconRegularSharpDuotone, TowerControlIconSolid as TowerControlIconSolidSharpDuotone, TowerControlIconThin as TowerControlIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TowerControlIconLightClassic,
    "regular": TowerControlIconRegularClassic,
    "solid": TowerControlIconSolidClassic,
    "thin": TowerControlIconThinClassic,
  },
  "duotone": {
    "default": TowerControlIconDefaultDuotone,
    "light": TowerControlIconLightDuotone,
    "regular": TowerControlIconRegularDuotone,
    "thin": TowerControlIconThinDuotone,
  },
  "sharp": {
    "light": TowerControlIconLightSharp,
    "regular": TowerControlIconRegularSharp,
    "solid": TowerControlIconSolidSharp,
    "thin": TowerControlIconThinSharp,
  },
  "sharp-duotone": {
    "light": TowerControlIconLightSharpDuotone,
    "regular": TowerControlIconRegularSharpDuotone,
    "solid": TowerControlIconSolidSharpDuotone,
    "thin": TowerControlIconThinSharpDuotone,
  },
};

export const TowerControlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
