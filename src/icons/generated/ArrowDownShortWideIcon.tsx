import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownShortWideIconLight as ArrowDownShortWideIconLightClassic, ArrowDownShortWideIconRegular as ArrowDownShortWideIconRegularClassic, ArrowDownShortWideIconSolid as ArrowDownShortWideIconSolidClassic, ArrowDownShortWideIconThin as ArrowDownShortWideIconThinClassic } from "../static/classic/a.js";
import { ArrowDownShortWideIconDefault as ArrowDownShortWideIconDefaultDuotone, ArrowDownShortWideIconLight as ArrowDownShortWideIconLightDuotone, ArrowDownShortWideIconRegular as ArrowDownShortWideIconRegularDuotone, ArrowDownShortWideIconThin as ArrowDownShortWideIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownShortWideIconThin as ArrowDownShortWideIconThinGraphite } from "../static/graphite/a.js";
import { ArrowDownShortWideIconLight as ArrowDownShortWideIconLightSharp, ArrowDownShortWideIconRegular as ArrowDownShortWideIconRegularSharp, ArrowDownShortWideIconSolid as ArrowDownShortWideIconSolidSharp, ArrowDownShortWideIconThin as ArrowDownShortWideIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownShortWideIconLight as ArrowDownShortWideIconLightSharpDuotone, ArrowDownShortWideIconRegular as ArrowDownShortWideIconRegularSharpDuotone, ArrowDownShortWideIconSolid as ArrowDownShortWideIconSolidSharpDuotone, ArrowDownShortWideIconThin as ArrowDownShortWideIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownShortWideIconLightClassic,
    "regular": ArrowDownShortWideIconRegularClassic,
    "solid": ArrowDownShortWideIconSolidClassic,
    "thin": ArrowDownShortWideIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownShortWideIconDefaultDuotone,
    "light": ArrowDownShortWideIconLightDuotone,
    "regular": ArrowDownShortWideIconRegularDuotone,
    "thin": ArrowDownShortWideIconThinDuotone,
  },
  "graphite": {
    "thin": ArrowDownShortWideIconThinGraphite,
  },
  "sharp": {
    "light": ArrowDownShortWideIconLightSharp,
    "regular": ArrowDownShortWideIconRegularSharp,
    "solid": ArrowDownShortWideIconSolidSharp,
    "thin": ArrowDownShortWideIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownShortWideIconLightSharpDuotone,
    "regular": ArrowDownShortWideIconRegularSharpDuotone,
    "solid": ArrowDownShortWideIconSolidSharpDuotone,
    "thin": ArrowDownShortWideIconThinSharpDuotone,
  },
};

export const ArrowDownShortWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
