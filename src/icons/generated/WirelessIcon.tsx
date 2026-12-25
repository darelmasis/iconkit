import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WirelessIconLight as WirelessIconLightClassic, WirelessIconRegular as WirelessIconRegularClassic, WirelessIconSolid as WirelessIconSolidClassic, WirelessIconThin as WirelessIconThinClassic } from "../static/classic/w.js";
import { WirelessIconDefault as WirelessIconDefaultDuotone, WirelessIconLight as WirelessIconLightDuotone, WirelessIconRegular as WirelessIconRegularDuotone, WirelessIconThin as WirelessIconThinDuotone } from "../static/duotone/w.js";
import { WirelessIconLight as WirelessIconLightSharp, WirelessIconRegular as WirelessIconRegularSharp, WirelessIconSolid as WirelessIconSolidSharp, WirelessIconThin as WirelessIconThinSharp } from "../static/sharp/w.js";
import { WirelessIconLight as WirelessIconLightSharpDuotone, WirelessIconRegular as WirelessIconRegularSharpDuotone, WirelessIconSolid as WirelessIconSolidSharpDuotone, WirelessIconThin as WirelessIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WirelessIconLightClassic,
    "regular": WirelessIconRegularClassic,
    "solid": WirelessIconSolidClassic,
    "thin": WirelessIconThinClassic,
  },
  "duotone": {
    "default": WirelessIconDefaultDuotone,
    "light": WirelessIconLightDuotone,
    "regular": WirelessIconRegularDuotone,
    "thin": WirelessIconThinDuotone,
  },
  "sharp": {
    "light": WirelessIconLightSharp,
    "regular": WirelessIconRegularSharp,
    "solid": WirelessIconSolidSharp,
    "thin": WirelessIconThinSharp,
  },
  "sharp-duotone": {
    "light": WirelessIconLightSharpDuotone,
    "regular": WirelessIconRegularSharpDuotone,
    "solid": WirelessIconSolidSharpDuotone,
    "thin": WirelessIconThinSharpDuotone,
  },
};

export const WirelessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
