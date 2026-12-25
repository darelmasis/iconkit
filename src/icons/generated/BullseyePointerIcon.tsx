import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BullseyePointerIconLight as BullseyePointerIconLightClassic, BullseyePointerIconRegular as BullseyePointerIconRegularClassic, BullseyePointerIconSolid as BullseyePointerIconSolidClassic, BullseyePointerIconThin as BullseyePointerIconThinClassic } from "../static/classic/b.js";
import { BullseyePointerIconDefault as BullseyePointerIconDefaultDuotone, BullseyePointerIconLight as BullseyePointerIconLightDuotone, BullseyePointerIconRegular as BullseyePointerIconRegularDuotone, BullseyePointerIconThin as BullseyePointerIconThinDuotone } from "../static/duotone/b.js";
import { BullseyePointerIconLight as BullseyePointerIconLightSharp, BullseyePointerIconRegular as BullseyePointerIconRegularSharp, BullseyePointerIconSolid as BullseyePointerIconSolidSharp, BullseyePointerIconThin as BullseyePointerIconThinSharp } from "../static/sharp/b.js";
import { BullseyePointerIconLight as BullseyePointerIconLightSharpDuotone, BullseyePointerIconRegular as BullseyePointerIconRegularSharpDuotone, BullseyePointerIconSolid as BullseyePointerIconSolidSharpDuotone, BullseyePointerIconThin as BullseyePointerIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BullseyePointerIconLightClassic,
    "regular": BullseyePointerIconRegularClassic,
    "solid": BullseyePointerIconSolidClassic,
    "thin": BullseyePointerIconThinClassic,
  },
  "duotone": {
    "default": BullseyePointerIconDefaultDuotone,
    "light": BullseyePointerIconLightDuotone,
    "regular": BullseyePointerIconRegularDuotone,
    "thin": BullseyePointerIconThinDuotone,
  },
  "sharp": {
    "light": BullseyePointerIconLightSharp,
    "regular": BullseyePointerIconRegularSharp,
    "solid": BullseyePointerIconSolidSharp,
    "thin": BullseyePointerIconThinSharp,
  },
  "sharp-duotone": {
    "light": BullseyePointerIconLightSharpDuotone,
    "regular": BullseyePointerIconRegularSharpDuotone,
    "solid": BullseyePointerIconSolidSharpDuotone,
    "thin": BullseyePointerIconThinSharpDuotone,
  },
};

export const BullseyePointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
