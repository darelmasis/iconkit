import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TeethOpenIconLight as TeethOpenIconLightClassic, TeethOpenIconRegular as TeethOpenIconRegularClassic, TeethOpenIconSolid as TeethOpenIconSolidClassic, TeethOpenIconThin as TeethOpenIconThinClassic } from "../static/classic/t.js";
import { TeethOpenIconDefault as TeethOpenIconDefaultDuotone, TeethOpenIconLight as TeethOpenIconLightDuotone, TeethOpenIconRegular as TeethOpenIconRegularDuotone, TeethOpenIconThin as TeethOpenIconThinDuotone } from "../static/duotone/t.js";
import { TeethOpenIconLight as TeethOpenIconLightSharp, TeethOpenIconRegular as TeethOpenIconRegularSharp, TeethOpenIconSolid as TeethOpenIconSolidSharp, TeethOpenIconThin as TeethOpenIconThinSharp } from "../static/sharp/t.js";
import { TeethOpenIconLight as TeethOpenIconLightSharpDuotone, TeethOpenIconRegular as TeethOpenIconRegularSharpDuotone, TeethOpenIconSolid as TeethOpenIconSolidSharpDuotone, TeethOpenIconThin as TeethOpenIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TeethOpenIconLightClassic,
    "regular": TeethOpenIconRegularClassic,
    "solid": TeethOpenIconSolidClassic,
    "thin": TeethOpenIconThinClassic,
  },
  "duotone": {
    "default": TeethOpenIconDefaultDuotone,
    "light": TeethOpenIconLightDuotone,
    "regular": TeethOpenIconRegularDuotone,
    "thin": TeethOpenIconThinDuotone,
  },
  "sharp": {
    "light": TeethOpenIconLightSharp,
    "regular": TeethOpenIconRegularSharp,
    "solid": TeethOpenIconSolidSharp,
    "thin": TeethOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": TeethOpenIconLightSharpDuotone,
    "regular": TeethOpenIconRegularSharpDuotone,
    "solid": TeethOpenIconSolidSharpDuotone,
    "thin": TeethOpenIconThinSharpDuotone,
  },
};

export const TeethOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
