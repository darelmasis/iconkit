import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTurnUpIconLight as ArrowTurnUpIconLightClassic, ArrowTurnUpIconRegular as ArrowTurnUpIconRegularClassic, ArrowTurnUpIconSolid as ArrowTurnUpIconSolidClassic, ArrowTurnUpIconThin as ArrowTurnUpIconThinClassic } from "../static/classic/a.js";
import { ArrowTurnUpIconDefault as ArrowTurnUpIconDefaultDuotone, ArrowTurnUpIconLight as ArrowTurnUpIconLightDuotone, ArrowTurnUpIconRegular as ArrowTurnUpIconRegularDuotone, ArrowTurnUpIconThin as ArrowTurnUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTurnUpIconLight as ArrowTurnUpIconLightSharp, ArrowTurnUpIconRegular as ArrowTurnUpIconRegularSharp, ArrowTurnUpIconSolid as ArrowTurnUpIconSolidSharp, ArrowTurnUpIconThin as ArrowTurnUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowTurnUpIconLight as ArrowTurnUpIconLightSharpDuotone, ArrowTurnUpIconRegular as ArrowTurnUpIconRegularSharpDuotone, ArrowTurnUpIconSolid as ArrowTurnUpIconSolidSharpDuotone, ArrowTurnUpIconThin as ArrowTurnUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTurnUpIconLightClassic,
    "regular": ArrowTurnUpIconRegularClassic,
    "solid": ArrowTurnUpIconSolidClassic,
    "thin": ArrowTurnUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowTurnUpIconDefaultDuotone,
    "light": ArrowTurnUpIconLightDuotone,
    "regular": ArrowTurnUpIconRegularDuotone,
    "thin": ArrowTurnUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTurnUpIconLightSharp,
    "regular": ArrowTurnUpIconRegularSharp,
    "solid": ArrowTurnUpIconSolidSharp,
    "thin": ArrowTurnUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTurnUpIconLightSharpDuotone,
    "regular": ArrowTurnUpIconRegularSharpDuotone,
    "solid": ArrowTurnUpIconSolidSharpDuotone,
    "thin": ArrowTurnUpIconThinSharpDuotone,
  },
};

export const ArrowTurnUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
