import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HorizontalRuleIconLight as HorizontalRuleIconLightClassic, HorizontalRuleIconRegular as HorizontalRuleIconRegularClassic, HorizontalRuleIconSolid as HorizontalRuleIconSolidClassic, HorizontalRuleIconThin as HorizontalRuleIconThinClassic } from "../static/classic/h.js";
import { HorizontalRuleIconLight as HorizontalRuleIconLightDuotone, HorizontalRuleIconRegular as HorizontalRuleIconRegularDuotone, HorizontalRuleIconThin as HorizontalRuleIconThinDuotone } from "../static/duotone/h.js";
import { HorizontalRuleIconLight as HorizontalRuleIconLightSharp, HorizontalRuleIconRegular as HorizontalRuleIconRegularSharp, HorizontalRuleIconSolid as HorizontalRuleIconSolidSharp, HorizontalRuleIconThin as HorizontalRuleIconThinSharp } from "../static/sharp/h.js";
import { HorizontalRuleIconLight as HorizontalRuleIconLightSharpDuotone, HorizontalRuleIconRegular as HorizontalRuleIconRegularSharpDuotone, HorizontalRuleIconThin as HorizontalRuleIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HorizontalRuleIconLightClassic,
    "regular": HorizontalRuleIconRegularClassic,
    "solid": HorizontalRuleIconSolidClassic,
    "thin": HorizontalRuleIconThinClassic,
  },
  "duotone": {
    "light": HorizontalRuleIconLightDuotone,
    "regular": HorizontalRuleIconRegularDuotone,
    "thin": HorizontalRuleIconThinDuotone,
  },
  "sharp": {
    "light": HorizontalRuleIconLightSharp,
    "regular": HorizontalRuleIconRegularSharp,
    "solid": HorizontalRuleIconSolidSharp,
    "thin": HorizontalRuleIconThinSharp,
  },
  "sharp-duotone": {
    "light": HorizontalRuleIconLightSharpDuotone,
    "regular": HorizontalRuleIconRegularSharpDuotone,
    "thin": HorizontalRuleIconThinSharpDuotone,
  },
};

export const HorizontalRuleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
