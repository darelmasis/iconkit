import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DressIconLight as DressIconLightClassic, DressIconRegular as DressIconRegularClassic, DressIconSolid as DressIconSolidClassic, DressIconThin as DressIconThinClassic } from "../static/classic/d.js";
import { DressIconDefault as DressIconDefaultDuotone, DressIconLight as DressIconLightDuotone, DressIconRegular as DressIconRegularDuotone, DressIconThin as DressIconThinDuotone } from "../static/duotone/d.js";
import { DressIconLight as DressIconLightSharp, DressIconRegular as DressIconRegularSharp, DressIconSolid as DressIconSolidSharp, DressIconThin as DressIconThinSharp } from "../static/sharp/d.js";
import { DressIconLight as DressIconLightSharpDuotone, DressIconRegular as DressIconRegularSharpDuotone, DressIconSolid as DressIconSolidSharpDuotone, DressIconThin as DressIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DressIconLightClassic,
    "regular": DressIconRegularClassic,
    "solid": DressIconSolidClassic,
    "thin": DressIconThinClassic,
  },
  "duotone": {
    "default": DressIconDefaultDuotone,
    "light": DressIconLightDuotone,
    "regular": DressIconRegularDuotone,
    "thin": DressIconThinDuotone,
  },
  "sharp": {
    "light": DressIconLightSharp,
    "regular": DressIconRegularSharp,
    "solid": DressIconSolidSharp,
    "thin": DressIconThinSharp,
  },
  "sharp-duotone": {
    "light": DressIconLightSharpDuotone,
    "regular": DressIconRegularSharpDuotone,
    "solid": DressIconSolidSharpDuotone,
    "thin": DressIconThinSharpDuotone,
  },
};

export const DressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
