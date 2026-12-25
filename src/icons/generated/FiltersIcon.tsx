import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FiltersIconLight as FiltersIconLightClassic, FiltersIconRegular as FiltersIconRegularClassic, FiltersIconSolid as FiltersIconSolidClassic, FiltersIconThin as FiltersIconThinClassic } from "../static/classic/f.js";
import { FiltersIconDefault as FiltersIconDefaultDuotone, FiltersIconLight as FiltersIconLightDuotone, FiltersIconRegular as FiltersIconRegularDuotone, FiltersIconThin as FiltersIconThinDuotone } from "../static/duotone/f.js";
import { FiltersIconLight as FiltersIconLightSharp, FiltersIconRegular as FiltersIconRegularSharp, FiltersIconSolid as FiltersIconSolidSharp, FiltersIconThin as FiltersIconThinSharp } from "../static/sharp/f.js";
import { FiltersIconLight as FiltersIconLightSharpDuotone, FiltersIconRegular as FiltersIconRegularSharpDuotone, FiltersIconSolid as FiltersIconSolidSharpDuotone, FiltersIconThin as FiltersIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FiltersIconLightClassic,
    "regular": FiltersIconRegularClassic,
    "solid": FiltersIconSolidClassic,
    "thin": FiltersIconThinClassic,
  },
  "duotone": {
    "default": FiltersIconDefaultDuotone,
    "light": FiltersIconLightDuotone,
    "regular": FiltersIconRegularDuotone,
    "thin": FiltersIconThinDuotone,
  },
  "sharp": {
    "light": FiltersIconLightSharp,
    "regular": FiltersIconRegularSharp,
    "solid": FiltersIconSolidSharp,
    "thin": FiltersIconThinSharp,
  },
  "sharp-duotone": {
    "light": FiltersIconLightSharpDuotone,
    "regular": FiltersIconRegularSharpDuotone,
    "solid": FiltersIconSolidSharpDuotone,
    "thin": FiltersIconThinSharpDuotone,
  },
};

export const FiltersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
