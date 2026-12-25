import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownSmallBigIconLight as ArrowDownSmallBigIconLightClassic, ArrowDownSmallBigIconRegular as ArrowDownSmallBigIconRegularClassic, ArrowDownSmallBigIconSolid as ArrowDownSmallBigIconSolidClassic, ArrowDownSmallBigIconThin as ArrowDownSmallBigIconThinClassic } from "../static/classic/a.js";
import { ArrowDownSmallBigIconDefault as ArrowDownSmallBigIconDefaultDuotone, ArrowDownSmallBigIconLight as ArrowDownSmallBigIconLightDuotone, ArrowDownSmallBigIconRegular as ArrowDownSmallBigIconRegularDuotone, ArrowDownSmallBigIconThin as ArrowDownSmallBigIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownSmallBigIconLight as ArrowDownSmallBigIconLightSharp, ArrowDownSmallBigIconRegular as ArrowDownSmallBigIconRegularSharp, ArrowDownSmallBigIconSolid as ArrowDownSmallBigIconSolidSharp, ArrowDownSmallBigIconThin as ArrowDownSmallBigIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownSmallBigIconLight as ArrowDownSmallBigIconLightSharpDuotone, ArrowDownSmallBigIconRegular as ArrowDownSmallBigIconRegularSharpDuotone, ArrowDownSmallBigIconSolid as ArrowDownSmallBigIconSolidSharpDuotone, ArrowDownSmallBigIconThin as ArrowDownSmallBigIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownSmallBigIconLightClassic,
    "regular": ArrowDownSmallBigIconRegularClassic,
    "solid": ArrowDownSmallBigIconSolidClassic,
    "thin": ArrowDownSmallBigIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownSmallBigIconDefaultDuotone,
    "light": ArrowDownSmallBigIconLightDuotone,
    "regular": ArrowDownSmallBigIconRegularDuotone,
    "thin": ArrowDownSmallBigIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownSmallBigIconLightSharp,
    "regular": ArrowDownSmallBigIconRegularSharp,
    "solid": ArrowDownSmallBigIconSolidSharp,
    "thin": ArrowDownSmallBigIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownSmallBigIconLightSharpDuotone,
    "regular": ArrowDownSmallBigIconRegularSharpDuotone,
    "solid": ArrowDownSmallBigIconSolidSharpDuotone,
    "thin": ArrowDownSmallBigIconThinSharpDuotone,
  },
};

export const ArrowDownSmallBigIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
