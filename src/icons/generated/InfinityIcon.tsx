import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InfinityIconLight as InfinityIconLightClassic, InfinityIconRegular as InfinityIconRegularClassic, InfinityIconSolid as InfinityIconSolidClassic, InfinityIconThin as InfinityIconThinClassic } from "../static/classic/i.js";
import { InfinityIconLight as InfinityIconLightDuotone, InfinityIconRegular as InfinityIconRegularDuotone, InfinityIconThin as InfinityIconThinDuotone } from "../static/duotone/i.js";
import { InfinityIconLight as InfinityIconLightSharp, InfinityIconRegular as InfinityIconRegularSharp, InfinityIconSolid as InfinityIconSolidSharp, InfinityIconThin as InfinityIconThinSharp } from "../static/sharp/i.js";
import { InfinityIconLight as InfinityIconLightSharpDuotone, InfinityIconRegular as InfinityIconRegularSharpDuotone, InfinityIconThin as InfinityIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InfinityIconLightClassic,
    "regular": InfinityIconRegularClassic,
    "solid": InfinityIconSolidClassic,
    "thin": InfinityIconThinClassic,
  },
  "duotone": {
    "light": InfinityIconLightDuotone,
    "regular": InfinityIconRegularDuotone,
    "thin": InfinityIconThinDuotone,
  },
  "sharp": {
    "light": InfinityIconLightSharp,
    "regular": InfinityIconRegularSharp,
    "solid": InfinityIconSolidSharp,
    "thin": InfinityIconThinSharp,
  },
  "sharp-duotone": {
    "light": InfinityIconLightSharpDuotone,
    "regular": InfinityIconRegularSharpDuotone,
    "thin": InfinityIconThinSharpDuotone,
  },
};

export const InfinityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
