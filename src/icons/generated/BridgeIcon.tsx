import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BridgeIconLight as BridgeIconLightClassic, BridgeIconRegular as BridgeIconRegularClassic, BridgeIconSolid as BridgeIconSolidClassic, BridgeIconThin as BridgeIconThinClassic } from "../static/classic/b.js";
import { BridgeIconDefault as BridgeIconDefaultDuotone, BridgeIconLight as BridgeIconLightDuotone, BridgeIconRegular as BridgeIconRegularDuotone, BridgeIconThin as BridgeIconThinDuotone } from "../static/duotone/b.js";
import { BridgeIconLight as BridgeIconLightSharp, BridgeIconRegular as BridgeIconRegularSharp, BridgeIconSolid as BridgeIconSolidSharp, BridgeIconThin as BridgeIconThinSharp } from "../static/sharp/b.js";
import { BridgeIconLight as BridgeIconLightSharpDuotone, BridgeIconRegular as BridgeIconRegularSharpDuotone, BridgeIconSolid as BridgeIconSolidSharpDuotone, BridgeIconThin as BridgeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BridgeIconLightClassic,
    "regular": BridgeIconRegularClassic,
    "solid": BridgeIconSolidClassic,
    "thin": BridgeIconThinClassic,
  },
  "duotone": {
    "default": BridgeIconDefaultDuotone,
    "light": BridgeIconLightDuotone,
    "regular": BridgeIconRegularDuotone,
    "thin": BridgeIconThinDuotone,
  },
  "sharp": {
    "light": BridgeIconLightSharp,
    "regular": BridgeIconRegularSharp,
    "solid": BridgeIconSolidSharp,
    "thin": BridgeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BridgeIconLightSharpDuotone,
    "regular": BridgeIconRegularSharpDuotone,
    "solid": BridgeIconSolidSharpDuotone,
    "thin": BridgeIconThinSharpDuotone,
  },
};

export const BridgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
