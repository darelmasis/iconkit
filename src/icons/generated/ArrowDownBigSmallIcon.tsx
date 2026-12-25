import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownBigSmallIconLight as ArrowDownBigSmallIconLightClassic, ArrowDownBigSmallIconRegular as ArrowDownBigSmallIconRegularClassic, ArrowDownBigSmallIconSolid as ArrowDownBigSmallIconSolidClassic, ArrowDownBigSmallIconThin as ArrowDownBigSmallIconThinClassic } from "../static/classic/a.js";
import { ArrowDownBigSmallIconDefault as ArrowDownBigSmallIconDefaultDuotone, ArrowDownBigSmallIconLight as ArrowDownBigSmallIconLightDuotone, ArrowDownBigSmallIconRegular as ArrowDownBigSmallIconRegularDuotone, ArrowDownBigSmallIconThin as ArrowDownBigSmallIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownBigSmallIconLight as ArrowDownBigSmallIconLightSharp, ArrowDownBigSmallIconRegular as ArrowDownBigSmallIconRegularSharp, ArrowDownBigSmallIconSolid as ArrowDownBigSmallIconSolidSharp, ArrowDownBigSmallIconThin as ArrowDownBigSmallIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownBigSmallIconLight as ArrowDownBigSmallIconLightSharpDuotone, ArrowDownBigSmallIconRegular as ArrowDownBigSmallIconRegularSharpDuotone, ArrowDownBigSmallIconSolid as ArrowDownBigSmallIconSolidSharpDuotone, ArrowDownBigSmallIconThin as ArrowDownBigSmallIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownBigSmallIconLightClassic,
    "regular": ArrowDownBigSmallIconRegularClassic,
    "solid": ArrowDownBigSmallIconSolidClassic,
    "thin": ArrowDownBigSmallIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownBigSmallIconDefaultDuotone,
    "light": ArrowDownBigSmallIconLightDuotone,
    "regular": ArrowDownBigSmallIconRegularDuotone,
    "thin": ArrowDownBigSmallIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownBigSmallIconLightSharp,
    "regular": ArrowDownBigSmallIconRegularSharp,
    "solid": ArrowDownBigSmallIconSolidSharp,
    "thin": ArrowDownBigSmallIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownBigSmallIconLightSharpDuotone,
    "regular": ArrowDownBigSmallIconRegularSharpDuotone,
    "solid": ArrowDownBigSmallIconSolidSharpDuotone,
    "thin": ArrowDownBigSmallIconThinSharpDuotone,
  },
};

export const ArrowDownBigSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
