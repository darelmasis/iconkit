import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SortDescIconLight as SortDescIconLightClassic, SortDescIconRegular as SortDescIconRegularClassic, SortDescIconSolid as SortDescIconSolidClassic, SortDescIconThin as SortDescIconThinClassic } from "../static/classic/s.js";
import { SortDescIconDefault as SortDescIconDefaultDuotone, SortDescIconLight as SortDescIconLightDuotone, SortDescIconRegular as SortDescIconRegularDuotone, SortDescIconThin as SortDescIconThinDuotone } from "../static/duotone/s.js";
import { SortDescIconLight as SortDescIconLightSharp, SortDescIconRegular as SortDescIconRegularSharp, SortDescIconSolid as SortDescIconSolidSharp, SortDescIconThin as SortDescIconThinSharp } from "../static/sharp/s.js";
import { SortDescIconLight as SortDescIconLightSharpDuotone, SortDescIconRegular as SortDescIconRegularSharpDuotone, SortDescIconSolid as SortDescIconSolidSharpDuotone, SortDescIconThin as SortDescIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SortDescIconLightClassic,
    "regular": SortDescIconRegularClassic,
    "solid": SortDescIconSolidClassic,
    "thin": SortDescIconThinClassic,
  },
  "duotone": {
    "default": SortDescIconDefaultDuotone,
    "light": SortDescIconLightDuotone,
    "regular": SortDescIconRegularDuotone,
    "thin": SortDescIconThinDuotone,
  },
  "sharp": {
    "light": SortDescIconLightSharp,
    "regular": SortDescIconRegularSharp,
    "solid": SortDescIconSolidSharp,
    "thin": SortDescIconThinSharp,
  },
  "sharp-duotone": {
    "light": SortDescIconLightSharpDuotone,
    "regular": SortDescIconRegularSharpDuotone,
    "solid": SortDescIconSolidSharpDuotone,
    "thin": SortDescIconThinSharpDuotone,
  },
};

export const SortDescIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
