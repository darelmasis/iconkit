import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BridgeCircleExclamationIconLight as BridgeCircleExclamationIconLightClassic, BridgeCircleExclamationIconRegular as BridgeCircleExclamationIconRegularClassic, BridgeCircleExclamationIconSolid as BridgeCircleExclamationIconSolidClassic, BridgeCircleExclamationIconThin as BridgeCircleExclamationIconThinClassic } from "../static/classic/b.js";
import { BridgeCircleExclamationIconDefault as BridgeCircleExclamationIconDefaultDuotone, BridgeCircleExclamationIconLight as BridgeCircleExclamationIconLightDuotone, BridgeCircleExclamationIconRegular as BridgeCircleExclamationIconRegularDuotone, BridgeCircleExclamationIconThin as BridgeCircleExclamationIconThinDuotone } from "../static/duotone/b.js";
import { BridgeCircleExclamationIconLight as BridgeCircleExclamationIconLightSharp, BridgeCircleExclamationIconRegular as BridgeCircleExclamationIconRegularSharp, BridgeCircleExclamationIconSolid as BridgeCircleExclamationIconSolidSharp, BridgeCircleExclamationIconThin as BridgeCircleExclamationIconThinSharp } from "../static/sharp/b.js";
import { BridgeCircleExclamationIconLight as BridgeCircleExclamationIconLightSharpDuotone, BridgeCircleExclamationIconRegular as BridgeCircleExclamationIconRegularSharpDuotone, BridgeCircleExclamationIconSolid as BridgeCircleExclamationIconSolidSharpDuotone, BridgeCircleExclamationIconThin as BridgeCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BridgeCircleExclamationIconLightClassic,
    "regular": BridgeCircleExclamationIconRegularClassic,
    "solid": BridgeCircleExclamationIconSolidClassic,
    "thin": BridgeCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": BridgeCircleExclamationIconDefaultDuotone,
    "light": BridgeCircleExclamationIconLightDuotone,
    "regular": BridgeCircleExclamationIconRegularDuotone,
    "thin": BridgeCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": BridgeCircleExclamationIconLightSharp,
    "regular": BridgeCircleExclamationIconRegularSharp,
    "solid": BridgeCircleExclamationIconSolidSharp,
    "thin": BridgeCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": BridgeCircleExclamationIconLightSharpDuotone,
    "regular": BridgeCircleExclamationIconRegularSharpDuotone,
    "solid": BridgeCircleExclamationIconSolidSharpDuotone,
    "thin": BridgeCircleExclamationIconThinSharpDuotone,
  },
};

export const BridgeCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
