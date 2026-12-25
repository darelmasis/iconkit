import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KazooIconLight as KazooIconLightClassic, KazooIconRegular as KazooIconRegularClassic, KazooIconSolid as KazooIconSolidClassic, KazooIconThin as KazooIconThinClassic } from "../static/classic/k.js";
import { KazooIconDefault as KazooIconDefaultDuotone, KazooIconLight as KazooIconLightDuotone, KazooIconRegular as KazooIconRegularDuotone, KazooIconThin as KazooIconThinDuotone } from "../static/duotone/k.js";
import { KazooIconLight as KazooIconLightSharp, KazooIconRegular as KazooIconRegularSharp, KazooIconSolid as KazooIconSolidSharp, KazooIconThin as KazooIconThinSharp } from "../static/sharp/k.js";
import { KazooIconLight as KazooIconLightSharpDuotone, KazooIconRegular as KazooIconRegularSharpDuotone, KazooIconSolid as KazooIconSolidSharpDuotone, KazooIconThin as KazooIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KazooIconLightClassic,
    "regular": KazooIconRegularClassic,
    "solid": KazooIconSolidClassic,
    "thin": KazooIconThinClassic,
  },
  "duotone": {
    "default": KazooIconDefaultDuotone,
    "light": KazooIconLightDuotone,
    "regular": KazooIconRegularDuotone,
    "thin": KazooIconThinDuotone,
  },
  "sharp": {
    "light": KazooIconLightSharp,
    "regular": KazooIconRegularSharp,
    "solid": KazooIconSolidSharp,
    "thin": KazooIconThinSharp,
  },
  "sharp-duotone": {
    "light": KazooIconLightSharpDuotone,
    "regular": KazooIconRegularSharpDuotone,
    "solid": KazooIconSolidSharpDuotone,
    "thin": KazooIconThinSharpDuotone,
  },
};

export const KazooIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
