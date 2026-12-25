import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BridgeCircleXmarkIconLight as BridgeCircleXmarkIconLightClassic, BridgeCircleXmarkIconRegular as BridgeCircleXmarkIconRegularClassic, BridgeCircleXmarkIconSolid as BridgeCircleXmarkIconSolidClassic, BridgeCircleXmarkIconThin as BridgeCircleXmarkIconThinClassic } from "../static/classic/b.js";
import { BridgeCircleXmarkIconDefault as BridgeCircleXmarkIconDefaultDuotone, BridgeCircleXmarkIconLight as BridgeCircleXmarkIconLightDuotone, BridgeCircleXmarkIconRegular as BridgeCircleXmarkIconRegularDuotone, BridgeCircleXmarkIconThin as BridgeCircleXmarkIconThinDuotone } from "../static/duotone/b.js";
import { BridgeCircleXmarkIconLight as BridgeCircleXmarkIconLightSharp, BridgeCircleXmarkIconRegular as BridgeCircleXmarkIconRegularSharp, BridgeCircleXmarkIconSolid as BridgeCircleXmarkIconSolidSharp, BridgeCircleXmarkIconThin as BridgeCircleXmarkIconThinSharp } from "../static/sharp/b.js";
import { BridgeCircleXmarkIconLight as BridgeCircleXmarkIconLightSharpDuotone, BridgeCircleXmarkIconRegular as BridgeCircleXmarkIconRegularSharpDuotone, BridgeCircleXmarkIconSolid as BridgeCircleXmarkIconSolidSharpDuotone, BridgeCircleXmarkIconThin as BridgeCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BridgeCircleXmarkIconLightClassic,
    "regular": BridgeCircleXmarkIconRegularClassic,
    "solid": BridgeCircleXmarkIconSolidClassic,
    "thin": BridgeCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": BridgeCircleXmarkIconDefaultDuotone,
    "light": BridgeCircleXmarkIconLightDuotone,
    "regular": BridgeCircleXmarkIconRegularDuotone,
    "thin": BridgeCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": BridgeCircleXmarkIconLightSharp,
    "regular": BridgeCircleXmarkIconRegularSharp,
    "solid": BridgeCircleXmarkIconSolidSharp,
    "thin": BridgeCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": BridgeCircleXmarkIconLightSharpDuotone,
    "regular": BridgeCircleXmarkIconRegularSharpDuotone,
    "solid": BridgeCircleXmarkIconSolidSharpDuotone,
    "thin": BridgeCircleXmarkIconThinSharpDuotone,
  },
};

export const BridgeCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
