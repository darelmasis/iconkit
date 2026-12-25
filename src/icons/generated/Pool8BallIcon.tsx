import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Pool8BallIconLight as Pool8BallIconLightClassic, Pool8BallIconRegular as Pool8BallIconRegularClassic, Pool8BallIconSolid as Pool8BallIconSolidClassic, Pool8BallIconThin as Pool8BallIconThinClassic } from "../static/classic/p.js";
import { Pool8BallIconDefault as Pool8BallIconDefaultDuotone, Pool8BallIconLight as Pool8BallIconLightDuotone, Pool8BallIconRegular as Pool8BallIconRegularDuotone, Pool8BallIconThin as Pool8BallIconThinDuotone } from "../static/duotone/p.js";
import { Pool8BallIconLight as Pool8BallIconLightSharp, Pool8BallIconRegular as Pool8BallIconRegularSharp, Pool8BallIconSolid as Pool8BallIconSolidSharp, Pool8BallIconThin as Pool8BallIconThinSharp } from "../static/sharp/p.js";
import { Pool8BallIconLight as Pool8BallIconLightSharpDuotone, Pool8BallIconRegular as Pool8BallIconRegularSharpDuotone, Pool8BallIconSolid as Pool8BallIconSolidSharpDuotone, Pool8BallIconThin as Pool8BallIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Pool8BallIconLightClassic,
    "regular": Pool8BallIconRegularClassic,
    "solid": Pool8BallIconSolidClassic,
    "thin": Pool8BallIconThinClassic,
  },
  "duotone": {
    "default": Pool8BallIconDefaultDuotone,
    "light": Pool8BallIconLightDuotone,
    "regular": Pool8BallIconRegularDuotone,
    "thin": Pool8BallIconThinDuotone,
  },
  "sharp": {
    "light": Pool8BallIconLightSharp,
    "regular": Pool8BallIconRegularSharp,
    "solid": Pool8BallIconSolidSharp,
    "thin": Pool8BallIconThinSharp,
  },
  "sharp-duotone": {
    "light": Pool8BallIconLightSharpDuotone,
    "regular": Pool8BallIconRegularSharpDuotone,
    "solid": Pool8BallIconSolidSharpDuotone,
    "thin": Pool8BallIconThinSharpDuotone,
  },
};

export const Pool8BallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
