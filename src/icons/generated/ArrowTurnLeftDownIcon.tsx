import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTurnLeftDownIconLight as ArrowTurnLeftDownIconLightClassic, ArrowTurnLeftDownIconRegular as ArrowTurnLeftDownIconRegularClassic, ArrowTurnLeftDownIconSolid as ArrowTurnLeftDownIconSolidClassic, ArrowTurnLeftDownIconThin as ArrowTurnLeftDownIconThinClassic } from "../static/classic/a.js";
import { ArrowTurnLeftDownIconDefault as ArrowTurnLeftDownIconDefaultDuotone, ArrowTurnLeftDownIconLight as ArrowTurnLeftDownIconLightDuotone, ArrowTurnLeftDownIconRegular as ArrowTurnLeftDownIconRegularDuotone, ArrowTurnLeftDownIconThin as ArrowTurnLeftDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTurnLeftDownIconLight as ArrowTurnLeftDownIconLightSharp, ArrowTurnLeftDownIconRegular as ArrowTurnLeftDownIconRegularSharp, ArrowTurnLeftDownIconSolid as ArrowTurnLeftDownIconSolidSharp, ArrowTurnLeftDownIconThin as ArrowTurnLeftDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowTurnLeftDownIconLight as ArrowTurnLeftDownIconLightSharpDuotone, ArrowTurnLeftDownIconRegular as ArrowTurnLeftDownIconRegularSharpDuotone, ArrowTurnLeftDownIconSolid as ArrowTurnLeftDownIconSolidSharpDuotone, ArrowTurnLeftDownIconThin as ArrowTurnLeftDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTurnLeftDownIconLightClassic,
    "regular": ArrowTurnLeftDownIconRegularClassic,
    "solid": ArrowTurnLeftDownIconSolidClassic,
    "thin": ArrowTurnLeftDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowTurnLeftDownIconDefaultDuotone,
    "light": ArrowTurnLeftDownIconLightDuotone,
    "regular": ArrowTurnLeftDownIconRegularDuotone,
    "thin": ArrowTurnLeftDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTurnLeftDownIconLightSharp,
    "regular": ArrowTurnLeftDownIconRegularSharp,
    "solid": ArrowTurnLeftDownIconSolidSharp,
    "thin": ArrowTurnLeftDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTurnLeftDownIconLightSharpDuotone,
    "regular": ArrowTurnLeftDownIconRegularSharpDuotone,
    "solid": ArrowTurnLeftDownIconSolidSharpDuotone,
    "thin": ArrowTurnLeftDownIconThinSharpDuotone,
  },
};

export const ArrowTurnLeftDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
