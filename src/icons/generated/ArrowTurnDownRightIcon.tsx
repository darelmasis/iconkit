import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTurnDownRightIconLight as ArrowTurnDownRightIconLightClassic, ArrowTurnDownRightIconRegular as ArrowTurnDownRightIconRegularClassic, ArrowTurnDownRightIconSolid as ArrowTurnDownRightIconSolidClassic, ArrowTurnDownRightIconThin as ArrowTurnDownRightIconThinClassic } from "../static/classic/a.js";
import { ArrowTurnDownRightIconDefault as ArrowTurnDownRightIconDefaultDuotone, ArrowTurnDownRightIconLight as ArrowTurnDownRightIconLightDuotone, ArrowTurnDownRightIconRegular as ArrowTurnDownRightIconRegularDuotone, ArrowTurnDownRightIconThin as ArrowTurnDownRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTurnDownRightIconLight as ArrowTurnDownRightIconLightSharp, ArrowTurnDownRightIconRegular as ArrowTurnDownRightIconRegularSharp, ArrowTurnDownRightIconSolid as ArrowTurnDownRightIconSolidSharp, ArrowTurnDownRightIconThin as ArrowTurnDownRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowTurnDownRightIconLight as ArrowTurnDownRightIconLightSharpDuotone, ArrowTurnDownRightIconRegular as ArrowTurnDownRightIconRegularSharpDuotone, ArrowTurnDownRightIconSolid as ArrowTurnDownRightIconSolidSharpDuotone, ArrowTurnDownRightIconThin as ArrowTurnDownRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTurnDownRightIconLightClassic,
    "regular": ArrowTurnDownRightIconRegularClassic,
    "solid": ArrowTurnDownRightIconSolidClassic,
    "thin": ArrowTurnDownRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowTurnDownRightIconDefaultDuotone,
    "light": ArrowTurnDownRightIconLightDuotone,
    "regular": ArrowTurnDownRightIconRegularDuotone,
    "thin": ArrowTurnDownRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTurnDownRightIconLightSharp,
    "regular": ArrowTurnDownRightIconRegularSharp,
    "solid": ArrowTurnDownRightIconSolidSharp,
    "thin": ArrowTurnDownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTurnDownRightIconLightSharpDuotone,
    "regular": ArrowTurnDownRightIconRegularSharpDuotone,
    "solid": ArrowTurnDownRightIconSolidSharpDuotone,
    "thin": ArrowTurnDownRightIconThinSharpDuotone,
  },
};

export const ArrowTurnDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
