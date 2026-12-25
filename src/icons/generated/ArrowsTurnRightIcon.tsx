import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsTurnRightIconLight as ArrowsTurnRightIconLightClassic, ArrowsTurnRightIconRegular as ArrowsTurnRightIconRegularClassic, ArrowsTurnRightIconSolid as ArrowsTurnRightIconSolidClassic, ArrowsTurnRightIconThin as ArrowsTurnRightIconThinClassic } from "../static/classic/a.js";
import { ArrowsTurnRightIconDefault as ArrowsTurnRightIconDefaultDuotone, ArrowsTurnRightIconLight as ArrowsTurnRightIconLightDuotone, ArrowsTurnRightIconRegular as ArrowsTurnRightIconRegularDuotone, ArrowsTurnRightIconThin as ArrowsTurnRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsTurnRightIconLight as ArrowsTurnRightIconLightSharp, ArrowsTurnRightIconRegular as ArrowsTurnRightIconRegularSharp, ArrowsTurnRightIconSolid as ArrowsTurnRightIconSolidSharp, ArrowsTurnRightIconThin as ArrowsTurnRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowsTurnRightIconLight as ArrowsTurnRightIconLightSharpDuotone, ArrowsTurnRightIconRegular as ArrowsTurnRightIconRegularSharpDuotone, ArrowsTurnRightIconSolid as ArrowsTurnRightIconSolidSharpDuotone, ArrowsTurnRightIconThin as ArrowsTurnRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsTurnRightIconLightClassic,
    "regular": ArrowsTurnRightIconRegularClassic,
    "solid": ArrowsTurnRightIconSolidClassic,
    "thin": ArrowsTurnRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowsTurnRightIconDefaultDuotone,
    "light": ArrowsTurnRightIconLightDuotone,
    "regular": ArrowsTurnRightIconRegularDuotone,
    "thin": ArrowsTurnRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsTurnRightIconLightSharp,
    "regular": ArrowsTurnRightIconRegularSharp,
    "solid": ArrowsTurnRightIconSolidSharp,
    "thin": ArrowsTurnRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsTurnRightIconLightSharpDuotone,
    "regular": ArrowsTurnRightIconRegularSharpDuotone,
    "solid": ArrowsTurnRightIconSolidSharpDuotone,
    "thin": ArrowsTurnRightIconThinSharpDuotone,
  },
};

export const ArrowsTurnRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
