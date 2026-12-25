import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RugbyBallIconLight as RugbyBallIconLightClassic, RugbyBallIconRegular as RugbyBallIconRegularClassic, RugbyBallIconSolid as RugbyBallIconSolidClassic, RugbyBallIconThin as RugbyBallIconThinClassic } from "../static/classic/r.js";
import { RugbyBallIconDefault as RugbyBallIconDefaultDuotone, RugbyBallIconLight as RugbyBallIconLightDuotone, RugbyBallIconRegular as RugbyBallIconRegularDuotone, RugbyBallIconThin as RugbyBallIconThinDuotone } from "../static/duotone/r.js";
import { RugbyBallIconLight as RugbyBallIconLightSharp, RugbyBallIconRegular as RugbyBallIconRegularSharp, RugbyBallIconSolid as RugbyBallIconSolidSharp, RugbyBallIconThin as RugbyBallIconThinSharp } from "../static/sharp/r.js";
import { RugbyBallIconLight as RugbyBallIconLightSharpDuotone, RugbyBallIconRegular as RugbyBallIconRegularSharpDuotone, RugbyBallIconSolid as RugbyBallIconSolidSharpDuotone, RugbyBallIconThin as RugbyBallIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RugbyBallIconLightClassic,
    "regular": RugbyBallIconRegularClassic,
    "solid": RugbyBallIconSolidClassic,
    "thin": RugbyBallIconThinClassic,
  },
  "duotone": {
    "default": RugbyBallIconDefaultDuotone,
    "light": RugbyBallIconLightDuotone,
    "regular": RugbyBallIconRegularDuotone,
    "thin": RugbyBallIconThinDuotone,
  },
  "sharp": {
    "light": RugbyBallIconLightSharp,
    "regular": RugbyBallIconRegularSharp,
    "solid": RugbyBallIconSolidSharp,
    "thin": RugbyBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": RugbyBallIconLightSharpDuotone,
    "regular": RugbyBallIconRegularSharpDuotone,
    "solid": RugbyBallIconSolidSharpDuotone,
    "thin": RugbyBallIconThinSharpDuotone,
  },
};

export const RugbyBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
