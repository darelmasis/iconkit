import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WatchSmartIconLight as WatchSmartIconLightClassic, WatchSmartIconRegular as WatchSmartIconRegularClassic, WatchSmartIconSolid as WatchSmartIconSolidClassic, WatchSmartIconThin as WatchSmartIconThinClassic } from "../static/classic/w.js";
import { WatchSmartIconDefault as WatchSmartIconDefaultDuotone, WatchSmartIconLight as WatchSmartIconLightDuotone, WatchSmartIconRegular as WatchSmartIconRegularDuotone, WatchSmartIconThin as WatchSmartIconThinDuotone } from "../static/duotone/w.js";
import { WatchSmartIconLight as WatchSmartIconLightSharp, WatchSmartIconRegular as WatchSmartIconRegularSharp, WatchSmartIconSolid as WatchSmartIconSolidSharp, WatchSmartIconThin as WatchSmartIconThinSharp } from "../static/sharp/w.js";
import { WatchSmartIconLight as WatchSmartIconLightSharpDuotone, WatchSmartIconRegular as WatchSmartIconRegularSharpDuotone, WatchSmartIconSolid as WatchSmartIconSolidSharpDuotone, WatchSmartIconThin as WatchSmartIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WatchSmartIconLightClassic,
    "regular": WatchSmartIconRegularClassic,
    "solid": WatchSmartIconSolidClassic,
    "thin": WatchSmartIconThinClassic,
  },
  "duotone": {
    "default": WatchSmartIconDefaultDuotone,
    "light": WatchSmartIconLightDuotone,
    "regular": WatchSmartIconRegularDuotone,
    "thin": WatchSmartIconThinDuotone,
  },
  "sharp": {
    "light": WatchSmartIconLightSharp,
    "regular": WatchSmartIconRegularSharp,
    "solid": WatchSmartIconSolidSharp,
    "thin": WatchSmartIconThinSharp,
  },
  "sharp-duotone": {
    "light": WatchSmartIconLightSharpDuotone,
    "regular": WatchSmartIconRegularSharpDuotone,
    "solid": WatchSmartIconSolidSharpDuotone,
    "thin": WatchSmartIconThinSharpDuotone,
  },
};

export const WatchSmartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
