import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TarpDropletIconLight as TarpDropletIconLightClassic, TarpDropletIconRegular as TarpDropletIconRegularClassic, TarpDropletIconSolid as TarpDropletIconSolidClassic, TarpDropletIconThin as TarpDropletIconThinClassic } from "../static/classic/t.js";
import { TarpDropletIconDefault as TarpDropletIconDefaultDuotone, TarpDropletIconLight as TarpDropletIconLightDuotone, TarpDropletIconRegular as TarpDropletIconRegularDuotone, TarpDropletIconThin as TarpDropletIconThinDuotone } from "../static/duotone/t.js";
import { TarpDropletIconLight as TarpDropletIconLightSharp, TarpDropletIconRegular as TarpDropletIconRegularSharp, TarpDropletIconSolid as TarpDropletIconSolidSharp, TarpDropletIconThin as TarpDropletIconThinSharp } from "../static/sharp/t.js";
import { TarpDropletIconLight as TarpDropletIconLightSharpDuotone, TarpDropletIconRegular as TarpDropletIconRegularSharpDuotone, TarpDropletIconSolid as TarpDropletIconSolidSharpDuotone, TarpDropletIconThin as TarpDropletIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TarpDropletIconLightClassic,
    "regular": TarpDropletIconRegularClassic,
    "solid": TarpDropletIconSolidClassic,
    "thin": TarpDropletIconThinClassic,
  },
  "duotone": {
    "default": TarpDropletIconDefaultDuotone,
    "light": TarpDropletIconLightDuotone,
    "regular": TarpDropletIconRegularDuotone,
    "thin": TarpDropletIconThinDuotone,
  },
  "sharp": {
    "light": TarpDropletIconLightSharp,
    "regular": TarpDropletIconRegularSharp,
    "solid": TarpDropletIconSolidSharp,
    "thin": TarpDropletIconThinSharp,
  },
  "sharp-duotone": {
    "light": TarpDropletIconLightSharpDuotone,
    "regular": TarpDropletIconRegularSharpDuotone,
    "solid": TarpDropletIconSolidSharpDuotone,
    "thin": TarpDropletIconThinSharpDuotone,
  },
};

export const TarpDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
