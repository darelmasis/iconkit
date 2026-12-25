import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownRightIconLight as ArrowDownRightIconLightClassic, ArrowDownRightIconRegular as ArrowDownRightIconRegularClassic, ArrowDownRightIconSolid as ArrowDownRightIconSolidClassic, ArrowDownRightIconThin as ArrowDownRightIconThinClassic } from "../static/classic/a.js";
import { ArrowDownRightIconDefault as ArrowDownRightIconDefaultDuotone, ArrowDownRightIconLight as ArrowDownRightIconLightDuotone, ArrowDownRightIconRegular as ArrowDownRightIconRegularDuotone, ArrowDownRightIconThin as ArrowDownRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownRightIconLight as ArrowDownRightIconLightSharp, ArrowDownRightIconRegular as ArrowDownRightIconRegularSharp, ArrowDownRightIconSolid as ArrowDownRightIconSolidSharp, ArrowDownRightIconThin as ArrowDownRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownRightIconLight as ArrowDownRightIconLightSharpDuotone, ArrowDownRightIconRegular as ArrowDownRightIconRegularSharpDuotone, ArrowDownRightIconSolid as ArrowDownRightIconSolidSharpDuotone, ArrowDownRightIconThin as ArrowDownRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownRightIconLightClassic,
    "regular": ArrowDownRightIconRegularClassic,
    "solid": ArrowDownRightIconSolidClassic,
    "thin": ArrowDownRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownRightIconDefaultDuotone,
    "light": ArrowDownRightIconLightDuotone,
    "regular": ArrowDownRightIconRegularDuotone,
    "thin": ArrowDownRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownRightIconLightSharp,
    "regular": ArrowDownRightIconRegularSharp,
    "solid": ArrowDownRightIconSolidSharp,
    "thin": ArrowDownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownRightIconLightSharpDuotone,
    "regular": ArrowDownRightIconRegularSharpDuotone,
    "solid": ArrowDownRightIconSolidSharpDuotone,
    "thin": ArrowDownRightIconThinSharpDuotone,
  },
};

export const ArrowDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
