import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BridgeLockIconLight as BridgeLockIconLightClassic, BridgeLockIconRegular as BridgeLockIconRegularClassic, BridgeLockIconSolid as BridgeLockIconSolidClassic, BridgeLockIconThin as BridgeLockIconThinClassic } from "../static/classic/b.js";
import { BridgeLockIconDefault as BridgeLockIconDefaultDuotone, BridgeLockIconLight as BridgeLockIconLightDuotone, BridgeLockIconRegular as BridgeLockIconRegularDuotone, BridgeLockIconThin as BridgeLockIconThinDuotone } from "../static/duotone/b.js";
import { BridgeLockIconLight as BridgeLockIconLightSharp, BridgeLockIconRegular as BridgeLockIconRegularSharp, BridgeLockIconSolid as BridgeLockIconSolidSharp, BridgeLockIconThin as BridgeLockIconThinSharp } from "../static/sharp/b.js";
import { BridgeLockIconLight as BridgeLockIconLightSharpDuotone, BridgeLockIconRegular as BridgeLockIconRegularSharpDuotone, BridgeLockIconSolid as BridgeLockIconSolidSharpDuotone, BridgeLockIconThin as BridgeLockIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BridgeLockIconLightClassic,
    "regular": BridgeLockIconRegularClassic,
    "solid": BridgeLockIconSolidClassic,
    "thin": BridgeLockIconThinClassic,
  },
  "duotone": {
    "default": BridgeLockIconDefaultDuotone,
    "light": BridgeLockIconLightDuotone,
    "regular": BridgeLockIconRegularDuotone,
    "thin": BridgeLockIconThinDuotone,
  },
  "sharp": {
    "light": BridgeLockIconLightSharp,
    "regular": BridgeLockIconRegularSharp,
    "solid": BridgeLockIconSolidSharp,
    "thin": BridgeLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": BridgeLockIconLightSharpDuotone,
    "regular": BridgeLockIconRegularSharpDuotone,
    "solid": BridgeLockIconSolidSharpDuotone,
    "thin": BridgeLockIconThinSharpDuotone,
  },
};

export const BridgeLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
