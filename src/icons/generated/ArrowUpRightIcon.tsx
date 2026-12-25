import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpRightIconRegular as ArrowUpRightIconRegularChisel } from "../static/chisel/a.js";
import { ArrowUpRightIconLight as ArrowUpRightIconLightClassic, ArrowUpRightIconRegular as ArrowUpRightIconRegularClassic, ArrowUpRightIconSolid as ArrowUpRightIconSolidClassic, ArrowUpRightIconThin as ArrowUpRightIconThinClassic } from "../static/classic/a.js";
import { ArrowUpRightIconDefault as ArrowUpRightIconDefaultDuotone, ArrowUpRightIconLight as ArrowUpRightIconLightDuotone, ArrowUpRightIconRegular as ArrowUpRightIconRegularDuotone, ArrowUpRightIconThin as ArrowUpRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpRightIconLight as ArrowUpRightIconLightSharp, ArrowUpRightIconRegular as ArrowUpRightIconRegularSharp, ArrowUpRightIconSolid as ArrowUpRightIconSolidSharp, ArrowUpRightIconThin as ArrowUpRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpRightIconLight as ArrowUpRightIconLightSharpDuotone, ArrowUpRightIconRegular as ArrowUpRightIconRegularSharpDuotone, ArrowUpRightIconSolid as ArrowUpRightIconSolidSharpDuotone, ArrowUpRightIconThin as ArrowUpRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowUpRightIconRegularChisel,
  },
  "classic": {
    "light": ArrowUpRightIconLightClassic,
    "regular": ArrowUpRightIconRegularClassic,
    "solid": ArrowUpRightIconSolidClassic,
    "thin": ArrowUpRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpRightIconDefaultDuotone,
    "light": ArrowUpRightIconLightDuotone,
    "regular": ArrowUpRightIconRegularDuotone,
    "thin": ArrowUpRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpRightIconLightSharp,
    "regular": ArrowUpRightIconRegularSharp,
    "solid": ArrowUpRightIconSolidSharp,
    "thin": ArrowUpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpRightIconLightSharpDuotone,
    "regular": ArrowUpRightIconRegularSharpDuotone,
    "solid": ArrowUpRightIconSolidSharpDuotone,
    "thin": ArrowUpRightIconThinSharpDuotone,
  },
};

export const ArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
