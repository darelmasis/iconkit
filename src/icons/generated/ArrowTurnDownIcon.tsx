import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTurnDownIconLight as ArrowTurnDownIconLightClassic, ArrowTurnDownIconRegular as ArrowTurnDownIconRegularClassic, ArrowTurnDownIconSolid as ArrowTurnDownIconSolidClassic, ArrowTurnDownIconThin as ArrowTurnDownIconThinClassic } from "../static/classic/a.js";
import { ArrowTurnDownIconDefault as ArrowTurnDownIconDefaultDuotone, ArrowTurnDownIconLight as ArrowTurnDownIconLightDuotone, ArrowTurnDownIconRegular as ArrowTurnDownIconRegularDuotone, ArrowTurnDownIconThin as ArrowTurnDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTurnDownIconLight as ArrowTurnDownIconLightSharp, ArrowTurnDownIconRegular as ArrowTurnDownIconRegularSharp, ArrowTurnDownIconSolid as ArrowTurnDownIconSolidSharp, ArrowTurnDownIconThin as ArrowTurnDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowTurnDownIconLight as ArrowTurnDownIconLightSharpDuotone, ArrowTurnDownIconRegular as ArrowTurnDownIconRegularSharpDuotone, ArrowTurnDownIconSolid as ArrowTurnDownIconSolidSharpDuotone, ArrowTurnDownIconThin as ArrowTurnDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTurnDownIconLightClassic,
    "regular": ArrowTurnDownIconRegularClassic,
    "solid": ArrowTurnDownIconSolidClassic,
    "thin": ArrowTurnDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowTurnDownIconDefaultDuotone,
    "light": ArrowTurnDownIconLightDuotone,
    "regular": ArrowTurnDownIconRegularDuotone,
    "thin": ArrowTurnDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTurnDownIconLightSharp,
    "regular": ArrowTurnDownIconRegularSharp,
    "solid": ArrowTurnDownIconSolidSharp,
    "thin": ArrowTurnDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTurnDownIconLightSharpDuotone,
    "regular": ArrowTurnDownIconRegularSharpDuotone,
    "solid": ArrowTurnDownIconSolidSharpDuotone,
    "thin": ArrowTurnDownIconThinSharpDuotone,
  },
};

export const ArrowTurnDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
