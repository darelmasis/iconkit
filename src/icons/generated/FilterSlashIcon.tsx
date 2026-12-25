import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilterSlashIconLight as FilterSlashIconLightClassic, FilterSlashIconRegular as FilterSlashIconRegularClassic, FilterSlashIconSolid as FilterSlashIconSolidClassic, FilterSlashIconThin as FilterSlashIconThinClassic } from "../static/classic/f.js";
import { FilterSlashIconDefault as FilterSlashIconDefaultDuotone, FilterSlashIconLight as FilterSlashIconLightDuotone, FilterSlashIconRegular as FilterSlashIconRegularDuotone, FilterSlashIconThin as FilterSlashIconThinDuotone } from "../static/duotone/f.js";
import { FilterSlashIconLight as FilterSlashIconLightSharp, FilterSlashIconRegular as FilterSlashIconRegularSharp, FilterSlashIconSolid as FilterSlashIconSolidSharp, FilterSlashIconThin as FilterSlashIconThinSharp } from "../static/sharp/f.js";
import { FilterSlashIconLight as FilterSlashIconLightSharpDuotone, FilterSlashIconRegular as FilterSlashIconRegularSharpDuotone, FilterSlashIconSolid as FilterSlashIconSolidSharpDuotone, FilterSlashIconThin as FilterSlashIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilterSlashIconLightClassic,
    "regular": FilterSlashIconRegularClassic,
    "solid": FilterSlashIconSolidClassic,
    "thin": FilterSlashIconThinClassic,
  },
  "duotone": {
    "default": FilterSlashIconDefaultDuotone,
    "light": FilterSlashIconLightDuotone,
    "regular": FilterSlashIconRegularDuotone,
    "thin": FilterSlashIconThinDuotone,
  },
  "sharp": {
    "light": FilterSlashIconLightSharp,
    "regular": FilterSlashIconRegularSharp,
    "solid": FilterSlashIconSolidSharp,
    "thin": FilterSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilterSlashIconLightSharpDuotone,
    "regular": FilterSlashIconRegularSharpDuotone,
    "solid": FilterSlashIconSolidSharpDuotone,
    "thin": FilterSlashIconThinSharpDuotone,
  },
};

export const FilterSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
