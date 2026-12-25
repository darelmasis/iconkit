import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BridgeCircleCheckIconLight as BridgeCircleCheckIconLightClassic, BridgeCircleCheckIconRegular as BridgeCircleCheckIconRegularClassic, BridgeCircleCheckIconSolid as BridgeCircleCheckIconSolidClassic, BridgeCircleCheckIconThin as BridgeCircleCheckIconThinClassic } from "../static/classic/b.js";
import { BridgeCircleCheckIconDefault as BridgeCircleCheckIconDefaultDuotone, BridgeCircleCheckIconLight as BridgeCircleCheckIconLightDuotone, BridgeCircleCheckIconRegular as BridgeCircleCheckIconRegularDuotone, BridgeCircleCheckIconThin as BridgeCircleCheckIconThinDuotone } from "../static/duotone/b.js";
import { BridgeCircleCheckIconLight as BridgeCircleCheckIconLightSharp, BridgeCircleCheckIconRegular as BridgeCircleCheckIconRegularSharp, BridgeCircleCheckIconSolid as BridgeCircleCheckIconSolidSharp, BridgeCircleCheckIconThin as BridgeCircleCheckIconThinSharp } from "../static/sharp/b.js";
import { BridgeCircleCheckIconLight as BridgeCircleCheckIconLightSharpDuotone, BridgeCircleCheckIconRegular as BridgeCircleCheckIconRegularSharpDuotone, BridgeCircleCheckIconSolid as BridgeCircleCheckIconSolidSharpDuotone, BridgeCircleCheckIconThin as BridgeCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BridgeCircleCheckIconLightClassic,
    "regular": BridgeCircleCheckIconRegularClassic,
    "solid": BridgeCircleCheckIconSolidClassic,
    "thin": BridgeCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": BridgeCircleCheckIconDefaultDuotone,
    "light": BridgeCircleCheckIconLightDuotone,
    "regular": BridgeCircleCheckIconRegularDuotone,
    "thin": BridgeCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": BridgeCircleCheckIconLightSharp,
    "regular": BridgeCircleCheckIconRegularSharp,
    "solid": BridgeCircleCheckIconSolidSharp,
    "thin": BridgeCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": BridgeCircleCheckIconLightSharpDuotone,
    "regular": BridgeCircleCheckIconRegularSharpDuotone,
    "solid": BridgeCircleCheckIconSolidSharpDuotone,
    "thin": BridgeCircleCheckIconThinSharpDuotone,
  },
};

export const BridgeCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
