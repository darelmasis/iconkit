import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BroadcastTowerIconLight as BroadcastTowerIconLightClassic, BroadcastTowerIconRegular as BroadcastTowerIconRegularClassic, BroadcastTowerIconSolid as BroadcastTowerIconSolidClassic, BroadcastTowerIconThin as BroadcastTowerIconThinClassic } from "../static/classic/b.js";
import { BroadcastTowerIconDefault as BroadcastTowerIconDefaultDuotone, BroadcastTowerIconLight as BroadcastTowerIconLightDuotone, BroadcastTowerIconRegular as BroadcastTowerIconRegularDuotone, BroadcastTowerIconThin as BroadcastTowerIconThinDuotone } from "../static/duotone/b.js";
import { BroadcastTowerIconLight as BroadcastTowerIconLightSharp, BroadcastTowerIconRegular as BroadcastTowerIconRegularSharp, BroadcastTowerIconSolid as BroadcastTowerIconSolidSharp, BroadcastTowerIconThin as BroadcastTowerIconThinSharp } from "../static/sharp/b.js";
import { BroadcastTowerIconLight as BroadcastTowerIconLightSharpDuotone, BroadcastTowerIconRegular as BroadcastTowerIconRegularSharpDuotone, BroadcastTowerIconSolid as BroadcastTowerIconSolidSharpDuotone, BroadcastTowerIconThin as BroadcastTowerIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BroadcastTowerIconLightClassic,
    "regular": BroadcastTowerIconRegularClassic,
    "solid": BroadcastTowerIconSolidClassic,
    "thin": BroadcastTowerIconThinClassic,
  },
  "duotone": {
    "default": BroadcastTowerIconDefaultDuotone,
    "light": BroadcastTowerIconLightDuotone,
    "regular": BroadcastTowerIconRegularDuotone,
    "thin": BroadcastTowerIconThinDuotone,
  },
  "sharp": {
    "light": BroadcastTowerIconLightSharp,
    "regular": BroadcastTowerIconRegularSharp,
    "solid": BroadcastTowerIconSolidSharp,
    "thin": BroadcastTowerIconThinSharp,
  },
  "sharp-duotone": {
    "light": BroadcastTowerIconLightSharpDuotone,
    "regular": BroadcastTowerIconRegularSharpDuotone,
    "solid": BroadcastTowerIconSolidSharpDuotone,
    "thin": BroadcastTowerIconThinSharpDuotone,
  },
};

export const BroadcastTowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
