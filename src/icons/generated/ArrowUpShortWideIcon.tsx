import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpShortWideIconLight as ArrowUpShortWideIconLightClassic, ArrowUpShortWideIconRegular as ArrowUpShortWideIconRegularClassic, ArrowUpShortWideIconSolid as ArrowUpShortWideIconSolidClassic, ArrowUpShortWideIconThin as ArrowUpShortWideIconThinClassic } from "../static/classic/a.js";
import { ArrowUpShortWideIconDefault as ArrowUpShortWideIconDefaultDuotone, ArrowUpShortWideIconLight as ArrowUpShortWideIconLightDuotone, ArrowUpShortWideIconRegular as ArrowUpShortWideIconRegularDuotone, ArrowUpShortWideIconThin as ArrowUpShortWideIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpShortWideIconThin as ArrowUpShortWideIconThinGraphite } from "../static/graphite/a.js";
import { ArrowUpShortWideIconLight as ArrowUpShortWideIconLightSharp, ArrowUpShortWideIconRegular as ArrowUpShortWideIconRegularSharp, ArrowUpShortWideIconSolid as ArrowUpShortWideIconSolidSharp, ArrowUpShortWideIconThin as ArrowUpShortWideIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpShortWideIconLight as ArrowUpShortWideIconLightSharpDuotone, ArrowUpShortWideIconRegular as ArrowUpShortWideIconRegularSharpDuotone, ArrowUpShortWideIconSolid as ArrowUpShortWideIconSolidSharpDuotone, ArrowUpShortWideIconThin as ArrowUpShortWideIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpShortWideIconLightClassic,
    "regular": ArrowUpShortWideIconRegularClassic,
    "solid": ArrowUpShortWideIconSolidClassic,
    "thin": ArrowUpShortWideIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpShortWideIconDefaultDuotone,
    "light": ArrowUpShortWideIconLightDuotone,
    "regular": ArrowUpShortWideIconRegularDuotone,
    "thin": ArrowUpShortWideIconThinDuotone,
  },
  "graphite": {
    "thin": ArrowUpShortWideIconThinGraphite,
  },
  "sharp": {
    "light": ArrowUpShortWideIconLightSharp,
    "regular": ArrowUpShortWideIconRegularSharp,
    "solid": ArrowUpShortWideIconSolidSharp,
    "thin": ArrowUpShortWideIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpShortWideIconLightSharpDuotone,
    "regular": ArrowUpShortWideIconRegularSharpDuotone,
    "solid": ArrowUpShortWideIconSolidSharpDuotone,
    "thin": ArrowUpShortWideIconThinSharpDuotone,
  },
};

export const ArrowUpShortWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
