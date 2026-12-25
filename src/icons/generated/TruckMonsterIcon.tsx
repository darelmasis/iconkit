import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckMonsterIconLight as TruckMonsterIconLightClassic, TruckMonsterIconRegular as TruckMonsterIconRegularClassic, TruckMonsterIconSolid as TruckMonsterIconSolidClassic, TruckMonsterIconThin as TruckMonsterIconThinClassic } from "../static/classic/t.js";
import { TruckMonsterIconDefault as TruckMonsterIconDefaultDuotone, TruckMonsterIconLight as TruckMonsterIconLightDuotone, TruckMonsterIconRegular as TruckMonsterIconRegularDuotone, TruckMonsterIconThin as TruckMonsterIconThinDuotone } from "../static/duotone/t.js";
import { TruckMonsterIconLight as TruckMonsterIconLightSharp, TruckMonsterIconRegular as TruckMonsterIconRegularSharp, TruckMonsterIconSolid as TruckMonsterIconSolidSharp, TruckMonsterIconThin as TruckMonsterIconThinSharp } from "../static/sharp/t.js";
import { TruckMonsterIconLight as TruckMonsterIconLightSharpDuotone, TruckMonsterIconRegular as TruckMonsterIconRegularSharpDuotone, TruckMonsterIconSolid as TruckMonsterIconSolidSharpDuotone, TruckMonsterIconThin as TruckMonsterIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckMonsterIconLightClassic,
    "regular": TruckMonsterIconRegularClassic,
    "solid": TruckMonsterIconSolidClassic,
    "thin": TruckMonsterIconThinClassic,
  },
  "duotone": {
    "default": TruckMonsterIconDefaultDuotone,
    "light": TruckMonsterIconLightDuotone,
    "regular": TruckMonsterIconRegularDuotone,
    "thin": TruckMonsterIconThinDuotone,
  },
  "sharp": {
    "light": TruckMonsterIconLightSharp,
    "regular": TruckMonsterIconRegularSharp,
    "solid": TruckMonsterIconSolidSharp,
    "thin": TruckMonsterIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckMonsterIconLightSharpDuotone,
    "regular": TruckMonsterIconRegularSharpDuotone,
    "solid": TruckMonsterIconSolidSharpDuotone,
    "thin": TruckMonsterIconThinSharpDuotone,
  },
};

export const TruckMonsterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
