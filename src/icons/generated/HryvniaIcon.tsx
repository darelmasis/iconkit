import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HryvniaIconLight as HryvniaIconLightClassic, HryvniaIconRegular as HryvniaIconRegularClassic, HryvniaIconSolid as HryvniaIconSolidClassic, HryvniaIconThin as HryvniaIconThinClassic } from "../static/classic/h.js";
import { HryvniaIconDefault as HryvniaIconDefaultDuotone, HryvniaIconLight as HryvniaIconLightDuotone, HryvniaIconRegular as HryvniaIconRegularDuotone, HryvniaIconThin as HryvniaIconThinDuotone } from "../static/duotone/h.js";
import { HryvniaIconLight as HryvniaIconLightSharp, HryvniaIconRegular as HryvniaIconRegularSharp, HryvniaIconSolid as HryvniaIconSolidSharp, HryvniaIconThin as HryvniaIconThinSharp } from "../static/sharp/h.js";
import { HryvniaIconLight as HryvniaIconLightSharpDuotone, HryvniaIconRegular as HryvniaIconRegularSharpDuotone, HryvniaIconSolid as HryvniaIconSolidSharpDuotone, HryvniaIconThin as HryvniaIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HryvniaIconLightClassic,
    "regular": HryvniaIconRegularClassic,
    "solid": HryvniaIconSolidClassic,
    "thin": HryvniaIconThinClassic,
  },
  "duotone": {
    "default": HryvniaIconDefaultDuotone,
    "light": HryvniaIconLightDuotone,
    "regular": HryvniaIconRegularDuotone,
    "thin": HryvniaIconThinDuotone,
  },
  "sharp": {
    "light": HryvniaIconLightSharp,
    "regular": HryvniaIconRegularSharp,
    "solid": HryvniaIconSolidSharp,
    "thin": HryvniaIconThinSharp,
  },
  "sharp-duotone": {
    "light": HryvniaIconLightSharpDuotone,
    "regular": HryvniaIconRegularSharpDuotone,
    "solid": HryvniaIconSolidSharpDuotone,
    "thin": HryvniaIconThinSharpDuotone,
  },
};

export const HryvniaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
