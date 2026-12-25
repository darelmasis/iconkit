import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HotdogIconLight as HotdogIconLightClassic, HotdogIconRegular as HotdogIconRegularClassic, HotdogIconSolid as HotdogIconSolidClassic, HotdogIconThin as HotdogIconThinClassic } from "../static/classic/h.js";
import { HotdogIconDefault as HotdogIconDefaultDuotone, HotdogIconLight as HotdogIconLightDuotone, HotdogIconRegular as HotdogIconRegularDuotone, HotdogIconThin as HotdogIconThinDuotone } from "../static/duotone/h.js";
import { HotdogIconLight as HotdogIconLightSharp, HotdogIconRegular as HotdogIconRegularSharp, HotdogIconSolid as HotdogIconSolidSharp, HotdogIconThin as HotdogIconThinSharp } from "../static/sharp/h.js";
import { HotdogIconLight as HotdogIconLightSharpDuotone, HotdogIconRegular as HotdogIconRegularSharpDuotone, HotdogIconSolid as HotdogIconSolidSharpDuotone, HotdogIconThin as HotdogIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HotdogIconLightClassic,
    "regular": HotdogIconRegularClassic,
    "solid": HotdogIconSolidClassic,
    "thin": HotdogIconThinClassic,
  },
  "duotone": {
    "default": HotdogIconDefaultDuotone,
    "light": HotdogIconLightDuotone,
    "regular": HotdogIconRegularDuotone,
    "thin": HotdogIconThinDuotone,
  },
  "sharp": {
    "light": HotdogIconLightSharp,
    "regular": HotdogIconRegularSharp,
    "solid": HotdogIconSolidSharp,
    "thin": HotdogIconThinSharp,
  },
  "sharp-duotone": {
    "light": HotdogIconLightSharpDuotone,
    "regular": HotdogIconRegularSharpDuotone,
    "solid": HotdogIconSolidSharpDuotone,
    "thin": HotdogIconThinSharpDuotone,
  },
};

export const HotdogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
