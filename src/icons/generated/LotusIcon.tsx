import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LotusIconLight as LotusIconLightClassic, LotusIconRegular as LotusIconRegularClassic, LotusIconSolid as LotusIconSolidClassic, LotusIconThin as LotusIconThinClassic } from "../static/classic/l.js";
import { LotusIconDefault as LotusIconDefaultDuotone, LotusIconLight as LotusIconLightDuotone, LotusIconRegular as LotusIconRegularDuotone, LotusIconThin as LotusIconThinDuotone } from "../static/duotone/l.js";
import { LotusIconLight as LotusIconLightSharp, LotusIconRegular as LotusIconRegularSharp, LotusIconSolid as LotusIconSolidSharp, LotusIconThin as LotusIconThinSharp } from "../static/sharp/l.js";
import { LotusIconLight as LotusIconLightSharpDuotone, LotusIconRegular as LotusIconRegularSharpDuotone, LotusIconSolid as LotusIconSolidSharpDuotone, LotusIconThin as LotusIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LotusIconSolid as LotusIconSolidVellum } from "../static/vellum/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LotusIconLightClassic,
    "regular": LotusIconRegularClassic,
    "solid": LotusIconSolidClassic,
    "thin": LotusIconThinClassic,
  },
  "duotone": {
    "default": LotusIconDefaultDuotone,
    "light": LotusIconLightDuotone,
    "regular": LotusIconRegularDuotone,
    "thin": LotusIconThinDuotone,
  },
  "sharp": {
    "light": LotusIconLightSharp,
    "regular": LotusIconRegularSharp,
    "solid": LotusIconSolidSharp,
    "thin": LotusIconThinSharp,
  },
  "sharp-duotone": {
    "light": LotusIconLightSharpDuotone,
    "regular": LotusIconRegularSharpDuotone,
    "solid": LotusIconSolidSharpDuotone,
    "thin": LotusIconThinSharpDuotone,
  },
  "vellum": {
    "solid": LotusIconSolidVellum,
  },
};

export const LotusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
