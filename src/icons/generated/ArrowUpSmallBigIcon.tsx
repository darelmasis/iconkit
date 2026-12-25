import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpSmallBigIconLight as ArrowUpSmallBigIconLightClassic, ArrowUpSmallBigIconRegular as ArrowUpSmallBigIconRegularClassic, ArrowUpSmallBigIconSolid as ArrowUpSmallBigIconSolidClassic, ArrowUpSmallBigIconThin as ArrowUpSmallBigIconThinClassic } from "../static/classic/a.js";
import { ArrowUpSmallBigIconDefault as ArrowUpSmallBigIconDefaultDuotone, ArrowUpSmallBigIconLight as ArrowUpSmallBigIconLightDuotone, ArrowUpSmallBigIconRegular as ArrowUpSmallBigIconRegularDuotone, ArrowUpSmallBigIconThin as ArrowUpSmallBigIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpSmallBigIconLight as ArrowUpSmallBigIconLightSharp, ArrowUpSmallBigIconRegular as ArrowUpSmallBigIconRegularSharp, ArrowUpSmallBigIconSolid as ArrowUpSmallBigIconSolidSharp, ArrowUpSmallBigIconThin as ArrowUpSmallBigIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpSmallBigIconLight as ArrowUpSmallBigIconLightSharpDuotone, ArrowUpSmallBigIconRegular as ArrowUpSmallBigIconRegularSharpDuotone, ArrowUpSmallBigIconSolid as ArrowUpSmallBigIconSolidSharpDuotone, ArrowUpSmallBigIconThin as ArrowUpSmallBigIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpSmallBigIconLightClassic,
    "regular": ArrowUpSmallBigIconRegularClassic,
    "solid": ArrowUpSmallBigIconSolidClassic,
    "thin": ArrowUpSmallBigIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpSmallBigIconDefaultDuotone,
    "light": ArrowUpSmallBigIconLightDuotone,
    "regular": ArrowUpSmallBigIconRegularDuotone,
    "thin": ArrowUpSmallBigIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpSmallBigIconLightSharp,
    "regular": ArrowUpSmallBigIconRegularSharp,
    "solid": ArrowUpSmallBigIconSolidSharp,
    "thin": ArrowUpSmallBigIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpSmallBigIconLightSharpDuotone,
    "regular": ArrowUpSmallBigIconRegularSharpDuotone,
    "solid": ArrowUpSmallBigIconSolidSharpDuotone,
    "thin": ArrowUpSmallBigIconThinSharpDuotone,
  },
};

export const ArrowUpSmallBigIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
