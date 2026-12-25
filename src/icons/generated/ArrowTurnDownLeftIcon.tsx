import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTurnDownLeftIconLight as ArrowTurnDownLeftIconLightClassic, ArrowTurnDownLeftIconRegular as ArrowTurnDownLeftIconRegularClassic, ArrowTurnDownLeftIconSolid as ArrowTurnDownLeftIconSolidClassic, ArrowTurnDownLeftIconThin as ArrowTurnDownLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowTurnDownLeftIconDefault as ArrowTurnDownLeftIconDefaultDuotone, ArrowTurnDownLeftIconLight as ArrowTurnDownLeftIconLightDuotone, ArrowTurnDownLeftIconRegular as ArrowTurnDownLeftIconRegularDuotone, ArrowTurnDownLeftIconThin as ArrowTurnDownLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTurnDownLeftIconLight as ArrowTurnDownLeftIconLightSharp, ArrowTurnDownLeftIconRegular as ArrowTurnDownLeftIconRegularSharp, ArrowTurnDownLeftIconSolid as ArrowTurnDownLeftIconSolidSharp, ArrowTurnDownLeftIconThin as ArrowTurnDownLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowTurnDownLeftIconLight as ArrowTurnDownLeftIconLightSharpDuotone, ArrowTurnDownLeftIconRegular as ArrowTurnDownLeftIconRegularSharpDuotone, ArrowTurnDownLeftIconSolid as ArrowTurnDownLeftIconSolidSharpDuotone, ArrowTurnDownLeftIconThin as ArrowTurnDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTurnDownLeftIconLightClassic,
    "regular": ArrowTurnDownLeftIconRegularClassic,
    "solid": ArrowTurnDownLeftIconSolidClassic,
    "thin": ArrowTurnDownLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowTurnDownLeftIconDefaultDuotone,
    "light": ArrowTurnDownLeftIconLightDuotone,
    "regular": ArrowTurnDownLeftIconRegularDuotone,
    "thin": ArrowTurnDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTurnDownLeftIconLightSharp,
    "regular": ArrowTurnDownLeftIconRegularSharp,
    "solid": ArrowTurnDownLeftIconSolidSharp,
    "thin": ArrowTurnDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTurnDownLeftIconLightSharpDuotone,
    "regular": ArrowTurnDownLeftIconRegularSharpDuotone,
    "solid": ArrowTurnDownLeftIconSolidSharpDuotone,
    "thin": ArrowTurnDownLeftIconThinSharpDuotone,
  },
};

export const ArrowTurnDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
