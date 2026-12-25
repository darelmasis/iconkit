import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WatchIconLight as WatchIconLightClassic, WatchIconRegular as WatchIconRegularClassic, WatchIconSolid as WatchIconSolidClassic, WatchIconThin as WatchIconThinClassic } from "../static/classic/w.js";
import { WatchIconDefault as WatchIconDefaultDuotone, WatchIconLight as WatchIconLightDuotone, WatchIconRegular as WatchIconRegularDuotone, WatchIconThin as WatchIconThinDuotone } from "../static/duotone/w.js";
import { WatchIconLight as WatchIconLightSharp, WatchIconRegular as WatchIconRegularSharp, WatchIconSolid as WatchIconSolidSharp, WatchIconThin as WatchIconThinSharp } from "../static/sharp/w.js";
import { WatchIconLight as WatchIconLightSharpDuotone, WatchIconRegular as WatchIconRegularSharpDuotone, WatchIconSolid as WatchIconSolidSharpDuotone, WatchIconThin as WatchIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WatchIconLightClassic,
    "regular": WatchIconRegularClassic,
    "solid": WatchIconSolidClassic,
    "thin": WatchIconThinClassic,
  },
  "duotone": {
    "default": WatchIconDefaultDuotone,
    "light": WatchIconLightDuotone,
    "regular": WatchIconRegularDuotone,
    "thin": WatchIconThinDuotone,
  },
  "sharp": {
    "light": WatchIconLightSharp,
    "regular": WatchIconRegularSharp,
    "solid": WatchIconSolidSharp,
    "thin": WatchIconThinSharp,
  },
  "sharp-duotone": {
    "light": WatchIconLightSharpDuotone,
    "regular": WatchIconRegularSharpDuotone,
    "solid": WatchIconSolidSharpDuotone,
    "thin": WatchIconThinSharpDuotone,
  },
};

export const WatchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
