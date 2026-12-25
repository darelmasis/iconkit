import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BullseyeArrowIconLight as BullseyeArrowIconLightClassic, BullseyeArrowIconRegular as BullseyeArrowIconRegularClassic, BullseyeArrowIconSolid as BullseyeArrowIconSolidClassic, BullseyeArrowIconThin as BullseyeArrowIconThinClassic } from "../static/classic/b.js";
import { BullseyeArrowIconDefault as BullseyeArrowIconDefaultDuotone, BullseyeArrowIconLight as BullseyeArrowIconLightDuotone, BullseyeArrowIconRegular as BullseyeArrowIconRegularDuotone, BullseyeArrowIconThin as BullseyeArrowIconThinDuotone } from "../static/duotone/b.js";
import { BullseyeArrowIconLight as BullseyeArrowIconLightSharp, BullseyeArrowIconRegular as BullseyeArrowIconRegularSharp, BullseyeArrowIconSolid as BullseyeArrowIconSolidSharp, BullseyeArrowIconThin as BullseyeArrowIconThinSharp } from "../static/sharp/b.js";
import { BullseyeArrowIconLight as BullseyeArrowIconLightSharpDuotone, BullseyeArrowIconRegular as BullseyeArrowIconRegularSharpDuotone, BullseyeArrowIconSolid as BullseyeArrowIconSolidSharpDuotone, BullseyeArrowIconThin as BullseyeArrowIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BullseyeArrowIconSolid as BullseyeArrowIconSolidVellum } from "../static/vellum/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BullseyeArrowIconLightClassic,
    "regular": BullseyeArrowIconRegularClassic,
    "solid": BullseyeArrowIconSolidClassic,
    "thin": BullseyeArrowIconThinClassic,
  },
  "duotone": {
    "default": BullseyeArrowIconDefaultDuotone,
    "light": BullseyeArrowIconLightDuotone,
    "regular": BullseyeArrowIconRegularDuotone,
    "thin": BullseyeArrowIconThinDuotone,
  },
  "sharp": {
    "light": BullseyeArrowIconLightSharp,
    "regular": BullseyeArrowIconRegularSharp,
    "solid": BullseyeArrowIconSolidSharp,
    "thin": BullseyeArrowIconThinSharp,
  },
  "sharp-duotone": {
    "light": BullseyeArrowIconLightSharpDuotone,
    "regular": BullseyeArrowIconRegularSharpDuotone,
    "solid": BullseyeArrowIconSolidSharpDuotone,
    "thin": BullseyeArrowIconThinSharpDuotone,
  },
  "vellum": {
    "solid": BullseyeArrowIconSolidVellum,
  },
};

export const BullseyeArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
