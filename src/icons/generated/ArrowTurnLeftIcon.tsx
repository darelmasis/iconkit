import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTurnLeftIconLight as ArrowTurnLeftIconLightClassic, ArrowTurnLeftIconRegular as ArrowTurnLeftIconRegularClassic, ArrowTurnLeftIconSolid as ArrowTurnLeftIconSolidClassic, ArrowTurnLeftIconThin as ArrowTurnLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowTurnLeftIconDefault as ArrowTurnLeftIconDefaultDuotone, ArrowTurnLeftIconLight as ArrowTurnLeftIconLightDuotone, ArrowTurnLeftIconRegular as ArrowTurnLeftIconRegularDuotone, ArrowTurnLeftIconThin as ArrowTurnLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTurnLeftIconLight as ArrowTurnLeftIconLightSharp, ArrowTurnLeftIconRegular as ArrowTurnLeftIconRegularSharp, ArrowTurnLeftIconSolid as ArrowTurnLeftIconSolidSharp, ArrowTurnLeftIconThin as ArrowTurnLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowTurnLeftIconLight as ArrowTurnLeftIconLightSharpDuotone, ArrowTurnLeftIconRegular as ArrowTurnLeftIconRegularSharpDuotone, ArrowTurnLeftIconSolid as ArrowTurnLeftIconSolidSharpDuotone, ArrowTurnLeftIconThin as ArrowTurnLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTurnLeftIconLightClassic,
    "regular": ArrowTurnLeftIconRegularClassic,
    "solid": ArrowTurnLeftIconSolidClassic,
    "thin": ArrowTurnLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowTurnLeftIconDefaultDuotone,
    "light": ArrowTurnLeftIconLightDuotone,
    "regular": ArrowTurnLeftIconRegularDuotone,
    "thin": ArrowTurnLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTurnLeftIconLightSharp,
    "regular": ArrowTurnLeftIconRegularSharp,
    "solid": ArrowTurnLeftIconSolidSharp,
    "thin": ArrowTurnLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTurnLeftIconLightSharpDuotone,
    "regular": ArrowTurnLeftIconRegularSharpDuotone,
    "solid": ArrowTurnLeftIconSolidSharpDuotone,
    "thin": ArrowTurnLeftIconThinSharpDuotone,
  },
};

export const ArrowTurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
