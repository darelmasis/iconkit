import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpBigSmallIconLight as ArrowUpBigSmallIconLightClassic, ArrowUpBigSmallIconRegular as ArrowUpBigSmallIconRegularClassic, ArrowUpBigSmallIconSolid as ArrowUpBigSmallIconSolidClassic, ArrowUpBigSmallIconThin as ArrowUpBigSmallIconThinClassic } from "../static/classic/a.js";
import { ArrowUpBigSmallIconDefault as ArrowUpBigSmallIconDefaultDuotone, ArrowUpBigSmallIconLight as ArrowUpBigSmallIconLightDuotone, ArrowUpBigSmallIconRegular as ArrowUpBigSmallIconRegularDuotone, ArrowUpBigSmallIconThin as ArrowUpBigSmallIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpBigSmallIconLight as ArrowUpBigSmallIconLightSharp, ArrowUpBigSmallIconRegular as ArrowUpBigSmallIconRegularSharp, ArrowUpBigSmallIconSolid as ArrowUpBigSmallIconSolidSharp, ArrowUpBigSmallIconThin as ArrowUpBigSmallIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpBigSmallIconLight as ArrowUpBigSmallIconLightSharpDuotone, ArrowUpBigSmallIconRegular as ArrowUpBigSmallIconRegularSharpDuotone, ArrowUpBigSmallIconSolid as ArrowUpBigSmallIconSolidSharpDuotone, ArrowUpBigSmallIconThin as ArrowUpBigSmallIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpBigSmallIconLightClassic,
    "regular": ArrowUpBigSmallIconRegularClassic,
    "solid": ArrowUpBigSmallIconSolidClassic,
    "thin": ArrowUpBigSmallIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpBigSmallIconDefaultDuotone,
    "light": ArrowUpBigSmallIconLightDuotone,
    "regular": ArrowUpBigSmallIconRegularDuotone,
    "thin": ArrowUpBigSmallIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpBigSmallIconLightSharp,
    "regular": ArrowUpBigSmallIconRegularSharp,
    "solid": ArrowUpBigSmallIconSolidSharp,
    "thin": ArrowUpBigSmallIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpBigSmallIconLightSharpDuotone,
    "regular": ArrowUpBigSmallIconRegularSharpDuotone,
    "solid": ArrowUpBigSmallIconSolidSharpDuotone,
    "thin": ArrowUpBigSmallIconThinSharpDuotone,
  },
};

export const ArrowUpBigSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
