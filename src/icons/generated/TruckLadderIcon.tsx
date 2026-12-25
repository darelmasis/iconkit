import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckLadderIconLight as TruckLadderIconLightClassic, TruckLadderIconRegular as TruckLadderIconRegularClassic, TruckLadderIconSolid as TruckLadderIconSolidClassic, TruckLadderIconThin as TruckLadderIconThinClassic } from "../static/classic/t.js";
import { TruckLadderIconDefault as TruckLadderIconDefaultDuotone, TruckLadderIconLight as TruckLadderIconLightDuotone, TruckLadderIconRegular as TruckLadderIconRegularDuotone, TruckLadderIconThin as TruckLadderIconThinDuotone } from "../static/duotone/t.js";
import { TruckLadderIconLight as TruckLadderIconLightSharp, TruckLadderIconRegular as TruckLadderIconRegularSharp, TruckLadderIconSolid as TruckLadderIconSolidSharp, TruckLadderIconThin as TruckLadderIconThinSharp } from "../static/sharp/t.js";
import { TruckLadderIconLight as TruckLadderIconLightSharpDuotone, TruckLadderIconRegular as TruckLadderIconRegularSharpDuotone, TruckLadderIconSolid as TruckLadderIconSolidSharpDuotone, TruckLadderIconThin as TruckLadderIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckLadderIconLightClassic,
    "regular": TruckLadderIconRegularClassic,
    "solid": TruckLadderIconSolidClassic,
    "thin": TruckLadderIconThinClassic,
  },
  "duotone": {
    "default": TruckLadderIconDefaultDuotone,
    "light": TruckLadderIconLightDuotone,
    "regular": TruckLadderIconRegularDuotone,
    "thin": TruckLadderIconThinDuotone,
  },
  "sharp": {
    "light": TruckLadderIconLightSharp,
    "regular": TruckLadderIconRegularSharp,
    "solid": TruckLadderIconSolidSharp,
    "thin": TruckLadderIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckLadderIconLightSharpDuotone,
    "regular": TruckLadderIconRegularSharpDuotone,
    "solid": TruckLadderIconSolidSharpDuotone,
    "thin": TruckLadderIconThinSharpDuotone,
  },
};

export const TruckLadderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
