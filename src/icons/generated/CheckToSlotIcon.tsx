import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CheckToSlotIconLight as CheckToSlotIconLightClassic, CheckToSlotIconRegular as CheckToSlotIconRegularClassic, CheckToSlotIconSolid as CheckToSlotIconSolidClassic, CheckToSlotIconThin as CheckToSlotIconThinClassic } from "../static/classic/c.js";
import { CheckToSlotIconDefault as CheckToSlotIconDefaultDuotone, CheckToSlotIconLight as CheckToSlotIconLightDuotone, CheckToSlotIconRegular as CheckToSlotIconRegularDuotone, CheckToSlotIconThin as CheckToSlotIconThinDuotone } from "../static/duotone/c.js";
import { CheckToSlotIconLight as CheckToSlotIconLightSharp, CheckToSlotIconRegular as CheckToSlotIconRegularSharp, CheckToSlotIconSolid as CheckToSlotIconSolidSharp, CheckToSlotIconThin as CheckToSlotIconThinSharp } from "../static/sharp/c.js";
import { CheckToSlotIconLight as CheckToSlotIconLightSharpDuotone, CheckToSlotIconRegular as CheckToSlotIconRegularSharpDuotone, CheckToSlotIconSolid as CheckToSlotIconSolidSharpDuotone, CheckToSlotIconThin as CheckToSlotIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CheckToSlotIconLightClassic,
    "regular": CheckToSlotIconRegularClassic,
    "solid": CheckToSlotIconSolidClassic,
    "thin": CheckToSlotIconThinClassic,
  },
  "duotone": {
    "default": CheckToSlotIconDefaultDuotone,
    "light": CheckToSlotIconLightDuotone,
    "regular": CheckToSlotIconRegularDuotone,
    "thin": CheckToSlotIconThinDuotone,
  },
  "sharp": {
    "light": CheckToSlotIconLightSharp,
    "regular": CheckToSlotIconRegularSharp,
    "solid": CheckToSlotIconSolidSharp,
    "thin": CheckToSlotIconThinSharp,
  },
  "sharp-duotone": {
    "light": CheckToSlotIconLightSharpDuotone,
    "regular": CheckToSlotIconRegularSharpDuotone,
    "solid": CheckToSlotIconSolidSharpDuotone,
    "thin": CheckToSlotIconThinSharpDuotone,
  },
};

export const CheckToSlotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
