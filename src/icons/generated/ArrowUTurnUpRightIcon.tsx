import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUTurnUpRightIconLight as ArrowUTurnUpRightIconLightClassic, ArrowUTurnUpRightIconRegular as ArrowUTurnUpRightIconRegularClassic, ArrowUTurnUpRightIconSolid as ArrowUTurnUpRightIconSolidClassic, ArrowUTurnUpRightIconThin as ArrowUTurnUpRightIconThinClassic } from "../static/classic/a.js";
import { ArrowUTurnUpRightIconDefault as ArrowUTurnUpRightIconDefaultDuotone, ArrowUTurnUpRightIconLight as ArrowUTurnUpRightIconLightDuotone, ArrowUTurnUpRightIconRegular as ArrowUTurnUpRightIconRegularDuotone, ArrowUTurnUpRightIconThin as ArrowUTurnUpRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUTurnUpRightIconLight as ArrowUTurnUpRightIconLightSharp, ArrowUTurnUpRightIconRegular as ArrowUTurnUpRightIconRegularSharp, ArrowUTurnUpRightIconSolid as ArrowUTurnUpRightIconSolidSharp, ArrowUTurnUpRightIconThin as ArrowUTurnUpRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowUTurnUpRightIconLight as ArrowUTurnUpRightIconLightSharpDuotone, ArrowUTurnUpRightIconRegular as ArrowUTurnUpRightIconRegularSharpDuotone, ArrowUTurnUpRightIconSolid as ArrowUTurnUpRightIconSolidSharpDuotone, ArrowUTurnUpRightIconThin as ArrowUTurnUpRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUTurnUpRightIconLightClassic,
    "regular": ArrowUTurnUpRightIconRegularClassic,
    "solid": ArrowUTurnUpRightIconSolidClassic,
    "thin": ArrowUTurnUpRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowUTurnUpRightIconDefaultDuotone,
    "light": ArrowUTurnUpRightIconLightDuotone,
    "regular": ArrowUTurnUpRightIconRegularDuotone,
    "thin": ArrowUTurnUpRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUTurnUpRightIconLightSharp,
    "regular": ArrowUTurnUpRightIconRegularSharp,
    "solid": ArrowUTurnUpRightIconSolidSharp,
    "thin": ArrowUTurnUpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUTurnUpRightIconLightSharpDuotone,
    "regular": ArrowUTurnUpRightIconRegularSharpDuotone,
    "solid": ArrowUTurnUpRightIconSolidSharpDuotone,
    "thin": ArrowUTurnUpRightIconThinSharpDuotone,
  },
};

export const ArrowUTurnUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
