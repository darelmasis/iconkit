import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HamsaIconLight as HamsaIconLightClassic, HamsaIconRegular as HamsaIconRegularClassic, HamsaIconSolid as HamsaIconSolidClassic, HamsaIconThin as HamsaIconThinClassic } from "../static/classic/h.js";
import { HamsaIconDefault as HamsaIconDefaultDuotone, HamsaIconLight as HamsaIconLightDuotone, HamsaIconRegular as HamsaIconRegularDuotone, HamsaIconThin as HamsaIconThinDuotone } from "../static/duotone/h.js";
import { HamsaIconLight as HamsaIconLightSharp, HamsaIconRegular as HamsaIconRegularSharp, HamsaIconSolid as HamsaIconSolidSharp, HamsaIconThin as HamsaIconThinSharp } from "../static/sharp/h.js";
import { HamsaIconLight as HamsaIconLightSharpDuotone, HamsaIconRegular as HamsaIconRegularSharpDuotone, HamsaIconSolid as HamsaIconSolidSharpDuotone, HamsaIconThin as HamsaIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HamsaIconLightClassic,
    "regular": HamsaIconRegularClassic,
    "solid": HamsaIconSolidClassic,
    "thin": HamsaIconThinClassic,
  },
  "duotone": {
    "default": HamsaIconDefaultDuotone,
    "light": HamsaIconLightDuotone,
    "regular": HamsaIconRegularDuotone,
    "thin": HamsaIconThinDuotone,
  },
  "sharp": {
    "light": HamsaIconLightSharp,
    "regular": HamsaIconRegularSharp,
    "solid": HamsaIconSolidSharp,
    "thin": HamsaIconThinSharp,
  },
  "sharp-duotone": {
    "light": HamsaIconLightSharpDuotone,
    "regular": HamsaIconRegularSharpDuotone,
    "solid": HamsaIconSolidSharpDuotone,
    "thin": HamsaIconThinSharpDuotone,
  },
};

export const HamsaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
