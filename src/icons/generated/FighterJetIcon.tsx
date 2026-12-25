import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FighterJetIconLight as FighterJetIconLightClassic, FighterJetIconRegular as FighterJetIconRegularClassic, FighterJetIconSolid as FighterJetIconSolidClassic, FighterJetIconThin as FighterJetIconThinClassic } from "../static/classic/f.js";
import { FighterJetIconDefault as FighterJetIconDefaultDuotone, FighterJetIconLight as FighterJetIconLightDuotone, FighterJetIconRegular as FighterJetIconRegularDuotone, FighterJetIconThin as FighterJetIconThinDuotone } from "../static/duotone/f.js";
import { FighterJetIconLight as FighterJetIconLightSharp, FighterJetIconRegular as FighterJetIconRegularSharp, FighterJetIconSolid as FighterJetIconSolidSharp, FighterJetIconThin as FighterJetIconThinSharp } from "../static/sharp/f.js";
import { FighterJetIconLight as FighterJetIconLightSharpDuotone, FighterJetIconRegular as FighterJetIconRegularSharpDuotone, FighterJetIconSolid as FighterJetIconSolidSharpDuotone, FighterJetIconThin as FighterJetIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FighterJetIconLightClassic,
    "regular": FighterJetIconRegularClassic,
    "solid": FighterJetIconSolidClassic,
    "thin": FighterJetIconThinClassic,
  },
  "duotone": {
    "default": FighterJetIconDefaultDuotone,
    "light": FighterJetIconLightDuotone,
    "regular": FighterJetIconRegularDuotone,
    "thin": FighterJetIconThinDuotone,
  },
  "sharp": {
    "light": FighterJetIconLightSharp,
    "regular": FighterJetIconRegularSharp,
    "solid": FighterJetIconSolidSharp,
    "thin": FighterJetIconThinSharp,
  },
  "sharp-duotone": {
    "light": FighterJetIconLightSharpDuotone,
    "regular": FighterJetIconRegularSharpDuotone,
    "solid": FighterJetIconSolidSharpDuotone,
    "thin": FighterJetIconThinSharpDuotone,
  },
};

export const FighterJetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
