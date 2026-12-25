import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectExcludeIconLight as ObjectExcludeIconLightClassic, ObjectExcludeIconRegular as ObjectExcludeIconRegularClassic, ObjectExcludeIconSolid as ObjectExcludeIconSolidClassic, ObjectExcludeIconThin as ObjectExcludeIconThinClassic } from "../static/classic/o.js";
import { ObjectExcludeIconDefault as ObjectExcludeIconDefaultDuotone, ObjectExcludeIconLight as ObjectExcludeIconLightDuotone, ObjectExcludeIconRegular as ObjectExcludeIconRegularDuotone, ObjectExcludeIconThin as ObjectExcludeIconThinDuotone } from "../static/duotone/o.js";
import { ObjectExcludeIconLight as ObjectExcludeIconLightSharp, ObjectExcludeIconRegular as ObjectExcludeIconRegularSharp, ObjectExcludeIconSolid as ObjectExcludeIconSolidSharp, ObjectExcludeIconThin as ObjectExcludeIconThinSharp } from "../static/sharp/o.js";
import { ObjectExcludeIconLight as ObjectExcludeIconLightSharpDuotone, ObjectExcludeIconRegular as ObjectExcludeIconRegularSharpDuotone, ObjectExcludeIconSolid as ObjectExcludeIconSolidSharpDuotone, ObjectExcludeIconThin as ObjectExcludeIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectExcludeIconLightClassic,
    "regular": ObjectExcludeIconRegularClassic,
    "solid": ObjectExcludeIconSolidClassic,
    "thin": ObjectExcludeIconThinClassic,
  },
  "duotone": {
    "default": ObjectExcludeIconDefaultDuotone,
    "light": ObjectExcludeIconLightDuotone,
    "regular": ObjectExcludeIconRegularDuotone,
    "thin": ObjectExcludeIconThinDuotone,
  },
  "sharp": {
    "light": ObjectExcludeIconLightSharp,
    "regular": ObjectExcludeIconRegularSharp,
    "solid": ObjectExcludeIconSolidSharp,
    "thin": ObjectExcludeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectExcludeIconLightSharpDuotone,
    "regular": ObjectExcludeIconRegularSharpDuotone,
    "solid": ObjectExcludeIconSolidSharpDuotone,
    "thin": ObjectExcludeIconThinSharpDuotone,
  },
};

export const ObjectExcludeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
