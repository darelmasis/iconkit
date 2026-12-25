import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrystalBallIconLight as CrystalBallIconLightClassic, CrystalBallIconRegular as CrystalBallIconRegularClassic, CrystalBallIconSolid as CrystalBallIconSolidClassic, CrystalBallIconThin as CrystalBallIconThinClassic } from "../static/classic/c.js";
import { CrystalBallIconDefault as CrystalBallIconDefaultDuotone, CrystalBallIconLight as CrystalBallIconLightDuotone, CrystalBallIconRegular as CrystalBallIconRegularDuotone, CrystalBallIconThin as CrystalBallIconThinDuotone } from "../static/duotone/c.js";
import { CrystalBallIconLight as CrystalBallIconLightSharp, CrystalBallIconRegular as CrystalBallIconRegularSharp, CrystalBallIconSolid as CrystalBallIconSolidSharp, CrystalBallIconThin as CrystalBallIconThinSharp } from "../static/sharp/c.js";
import { CrystalBallIconLight as CrystalBallIconLightSharpDuotone, CrystalBallIconRegular as CrystalBallIconRegularSharpDuotone, CrystalBallIconSolid as CrystalBallIconSolidSharpDuotone, CrystalBallIconThin as CrystalBallIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrystalBallIconLightClassic,
    "regular": CrystalBallIconRegularClassic,
    "solid": CrystalBallIconSolidClassic,
    "thin": CrystalBallIconThinClassic,
  },
  "duotone": {
    "default": CrystalBallIconDefaultDuotone,
    "light": CrystalBallIconLightDuotone,
    "regular": CrystalBallIconRegularDuotone,
    "thin": CrystalBallIconThinDuotone,
  },
  "sharp": {
    "light": CrystalBallIconLightSharp,
    "regular": CrystalBallIconRegularSharp,
    "solid": CrystalBallIconSolidSharp,
    "thin": CrystalBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrystalBallIconLightSharpDuotone,
    "regular": CrystalBallIconRegularSharpDuotone,
    "solid": CrystalBallIconSolidSharpDuotone,
    "thin": CrystalBallIconThinSharpDuotone,
  },
};

export const CrystalBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
