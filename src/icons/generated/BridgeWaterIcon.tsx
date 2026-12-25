import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BridgeWaterIconLight as BridgeWaterIconLightClassic, BridgeWaterIconRegular as BridgeWaterIconRegularClassic, BridgeWaterIconSolid as BridgeWaterIconSolidClassic, BridgeWaterIconThin as BridgeWaterIconThinClassic } from "../static/classic/b.js";
import { BridgeWaterIconDefault as BridgeWaterIconDefaultDuotone, BridgeWaterIconLight as BridgeWaterIconLightDuotone, BridgeWaterIconRegular as BridgeWaterIconRegularDuotone, BridgeWaterIconThin as BridgeWaterIconThinDuotone } from "../static/duotone/b.js";
import { BridgeWaterIconLight as BridgeWaterIconLightSharp, BridgeWaterIconRegular as BridgeWaterIconRegularSharp, BridgeWaterIconSolid as BridgeWaterIconSolidSharp, BridgeWaterIconThin as BridgeWaterIconThinSharp } from "../static/sharp/b.js";
import { BridgeWaterIconLight as BridgeWaterIconLightSharpDuotone, BridgeWaterIconRegular as BridgeWaterIconRegularSharpDuotone, BridgeWaterIconSolid as BridgeWaterIconSolidSharpDuotone, BridgeWaterIconThin as BridgeWaterIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BridgeWaterIconLightClassic,
    "regular": BridgeWaterIconRegularClassic,
    "solid": BridgeWaterIconSolidClassic,
    "thin": BridgeWaterIconThinClassic,
  },
  "duotone": {
    "default": BridgeWaterIconDefaultDuotone,
    "light": BridgeWaterIconLightDuotone,
    "regular": BridgeWaterIconRegularDuotone,
    "thin": BridgeWaterIconThinDuotone,
  },
  "sharp": {
    "light": BridgeWaterIconLightSharp,
    "regular": BridgeWaterIconRegularSharp,
    "solid": BridgeWaterIconSolidSharp,
    "thin": BridgeWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": BridgeWaterIconLightSharpDuotone,
    "regular": BridgeWaterIconRegularSharpDuotone,
    "solid": BridgeWaterIconSolidSharpDuotone,
    "thin": BridgeWaterIconThinSharpDuotone,
  },
};

export const BridgeWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
