import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DuckIconRegular as DuckIconRegularChisel } from "../static/chisel/d.js";
import { DuckIconLight as DuckIconLightClassic, DuckIconRegular as DuckIconRegularClassic, DuckIconSolid as DuckIconSolidClassic, DuckIconThin as DuckIconThinClassic } from "../static/classic/d.js";
import { DuckIconDefault as DuckIconDefaultDuotone, DuckIconLight as DuckIconLightDuotone, DuckIconRegular as DuckIconRegularDuotone, DuckIconThin as DuckIconThinDuotone } from "../static/duotone/d.js";
import { DuckIconLight as DuckIconLightSharp, DuckIconRegular as DuckIconRegularSharp, DuckIconSolid as DuckIconSolidSharp, DuckIconThin as DuckIconThinSharp } from "../static/sharp/d.js";
import { DuckIconLight as DuckIconLightSharpDuotone, DuckIconRegular as DuckIconRegularSharpDuotone, DuckIconSolid as DuckIconSolidSharpDuotone, DuckIconThin as DuckIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": DuckIconRegularChisel,
  },
  "classic": {
    "light": DuckIconLightClassic,
    "regular": DuckIconRegularClassic,
    "solid": DuckIconSolidClassic,
    "thin": DuckIconThinClassic,
  },
  "duotone": {
    "default": DuckIconDefaultDuotone,
    "light": DuckIconLightDuotone,
    "regular": DuckIconRegularDuotone,
    "thin": DuckIconThinDuotone,
  },
  "sharp": {
    "light": DuckIconLightSharp,
    "regular": DuckIconRegularSharp,
    "solid": DuckIconSolidSharp,
    "thin": DuckIconThinSharp,
  },
  "sharp-duotone": {
    "light": DuckIconLightSharpDuotone,
    "regular": DuckIconRegularSharpDuotone,
    "solid": DuckIconSolidSharpDuotone,
    "thin": DuckIconThinSharpDuotone,
  },
};

export const DuckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
