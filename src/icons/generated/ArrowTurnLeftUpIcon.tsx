import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTurnLeftUpIconLight as ArrowTurnLeftUpIconLightClassic, ArrowTurnLeftUpIconRegular as ArrowTurnLeftUpIconRegularClassic, ArrowTurnLeftUpIconSolid as ArrowTurnLeftUpIconSolidClassic, ArrowTurnLeftUpIconThin as ArrowTurnLeftUpIconThinClassic } from "../static/classic/a.js";
import { ArrowTurnLeftUpIconDefault as ArrowTurnLeftUpIconDefaultDuotone, ArrowTurnLeftUpIconLight as ArrowTurnLeftUpIconLightDuotone, ArrowTurnLeftUpIconRegular as ArrowTurnLeftUpIconRegularDuotone, ArrowTurnLeftUpIconThin as ArrowTurnLeftUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTurnLeftUpIconLight as ArrowTurnLeftUpIconLightSharp, ArrowTurnLeftUpIconRegular as ArrowTurnLeftUpIconRegularSharp, ArrowTurnLeftUpIconSolid as ArrowTurnLeftUpIconSolidSharp, ArrowTurnLeftUpIconThin as ArrowTurnLeftUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowTurnLeftUpIconLight as ArrowTurnLeftUpIconLightSharpDuotone, ArrowTurnLeftUpIconRegular as ArrowTurnLeftUpIconRegularSharpDuotone, ArrowTurnLeftUpIconSolid as ArrowTurnLeftUpIconSolidSharpDuotone, ArrowTurnLeftUpIconThin as ArrowTurnLeftUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTurnLeftUpIconLightClassic,
    "regular": ArrowTurnLeftUpIconRegularClassic,
    "solid": ArrowTurnLeftUpIconSolidClassic,
    "thin": ArrowTurnLeftUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowTurnLeftUpIconDefaultDuotone,
    "light": ArrowTurnLeftUpIconLightDuotone,
    "regular": ArrowTurnLeftUpIconRegularDuotone,
    "thin": ArrowTurnLeftUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTurnLeftUpIconLightSharp,
    "regular": ArrowTurnLeftUpIconRegularSharp,
    "solid": ArrowTurnLeftUpIconSolidSharp,
    "thin": ArrowTurnLeftUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTurnLeftUpIconLightSharpDuotone,
    "regular": ArrowTurnLeftUpIconRegularSharpDuotone,
    "solid": ArrowTurnLeftUpIconSolidSharpDuotone,
    "thin": ArrowTurnLeftUpIconThinSharpDuotone,
  },
};

export const ArrowTurnLeftUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
