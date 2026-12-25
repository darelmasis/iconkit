import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUTurnLeftDownIconLight as ArrowUTurnLeftDownIconLightClassic, ArrowUTurnLeftDownIconRegular as ArrowUTurnLeftDownIconRegularClassic, ArrowUTurnLeftDownIconSolid as ArrowUTurnLeftDownIconSolidClassic, ArrowUTurnLeftDownIconThin as ArrowUTurnLeftDownIconThinClassic } from "../static/classic/a.js";
import { ArrowUTurnLeftDownIconDefault as ArrowUTurnLeftDownIconDefaultDuotone, ArrowUTurnLeftDownIconLight as ArrowUTurnLeftDownIconLightDuotone, ArrowUTurnLeftDownIconRegular as ArrowUTurnLeftDownIconRegularDuotone, ArrowUTurnLeftDownIconThin as ArrowUTurnLeftDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUTurnLeftDownIconLight as ArrowUTurnLeftDownIconLightSharp, ArrowUTurnLeftDownIconRegular as ArrowUTurnLeftDownIconRegularSharp, ArrowUTurnLeftDownIconSolid as ArrowUTurnLeftDownIconSolidSharp, ArrowUTurnLeftDownIconThin as ArrowUTurnLeftDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowUTurnLeftDownIconLight as ArrowUTurnLeftDownIconLightSharpDuotone, ArrowUTurnLeftDownIconRegular as ArrowUTurnLeftDownIconRegularSharpDuotone, ArrowUTurnLeftDownIconSolid as ArrowUTurnLeftDownIconSolidSharpDuotone, ArrowUTurnLeftDownIconThin as ArrowUTurnLeftDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUTurnLeftDownIconLightClassic,
    "regular": ArrowUTurnLeftDownIconRegularClassic,
    "solid": ArrowUTurnLeftDownIconSolidClassic,
    "thin": ArrowUTurnLeftDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowUTurnLeftDownIconDefaultDuotone,
    "light": ArrowUTurnLeftDownIconLightDuotone,
    "regular": ArrowUTurnLeftDownIconRegularDuotone,
    "thin": ArrowUTurnLeftDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUTurnLeftDownIconLightSharp,
    "regular": ArrowUTurnLeftDownIconRegularSharp,
    "solid": ArrowUTurnLeftDownIconSolidSharp,
    "thin": ArrowUTurnLeftDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUTurnLeftDownIconLightSharpDuotone,
    "regular": ArrowUTurnLeftDownIconRegularSharpDuotone,
    "solid": ArrowUTurnLeftDownIconSolidSharpDuotone,
    "thin": ArrowUTurnLeftDownIconThinSharpDuotone,
  },
};

export const ArrowUTurnLeftDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
