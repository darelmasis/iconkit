import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NetworkWiredIconLight as NetworkWiredIconLightClassic, NetworkWiredIconRegular as NetworkWiredIconRegularClassic, NetworkWiredIconSolid as NetworkWiredIconSolidClassic, NetworkWiredIconThin as NetworkWiredIconThinClassic } from "../static/classic/n.js";
import { NetworkWiredIconDefault as NetworkWiredIconDefaultDuotone, NetworkWiredIconLight as NetworkWiredIconLightDuotone, NetworkWiredIconRegular as NetworkWiredIconRegularDuotone, NetworkWiredIconThin as NetworkWiredIconThinDuotone } from "../static/duotone/n.js";
import { NetworkWiredIconLight as NetworkWiredIconLightSharp, NetworkWiredIconRegular as NetworkWiredIconRegularSharp, NetworkWiredIconSolid as NetworkWiredIconSolidSharp, NetworkWiredIconThin as NetworkWiredIconThinSharp } from "../static/sharp/n.js";
import { NetworkWiredIconLight as NetworkWiredIconLightSharpDuotone, NetworkWiredIconRegular as NetworkWiredIconRegularSharpDuotone, NetworkWiredIconSolid as NetworkWiredIconSolidSharpDuotone, NetworkWiredIconThin as NetworkWiredIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NetworkWiredIconLightClassic,
    "regular": NetworkWiredIconRegularClassic,
    "solid": NetworkWiredIconSolidClassic,
    "thin": NetworkWiredIconThinClassic,
  },
  "duotone": {
    "default": NetworkWiredIconDefaultDuotone,
    "light": NetworkWiredIconLightDuotone,
    "regular": NetworkWiredIconRegularDuotone,
    "thin": NetworkWiredIconThinDuotone,
  },
  "sharp": {
    "light": NetworkWiredIconLightSharp,
    "regular": NetworkWiredIconRegularSharp,
    "solid": NetworkWiredIconSolidSharp,
    "thin": NetworkWiredIconThinSharp,
  },
  "sharp-duotone": {
    "light": NetworkWiredIconLightSharpDuotone,
    "regular": NetworkWiredIconRegularSharpDuotone,
    "solid": NetworkWiredIconSolidSharpDuotone,
    "thin": NetworkWiredIconThinSharpDuotone,
  },
};

export const NetworkWiredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
