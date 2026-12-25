import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTurnRightIconLight as ArrowTurnRightIconLightClassic, ArrowTurnRightIconRegular as ArrowTurnRightIconRegularClassic, ArrowTurnRightIconSolid as ArrowTurnRightIconSolidClassic, ArrowTurnRightIconThin as ArrowTurnRightIconThinClassic } from "../static/classic/a.js";
import { ArrowTurnRightIconDefault as ArrowTurnRightIconDefaultDuotone, ArrowTurnRightIconLight as ArrowTurnRightIconLightDuotone, ArrowTurnRightIconRegular as ArrowTurnRightIconRegularDuotone, ArrowTurnRightIconThin as ArrowTurnRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTurnRightIconLight as ArrowTurnRightIconLightSharp, ArrowTurnRightIconRegular as ArrowTurnRightIconRegularSharp, ArrowTurnRightIconSolid as ArrowTurnRightIconSolidSharp, ArrowTurnRightIconThin as ArrowTurnRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowTurnRightIconLight as ArrowTurnRightIconLightSharpDuotone, ArrowTurnRightIconRegular as ArrowTurnRightIconRegularSharpDuotone, ArrowTurnRightIconSolid as ArrowTurnRightIconSolidSharpDuotone, ArrowTurnRightIconThin as ArrowTurnRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTurnRightIconLightClassic,
    "regular": ArrowTurnRightIconRegularClassic,
    "solid": ArrowTurnRightIconSolidClassic,
    "thin": ArrowTurnRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowTurnRightIconDefaultDuotone,
    "light": ArrowTurnRightIconLightDuotone,
    "regular": ArrowTurnRightIconRegularDuotone,
    "thin": ArrowTurnRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTurnRightIconLightSharp,
    "regular": ArrowTurnRightIconRegularSharp,
    "solid": ArrowTurnRightIconSolidSharp,
    "thin": ArrowTurnRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTurnRightIconLightSharpDuotone,
    "regular": ArrowTurnRightIconRegularSharpDuotone,
    "solid": ArrowTurnRightIconSolidSharpDuotone,
    "thin": ArrowTurnRightIconThinSharpDuotone,
  },
};

export const ArrowTurnRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
