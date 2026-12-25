import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleDollarToSlotIconLight as CircleDollarToSlotIconLightClassic, CircleDollarToSlotIconRegular as CircleDollarToSlotIconRegularClassic, CircleDollarToSlotIconSolid as CircleDollarToSlotIconSolidClassic, CircleDollarToSlotIconThin as CircleDollarToSlotIconThinClassic } from "../static/classic/c.js";
import { CircleDollarToSlotIconDefault as CircleDollarToSlotIconDefaultDuotone, CircleDollarToSlotIconLight as CircleDollarToSlotIconLightDuotone, CircleDollarToSlotIconRegular as CircleDollarToSlotIconRegularDuotone, CircleDollarToSlotIconThin as CircleDollarToSlotIconThinDuotone } from "../static/duotone/c.js";
import { CircleDollarToSlotIconLight as CircleDollarToSlotIconLightSharp, CircleDollarToSlotIconRegular as CircleDollarToSlotIconRegularSharp, CircleDollarToSlotIconSolid as CircleDollarToSlotIconSolidSharp, CircleDollarToSlotIconThin as CircleDollarToSlotIconThinSharp } from "../static/sharp/c.js";
import { CircleDollarToSlotIconLight as CircleDollarToSlotIconLightSharpDuotone, CircleDollarToSlotIconRegular as CircleDollarToSlotIconRegularSharpDuotone, CircleDollarToSlotIconSolid as CircleDollarToSlotIconSolidSharpDuotone, CircleDollarToSlotIconThin as CircleDollarToSlotIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleDollarToSlotIconLightClassic,
    "regular": CircleDollarToSlotIconRegularClassic,
    "solid": CircleDollarToSlotIconSolidClassic,
    "thin": CircleDollarToSlotIconThinClassic,
  },
  "duotone": {
    "default": CircleDollarToSlotIconDefaultDuotone,
    "light": CircleDollarToSlotIconLightDuotone,
    "regular": CircleDollarToSlotIconRegularDuotone,
    "thin": CircleDollarToSlotIconThinDuotone,
  },
  "sharp": {
    "light": CircleDollarToSlotIconLightSharp,
    "regular": CircleDollarToSlotIconRegularSharp,
    "solid": CircleDollarToSlotIconSolidSharp,
    "thin": CircleDollarToSlotIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleDollarToSlotIconLightSharpDuotone,
    "regular": CircleDollarToSlotIconRegularSharpDuotone,
    "solid": CircleDollarToSlotIconSolidSharpDuotone,
    "thin": CircleDollarToSlotIconThinSharpDuotone,
  },
};

export const CircleDollarToSlotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
