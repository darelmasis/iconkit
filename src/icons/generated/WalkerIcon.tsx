import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WalkerIconLight as WalkerIconLightClassic, WalkerIconRegular as WalkerIconRegularClassic, WalkerIconSolid as WalkerIconSolidClassic, WalkerIconThin as WalkerIconThinClassic } from "../static/classic/w.js";
import { WalkerIconDefault as WalkerIconDefaultDuotone, WalkerIconLight as WalkerIconLightDuotone, WalkerIconRegular as WalkerIconRegularDuotone, WalkerIconThin as WalkerIconThinDuotone } from "../static/duotone/w.js";
import { WalkerIconLight as WalkerIconLightSharp, WalkerIconRegular as WalkerIconRegularSharp, WalkerIconSolid as WalkerIconSolidSharp, WalkerIconThin as WalkerIconThinSharp } from "../static/sharp/w.js";
import { WalkerIconLight as WalkerIconLightSharpDuotone, WalkerIconRegular as WalkerIconRegularSharpDuotone, WalkerIconSolid as WalkerIconSolidSharpDuotone, WalkerIconThin as WalkerIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WalkerIconLightClassic,
    "regular": WalkerIconRegularClassic,
    "solid": WalkerIconSolidClassic,
    "thin": WalkerIconThinClassic,
  },
  "duotone": {
    "default": WalkerIconDefaultDuotone,
    "light": WalkerIconLightDuotone,
    "regular": WalkerIconRegularDuotone,
    "thin": WalkerIconThinDuotone,
  },
  "sharp": {
    "light": WalkerIconLightSharp,
    "regular": WalkerIconRegularSharp,
    "solid": WalkerIconSolidSharp,
    "thin": WalkerIconThinSharp,
  },
  "sharp-duotone": {
    "light": WalkerIconLightSharpDuotone,
    "regular": WalkerIconRegularSharpDuotone,
    "solid": WalkerIconSolidSharpDuotone,
    "thin": WalkerIconThinSharpDuotone,
  },
};

export const WalkerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
