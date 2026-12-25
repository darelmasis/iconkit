import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BallYarnIconLight as BallYarnIconLightClassic, BallYarnIconRegular as BallYarnIconRegularClassic, BallYarnIconSolid as BallYarnIconSolidClassic, BallYarnIconThin as BallYarnIconThinClassic } from "../static/classic/b.js";
import { BallYarnIconDefault as BallYarnIconDefaultDuotone, BallYarnIconLight as BallYarnIconLightDuotone, BallYarnIconRegular as BallYarnIconRegularDuotone, BallYarnIconThin as BallYarnIconThinDuotone } from "../static/duotone/b.js";
import { BallYarnIconLight as BallYarnIconLightSharp, BallYarnIconRegular as BallYarnIconRegularSharp, BallYarnIconSolid as BallYarnIconSolidSharp, BallYarnIconThin as BallYarnIconThinSharp } from "../static/sharp/b.js";
import { BallYarnIconLight as BallYarnIconLightSharpDuotone, BallYarnIconRegular as BallYarnIconRegularSharpDuotone, BallYarnIconSolid as BallYarnIconSolidSharpDuotone, BallYarnIconThin as BallYarnIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BallYarnIconLightClassic,
    "regular": BallYarnIconRegularClassic,
    "solid": BallYarnIconSolidClassic,
    "thin": BallYarnIconThinClassic,
  },
  "duotone": {
    "default": BallYarnIconDefaultDuotone,
    "light": BallYarnIconLightDuotone,
    "regular": BallYarnIconRegularDuotone,
    "thin": BallYarnIconThinDuotone,
  },
  "sharp": {
    "light": BallYarnIconLightSharp,
    "regular": BallYarnIconRegularSharp,
    "solid": BallYarnIconSolidSharp,
    "thin": BallYarnIconThinSharp,
  },
  "sharp-duotone": {
    "light": BallYarnIconLightSharpDuotone,
    "regular": BallYarnIconRegularSharpDuotone,
    "solid": BallYarnIconSolidSharpDuotone,
    "thin": BallYarnIconThinSharpDuotone,
  },
};

export const BallYarnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
