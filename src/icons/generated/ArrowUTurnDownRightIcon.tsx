import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUTurnDownRightIconLight as ArrowUTurnDownRightIconLightClassic, ArrowUTurnDownRightIconRegular as ArrowUTurnDownRightIconRegularClassic, ArrowUTurnDownRightIconSolid as ArrowUTurnDownRightIconSolidClassic, ArrowUTurnDownRightIconThin as ArrowUTurnDownRightIconThinClassic } from "../static/classic/a.js";
import { ArrowUTurnDownRightIconDefault as ArrowUTurnDownRightIconDefaultDuotone, ArrowUTurnDownRightIconLight as ArrowUTurnDownRightIconLightDuotone, ArrowUTurnDownRightIconRegular as ArrowUTurnDownRightIconRegularDuotone, ArrowUTurnDownRightIconThin as ArrowUTurnDownRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUTurnDownRightIconLight as ArrowUTurnDownRightIconLightSharp, ArrowUTurnDownRightIconRegular as ArrowUTurnDownRightIconRegularSharp, ArrowUTurnDownRightIconSolid as ArrowUTurnDownRightIconSolidSharp, ArrowUTurnDownRightIconThin as ArrowUTurnDownRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowUTurnDownRightIconLight as ArrowUTurnDownRightIconLightSharpDuotone, ArrowUTurnDownRightIconRegular as ArrowUTurnDownRightIconRegularSharpDuotone, ArrowUTurnDownRightIconSolid as ArrowUTurnDownRightIconSolidSharpDuotone, ArrowUTurnDownRightIconThin as ArrowUTurnDownRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUTurnDownRightIconLightClassic,
    "regular": ArrowUTurnDownRightIconRegularClassic,
    "solid": ArrowUTurnDownRightIconSolidClassic,
    "thin": ArrowUTurnDownRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowUTurnDownRightIconDefaultDuotone,
    "light": ArrowUTurnDownRightIconLightDuotone,
    "regular": ArrowUTurnDownRightIconRegularDuotone,
    "thin": ArrowUTurnDownRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUTurnDownRightIconLightSharp,
    "regular": ArrowUTurnDownRightIconRegularSharp,
    "solid": ArrowUTurnDownRightIconSolidSharp,
    "thin": ArrowUTurnDownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUTurnDownRightIconLightSharpDuotone,
    "regular": ArrowUTurnDownRightIconRegularSharpDuotone,
    "solid": ArrowUTurnDownRightIconSolidSharpDuotone,
    "thin": ArrowUTurnDownRightIconThinSharpDuotone,
  },
};

export const ArrowUTurnDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
