import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUTurnDownLeftIconLight as ArrowUTurnDownLeftIconLightClassic, ArrowUTurnDownLeftIconRegular as ArrowUTurnDownLeftIconRegularClassic, ArrowUTurnDownLeftIconSolid as ArrowUTurnDownLeftIconSolidClassic, ArrowUTurnDownLeftIconThin as ArrowUTurnDownLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowUTurnDownLeftIconDefault as ArrowUTurnDownLeftIconDefaultDuotone, ArrowUTurnDownLeftIconLight as ArrowUTurnDownLeftIconLightDuotone, ArrowUTurnDownLeftIconRegular as ArrowUTurnDownLeftIconRegularDuotone, ArrowUTurnDownLeftIconThin as ArrowUTurnDownLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUTurnDownLeftIconLight as ArrowUTurnDownLeftIconLightSharp, ArrowUTurnDownLeftIconRegular as ArrowUTurnDownLeftIconRegularSharp, ArrowUTurnDownLeftIconSolid as ArrowUTurnDownLeftIconSolidSharp, ArrowUTurnDownLeftIconThin as ArrowUTurnDownLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowUTurnDownLeftIconLight as ArrowUTurnDownLeftIconLightSharpDuotone, ArrowUTurnDownLeftIconRegular as ArrowUTurnDownLeftIconRegularSharpDuotone, ArrowUTurnDownLeftIconSolid as ArrowUTurnDownLeftIconSolidSharpDuotone, ArrowUTurnDownLeftIconThin as ArrowUTurnDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUTurnDownLeftIconLightClassic,
    "regular": ArrowUTurnDownLeftIconRegularClassic,
    "solid": ArrowUTurnDownLeftIconSolidClassic,
    "thin": ArrowUTurnDownLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowUTurnDownLeftIconDefaultDuotone,
    "light": ArrowUTurnDownLeftIconLightDuotone,
    "regular": ArrowUTurnDownLeftIconRegularDuotone,
    "thin": ArrowUTurnDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUTurnDownLeftIconLightSharp,
    "regular": ArrowUTurnDownLeftIconRegularSharp,
    "solid": ArrowUTurnDownLeftIconSolidSharp,
    "thin": ArrowUTurnDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUTurnDownLeftIconLightSharpDuotone,
    "regular": ArrowUTurnDownLeftIconRegularSharpDuotone,
    "solid": ArrowUTurnDownLeftIconSolidSharpDuotone,
    "thin": ArrowUTurnDownLeftIconThinSharpDuotone,
  },
};

export const ArrowUTurnDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
