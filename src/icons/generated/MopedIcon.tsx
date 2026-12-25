import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MopedIconLight as MopedIconLightClassic, MopedIconRegular as MopedIconRegularClassic, MopedIconSolid as MopedIconSolidClassic, MopedIconThin as MopedIconThinClassic } from "../static/classic/m.js";
import { MopedIconDefault as MopedIconDefaultDuotone, MopedIconLight as MopedIconLightDuotone, MopedIconRegular as MopedIconRegularDuotone, MopedIconThin as MopedIconThinDuotone } from "../static/duotone/m.js";
import { MopedIconLight as MopedIconLightSharp, MopedIconRegular as MopedIconRegularSharp, MopedIconSolid as MopedIconSolidSharp, MopedIconThin as MopedIconThinSharp } from "../static/sharp/m.js";
import { MopedIconLight as MopedIconLightSharpDuotone, MopedIconRegular as MopedIconRegularSharpDuotone, MopedIconSolid as MopedIconSolidSharpDuotone, MopedIconThin as MopedIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MopedIconLightClassic,
    "regular": MopedIconRegularClassic,
    "solid": MopedIconSolidClassic,
    "thin": MopedIconThinClassic,
  },
  "duotone": {
    "default": MopedIconDefaultDuotone,
    "light": MopedIconLightDuotone,
    "regular": MopedIconRegularDuotone,
    "thin": MopedIconThinDuotone,
  },
  "sharp": {
    "light": MopedIconLightSharp,
    "regular": MopedIconRegularSharp,
    "solid": MopedIconSolidSharp,
    "thin": MopedIconThinSharp,
  },
  "sharp-duotone": {
    "light": MopedIconLightSharpDuotone,
    "regular": MopedIconRegularSharpDuotone,
    "solid": MopedIconSolidSharpDuotone,
    "thin": MopedIconThinSharpDuotone,
  },
};

export const MopedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
