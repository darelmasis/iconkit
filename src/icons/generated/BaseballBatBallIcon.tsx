import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BaseballBatBallIconLight as BaseballBatBallIconLightClassic, BaseballBatBallIconRegular as BaseballBatBallIconRegularClassic, BaseballBatBallIconSolid as BaseballBatBallIconSolidClassic, BaseballBatBallIconThin as BaseballBatBallIconThinClassic } from "../static/classic/b.js";
import { BaseballBatBallIconDefault as BaseballBatBallIconDefaultDuotone, BaseballBatBallIconLight as BaseballBatBallIconLightDuotone, BaseballBatBallIconRegular as BaseballBatBallIconRegularDuotone, BaseballBatBallIconThin as BaseballBatBallIconThinDuotone } from "../static/duotone/b.js";
import { BaseballBatBallIconLight as BaseballBatBallIconLightSharp, BaseballBatBallIconRegular as BaseballBatBallIconRegularSharp, BaseballBatBallIconSolid as BaseballBatBallIconSolidSharp, BaseballBatBallIconThin as BaseballBatBallIconThinSharp } from "../static/sharp/b.js";
import { BaseballBatBallIconLight as BaseballBatBallIconLightSharpDuotone, BaseballBatBallIconRegular as BaseballBatBallIconRegularSharpDuotone, BaseballBatBallIconSolid as BaseballBatBallIconSolidSharpDuotone, BaseballBatBallIconThin as BaseballBatBallIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BaseballBatBallIconLightClassic,
    "regular": BaseballBatBallIconRegularClassic,
    "solid": BaseballBatBallIconSolidClassic,
    "thin": BaseballBatBallIconThinClassic,
  },
  "duotone": {
    "default": BaseballBatBallIconDefaultDuotone,
    "light": BaseballBatBallIconLightDuotone,
    "regular": BaseballBatBallIconRegularDuotone,
    "thin": BaseballBatBallIconThinDuotone,
  },
  "sharp": {
    "light": BaseballBatBallIconLightSharp,
    "regular": BaseballBatBallIconRegularSharp,
    "solid": BaseballBatBallIconSolidSharp,
    "thin": BaseballBatBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": BaseballBatBallIconLightSharpDuotone,
    "regular": BaseballBatBallIconRegularSharpDuotone,
    "solid": BaseballBatBallIconSolidSharpDuotone,
    "thin": BaseballBatBallIconThinSharpDuotone,
  },
};

export const BaseballBatBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
