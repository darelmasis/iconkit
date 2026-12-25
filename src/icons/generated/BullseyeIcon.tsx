import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BullseyeIconLight as BullseyeIconLightClassic, BullseyeIconRegular as BullseyeIconRegularClassic, BullseyeIconSolid as BullseyeIconSolidClassic, BullseyeIconThin as BullseyeIconThinClassic } from "../static/classic/b.js";
import { BullseyeIconDefault as BullseyeIconDefaultDuotone, BullseyeIconLight as BullseyeIconLightDuotone, BullseyeIconRegular as BullseyeIconRegularDuotone, BullseyeIconThin as BullseyeIconThinDuotone } from "../static/duotone/b.js";
import { BullseyeIconLight as BullseyeIconLightSharp, BullseyeIconRegular as BullseyeIconRegularSharp, BullseyeIconSolid as BullseyeIconSolidSharp, BullseyeIconThin as BullseyeIconThinSharp } from "../static/sharp/b.js";
import { BullseyeIconLight as BullseyeIconLightSharpDuotone, BullseyeIconRegular as BullseyeIconRegularSharpDuotone, BullseyeIconSolid as BullseyeIconSolidSharpDuotone, BullseyeIconThin as BullseyeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BullseyeIconLightClassic,
    "regular": BullseyeIconRegularClassic,
    "solid": BullseyeIconSolidClassic,
    "thin": BullseyeIconThinClassic,
  },
  "duotone": {
    "default": BullseyeIconDefaultDuotone,
    "light": BullseyeIconLightDuotone,
    "regular": BullseyeIconRegularDuotone,
    "thin": BullseyeIconThinDuotone,
  },
  "sharp": {
    "light": BullseyeIconLightSharp,
    "regular": BullseyeIconRegularSharp,
    "solid": BullseyeIconSolidSharp,
    "thin": BullseyeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BullseyeIconLightSharpDuotone,
    "regular": BullseyeIconRegularSharpDuotone,
    "solid": BullseyeIconSolidSharpDuotone,
    "thin": BullseyeIconThinSharpDuotone,
  },
};

export const BullseyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
