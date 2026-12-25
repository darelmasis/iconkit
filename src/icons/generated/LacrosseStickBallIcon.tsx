import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LacrosseStickBallIconLight as LacrosseStickBallIconLightClassic, LacrosseStickBallIconRegular as LacrosseStickBallIconRegularClassic, LacrosseStickBallIconSolid as LacrosseStickBallIconSolidClassic, LacrosseStickBallIconThin as LacrosseStickBallIconThinClassic } from "../static/classic/l.js";
import { LacrosseStickBallIconDefault as LacrosseStickBallIconDefaultDuotone, LacrosseStickBallIconLight as LacrosseStickBallIconLightDuotone, LacrosseStickBallIconRegular as LacrosseStickBallIconRegularDuotone, LacrosseStickBallIconThin as LacrosseStickBallIconThinDuotone } from "../static/duotone/l.js";
import { LacrosseStickBallIconLight as LacrosseStickBallIconLightSharp, LacrosseStickBallIconRegular as LacrosseStickBallIconRegularSharp, LacrosseStickBallIconSolid as LacrosseStickBallIconSolidSharp, LacrosseStickBallIconThin as LacrosseStickBallIconThinSharp } from "../static/sharp/l.js";
import { LacrosseStickBallIconLight as LacrosseStickBallIconLightSharpDuotone, LacrosseStickBallIconRegular as LacrosseStickBallIconRegularSharpDuotone, LacrosseStickBallIconSolid as LacrosseStickBallIconSolidSharpDuotone, LacrosseStickBallIconThin as LacrosseStickBallIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LacrosseStickBallIconLightClassic,
    "regular": LacrosseStickBallIconRegularClassic,
    "solid": LacrosseStickBallIconSolidClassic,
    "thin": LacrosseStickBallIconThinClassic,
  },
  "duotone": {
    "default": LacrosseStickBallIconDefaultDuotone,
    "light": LacrosseStickBallIconLightDuotone,
    "regular": LacrosseStickBallIconRegularDuotone,
    "thin": LacrosseStickBallIconThinDuotone,
  },
  "sharp": {
    "light": LacrosseStickBallIconLightSharp,
    "regular": LacrosseStickBallIconRegularSharp,
    "solid": LacrosseStickBallIconSolidSharp,
    "thin": LacrosseStickBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": LacrosseStickBallIconLightSharpDuotone,
    "regular": LacrosseStickBallIconRegularSharpDuotone,
    "solid": LacrosseStickBallIconSolidSharpDuotone,
    "thin": LacrosseStickBallIconThinSharpDuotone,
  },
};

export const LacrosseStickBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
