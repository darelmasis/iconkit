import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrumpetIconLight as TrumpetIconLightClassic, TrumpetIconRegular as TrumpetIconRegularClassic, TrumpetIconSolid as TrumpetIconSolidClassic, TrumpetIconThin as TrumpetIconThinClassic } from "../static/classic/t.js";
import { TrumpetIconDefault as TrumpetIconDefaultDuotone, TrumpetIconLight as TrumpetIconLightDuotone, TrumpetIconRegular as TrumpetIconRegularDuotone, TrumpetIconThin as TrumpetIconThinDuotone } from "../static/duotone/t.js";
import { TrumpetIconLight as TrumpetIconLightSharp, TrumpetIconRegular as TrumpetIconRegularSharp, TrumpetIconSolid as TrumpetIconSolidSharp, TrumpetIconThin as TrumpetIconThinSharp } from "../static/sharp/t.js";
import { TrumpetIconLight as TrumpetIconLightSharpDuotone, TrumpetIconRegular as TrumpetIconRegularSharpDuotone, TrumpetIconSolid as TrumpetIconSolidSharpDuotone, TrumpetIconThin as TrumpetIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrumpetIconLightClassic,
    "regular": TrumpetIconRegularClassic,
    "solid": TrumpetIconSolidClassic,
    "thin": TrumpetIconThinClassic,
  },
  "duotone": {
    "default": TrumpetIconDefaultDuotone,
    "light": TrumpetIconLightDuotone,
    "regular": TrumpetIconRegularDuotone,
    "thin": TrumpetIconThinDuotone,
  },
  "sharp": {
    "light": TrumpetIconLightSharp,
    "regular": TrumpetIconRegularSharp,
    "solid": TrumpetIconSolidSharp,
    "thin": TrumpetIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrumpetIconLightSharpDuotone,
    "regular": TrumpetIconRegularSharpDuotone,
    "solid": TrumpetIconSolidSharpDuotone,
    "thin": TrumpetIconThinSharpDuotone,
  },
};

export const TrumpetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
