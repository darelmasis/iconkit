import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WatchAppleIconLight as WatchAppleIconLightClassic, WatchAppleIconRegular as WatchAppleIconRegularClassic, WatchAppleIconSolid as WatchAppleIconSolidClassic, WatchAppleIconThin as WatchAppleIconThinClassic } from "../static/classic/w.js";
import { WatchAppleIconDefault as WatchAppleIconDefaultDuotone, WatchAppleIconLight as WatchAppleIconLightDuotone, WatchAppleIconRegular as WatchAppleIconRegularDuotone, WatchAppleIconThin as WatchAppleIconThinDuotone } from "../static/duotone/w.js";
import { WatchAppleIconLight as WatchAppleIconLightSharp, WatchAppleIconRegular as WatchAppleIconRegularSharp, WatchAppleIconSolid as WatchAppleIconSolidSharp, WatchAppleIconThin as WatchAppleIconThinSharp } from "../static/sharp/w.js";
import { WatchAppleIconLight as WatchAppleIconLightSharpDuotone, WatchAppleIconRegular as WatchAppleIconRegularSharpDuotone, WatchAppleIconSolid as WatchAppleIconSolidSharpDuotone, WatchAppleIconThin as WatchAppleIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WatchAppleIconLightClassic,
    "regular": WatchAppleIconRegularClassic,
    "solid": WatchAppleIconSolidClassic,
    "thin": WatchAppleIconThinClassic,
  },
  "duotone": {
    "default": WatchAppleIconDefaultDuotone,
    "light": WatchAppleIconLightDuotone,
    "regular": WatchAppleIconRegularDuotone,
    "thin": WatchAppleIconThinDuotone,
  },
  "sharp": {
    "light": WatchAppleIconLightSharp,
    "regular": WatchAppleIconRegularSharp,
    "solid": WatchAppleIconSolidSharp,
    "thin": WatchAppleIconThinSharp,
  },
  "sharp-duotone": {
    "light": WatchAppleIconLightSharpDuotone,
    "regular": WatchAppleIconRegularSharpDuotone,
    "solid": WatchAppleIconSolidSharpDuotone,
    "thin": WatchAppleIconThinSharpDuotone,
  },
};

export const WatchAppleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
