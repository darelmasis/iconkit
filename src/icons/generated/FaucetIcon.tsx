import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaucetIconLight as FaucetIconLightClassic, FaucetIconRegular as FaucetIconRegularClassic, FaucetIconSolid as FaucetIconSolidClassic, FaucetIconThin as FaucetIconThinClassic } from "../static/classic/f.js";
import { FaucetIconDefault as FaucetIconDefaultDuotone, FaucetIconLight as FaucetIconLightDuotone, FaucetIconRegular as FaucetIconRegularDuotone, FaucetIconThin as FaucetIconThinDuotone } from "../static/duotone/f.js";
import { FaucetIconLight as FaucetIconLightSharp, FaucetIconRegular as FaucetIconRegularSharp, FaucetIconSolid as FaucetIconSolidSharp, FaucetIconThin as FaucetIconThinSharp } from "../static/sharp/f.js";
import { FaucetIconLight as FaucetIconLightSharpDuotone, FaucetIconRegular as FaucetIconRegularSharpDuotone, FaucetIconSolid as FaucetIconSolidSharpDuotone, FaucetIconThin as FaucetIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaucetIconLightClassic,
    "regular": FaucetIconRegularClassic,
    "solid": FaucetIconSolidClassic,
    "thin": FaucetIconThinClassic,
  },
  "duotone": {
    "default": FaucetIconDefaultDuotone,
    "light": FaucetIconLightDuotone,
    "regular": FaucetIconRegularDuotone,
    "thin": FaucetIconThinDuotone,
  },
  "sharp": {
    "light": FaucetIconLightSharp,
    "regular": FaucetIconRegularSharp,
    "solid": FaucetIconSolidSharp,
    "thin": FaucetIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaucetIconLightSharpDuotone,
    "regular": FaucetIconRegularSharpDuotone,
    "solid": FaucetIconSolidSharpDuotone,
    "thin": FaucetIconThinSharpDuotone,
  },
};

export const FaucetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
