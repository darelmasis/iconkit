import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MeerkatIconLight as MeerkatIconLightClassic, MeerkatIconRegular as MeerkatIconRegularClassic, MeerkatIconSolid as MeerkatIconSolidClassic, MeerkatIconThin as MeerkatIconThinClassic } from "../static/classic/m.js";
import { MeerkatIconDefault as MeerkatIconDefaultDuotone, MeerkatIconLight as MeerkatIconLightDuotone, MeerkatIconRegular as MeerkatIconRegularDuotone, MeerkatIconThin as MeerkatIconThinDuotone } from "../static/duotone/m.js";
import { MeerkatIconLight as MeerkatIconLightSharp, MeerkatIconRegular as MeerkatIconRegularSharp, MeerkatIconSolid as MeerkatIconSolidSharp, MeerkatIconThin as MeerkatIconThinSharp } from "../static/sharp/m.js";
import { MeerkatIconLight as MeerkatIconLightSharpDuotone, MeerkatIconRegular as MeerkatIconRegularSharpDuotone, MeerkatIconSolid as MeerkatIconSolidSharpDuotone, MeerkatIconThin as MeerkatIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MeerkatIconLightClassic,
    "regular": MeerkatIconRegularClassic,
    "solid": MeerkatIconSolidClassic,
    "thin": MeerkatIconThinClassic,
  },
  "duotone": {
    "default": MeerkatIconDefaultDuotone,
    "light": MeerkatIconLightDuotone,
    "regular": MeerkatIconRegularDuotone,
    "thin": MeerkatIconThinDuotone,
  },
  "sharp": {
    "light": MeerkatIconLightSharp,
    "regular": MeerkatIconRegularSharp,
    "solid": MeerkatIconSolidSharp,
    "thin": MeerkatIconThinSharp,
  },
  "sharp-duotone": {
    "light": MeerkatIconLightSharpDuotone,
    "regular": MeerkatIconRegularSharpDuotone,
    "solid": MeerkatIconSolidSharpDuotone,
    "thin": MeerkatIconThinSharpDuotone,
  },
};

export const MeerkatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
