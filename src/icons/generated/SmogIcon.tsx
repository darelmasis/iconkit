import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SmogIconLight as SmogIconLightClassic, SmogIconRegular as SmogIconRegularClassic, SmogIconSolid as SmogIconSolidClassic, SmogIconThin as SmogIconThinClassic } from "../static/classic/s.js";
import { SmogIconDefault as SmogIconDefaultDuotone, SmogIconLight as SmogIconLightDuotone, SmogIconRegular as SmogIconRegularDuotone, SmogIconThin as SmogIconThinDuotone } from "../static/duotone/s.js";
import { SmogIconLight as SmogIconLightSharp, SmogIconRegular as SmogIconRegularSharp, SmogIconSolid as SmogIconSolidSharp, SmogIconThin as SmogIconThinSharp } from "../static/sharp/s.js";
import { SmogIconLight as SmogIconLightSharpDuotone, SmogIconRegular as SmogIconRegularSharpDuotone, SmogIconSolid as SmogIconSolidSharpDuotone, SmogIconThin as SmogIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SmogIconLightClassic,
    "regular": SmogIconRegularClassic,
    "solid": SmogIconSolidClassic,
    "thin": SmogIconThinClassic,
  },
  "duotone": {
    "default": SmogIconDefaultDuotone,
    "light": SmogIconLightDuotone,
    "regular": SmogIconRegularDuotone,
    "thin": SmogIconThinDuotone,
  },
  "sharp": {
    "light": SmogIconLightSharp,
    "regular": SmogIconRegularSharp,
    "solid": SmogIconSolidSharp,
    "thin": SmogIconThinSharp,
  },
  "sharp-duotone": {
    "light": SmogIconLightSharpDuotone,
    "regular": SmogIconRegularSharpDuotone,
    "solid": SmogIconSolidSharpDuotone,
    "thin": SmogIconThinSharpDuotone,
  },
};

export const SmogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
