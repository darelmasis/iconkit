import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToriiGateIconLight as ToriiGateIconLightClassic, ToriiGateIconRegular as ToriiGateIconRegularClassic, ToriiGateIconSolid as ToriiGateIconSolidClassic, ToriiGateIconThin as ToriiGateIconThinClassic } from "../static/classic/t.js";
import { ToriiGateIconDefault as ToriiGateIconDefaultDuotone, ToriiGateIconLight as ToriiGateIconLightDuotone, ToriiGateIconRegular as ToriiGateIconRegularDuotone, ToriiGateIconThin as ToriiGateIconThinDuotone } from "../static/duotone/t.js";
import { ToriiGateIconLight as ToriiGateIconLightSharp, ToriiGateIconRegular as ToriiGateIconRegularSharp, ToriiGateIconSolid as ToriiGateIconSolidSharp, ToriiGateIconThin as ToriiGateIconThinSharp } from "../static/sharp/t.js";
import { ToriiGateIconLight as ToriiGateIconLightSharpDuotone, ToriiGateIconRegular as ToriiGateIconRegularSharpDuotone, ToriiGateIconSolid as ToriiGateIconSolidSharpDuotone, ToriiGateIconThin as ToriiGateIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToriiGateIconLightClassic,
    "regular": ToriiGateIconRegularClassic,
    "solid": ToriiGateIconSolidClassic,
    "thin": ToriiGateIconThinClassic,
  },
  "duotone": {
    "default": ToriiGateIconDefaultDuotone,
    "light": ToriiGateIconLightDuotone,
    "regular": ToriiGateIconRegularDuotone,
    "thin": ToriiGateIconThinDuotone,
  },
  "sharp": {
    "light": ToriiGateIconLightSharp,
    "regular": ToriiGateIconRegularSharp,
    "solid": ToriiGateIconSolidSharp,
    "thin": ToriiGateIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToriiGateIconLightSharpDuotone,
    "regular": ToriiGateIconRegularSharpDuotone,
    "solid": ToriiGateIconSolidSharpDuotone,
    "thin": ToriiGateIconThinSharpDuotone,
  },
};

export const ToriiGateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
