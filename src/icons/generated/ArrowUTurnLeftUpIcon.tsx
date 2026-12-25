import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUTurnLeftUpIconLight as ArrowUTurnLeftUpIconLightClassic, ArrowUTurnLeftUpIconRegular as ArrowUTurnLeftUpIconRegularClassic, ArrowUTurnLeftUpIconSolid as ArrowUTurnLeftUpIconSolidClassic, ArrowUTurnLeftUpIconThin as ArrowUTurnLeftUpIconThinClassic } from "../static/classic/a.js";
import { ArrowUTurnLeftUpIconDefault as ArrowUTurnLeftUpIconDefaultDuotone, ArrowUTurnLeftUpIconLight as ArrowUTurnLeftUpIconLightDuotone, ArrowUTurnLeftUpIconRegular as ArrowUTurnLeftUpIconRegularDuotone, ArrowUTurnLeftUpIconThin as ArrowUTurnLeftUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUTurnLeftUpIconLight as ArrowUTurnLeftUpIconLightSharp, ArrowUTurnLeftUpIconRegular as ArrowUTurnLeftUpIconRegularSharp, ArrowUTurnLeftUpIconSolid as ArrowUTurnLeftUpIconSolidSharp, ArrowUTurnLeftUpIconThin as ArrowUTurnLeftUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowUTurnLeftUpIconLight as ArrowUTurnLeftUpIconLightSharpDuotone, ArrowUTurnLeftUpIconRegular as ArrowUTurnLeftUpIconRegularSharpDuotone, ArrowUTurnLeftUpIconSolid as ArrowUTurnLeftUpIconSolidSharpDuotone, ArrowUTurnLeftUpIconThin as ArrowUTurnLeftUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUTurnLeftUpIconLightClassic,
    "regular": ArrowUTurnLeftUpIconRegularClassic,
    "solid": ArrowUTurnLeftUpIconSolidClassic,
    "thin": ArrowUTurnLeftUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowUTurnLeftUpIconDefaultDuotone,
    "light": ArrowUTurnLeftUpIconLightDuotone,
    "regular": ArrowUTurnLeftUpIconRegularDuotone,
    "thin": ArrowUTurnLeftUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUTurnLeftUpIconLightSharp,
    "regular": ArrowUTurnLeftUpIconRegularSharp,
    "solid": ArrowUTurnLeftUpIconSolidSharp,
    "thin": ArrowUTurnLeftUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUTurnLeftUpIconLightSharpDuotone,
    "regular": ArrowUTurnLeftUpIconRegularSharpDuotone,
    "solid": ArrowUTurnLeftUpIconSolidSharpDuotone,
    "thin": ArrowUTurnLeftUpIconThinSharpDuotone,
  },
};

export const ArrowUTurnLeftUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
