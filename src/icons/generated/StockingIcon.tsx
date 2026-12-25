import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StockingIconLight as StockingIconLightClassic, StockingIconRegular as StockingIconRegularClassic, StockingIconSolid as StockingIconSolidClassic, StockingIconThin as StockingIconThinClassic } from "../static/classic/s.js";
import { StockingIconDefault as StockingIconDefaultDuotone, StockingIconLight as StockingIconLightDuotone, StockingIconRegular as StockingIconRegularDuotone, StockingIconThin as StockingIconThinDuotone } from "../static/duotone/s.js";
import { StockingIconLight as StockingIconLightSharp, StockingIconRegular as StockingIconRegularSharp, StockingIconSolid as StockingIconSolidSharp, StockingIconThin as StockingIconThinSharp } from "../static/sharp/s.js";
import { StockingIconLight as StockingIconLightSharpDuotone, StockingIconRegular as StockingIconRegularSharpDuotone, StockingIconSolid as StockingIconSolidSharpDuotone, StockingIconThin as StockingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StockingIconLightClassic,
    "regular": StockingIconRegularClassic,
    "solid": StockingIconSolidClassic,
    "thin": StockingIconThinClassic,
  },
  "duotone": {
    "default": StockingIconDefaultDuotone,
    "light": StockingIconLightDuotone,
    "regular": StockingIconRegularDuotone,
    "thin": StockingIconThinDuotone,
  },
  "sharp": {
    "light": StockingIconLightSharp,
    "regular": StockingIconRegularSharp,
    "solid": StockingIconSolidSharp,
    "thin": StockingIconThinSharp,
  },
  "sharp-duotone": {
    "light": StockingIconLightSharpDuotone,
    "regular": StockingIconRegularSharpDuotone,
    "solid": StockingIconSolidSharpDuotone,
    "thin": StockingIconThinSharpDuotone,
  },
};

export const StockingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
