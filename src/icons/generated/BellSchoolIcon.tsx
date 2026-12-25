import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellSchoolIconLight as BellSchoolIconLightClassic, BellSchoolIconRegular as BellSchoolIconRegularClassic, BellSchoolIconSolid as BellSchoolIconSolidClassic, BellSchoolIconThin as BellSchoolIconThinClassic } from "../static/classic/b.js";
import { BellSchoolIconDefault as BellSchoolIconDefaultDuotone, BellSchoolIconLight as BellSchoolIconLightDuotone, BellSchoolIconRegular as BellSchoolIconRegularDuotone, BellSchoolIconThin as BellSchoolIconThinDuotone } from "../static/duotone/b.js";
import { BellSchoolIconLight as BellSchoolIconLightSharp, BellSchoolIconRegular as BellSchoolIconRegularSharp, BellSchoolIconSolid as BellSchoolIconSolidSharp, BellSchoolIconThin as BellSchoolIconThinSharp } from "../static/sharp/b.js";
import { BellSchoolIconLight as BellSchoolIconLightSharpDuotone, BellSchoolIconRegular as BellSchoolIconRegularSharpDuotone, BellSchoolIconSolid as BellSchoolIconSolidSharpDuotone, BellSchoolIconThin as BellSchoolIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellSchoolIconLightClassic,
    "regular": BellSchoolIconRegularClassic,
    "solid": BellSchoolIconSolidClassic,
    "thin": BellSchoolIconThinClassic,
  },
  "duotone": {
    "default": BellSchoolIconDefaultDuotone,
    "light": BellSchoolIconLightDuotone,
    "regular": BellSchoolIconRegularDuotone,
    "thin": BellSchoolIconThinDuotone,
  },
  "sharp": {
    "light": BellSchoolIconLightSharp,
    "regular": BellSchoolIconRegularSharp,
    "solid": BellSchoolIconSolidSharp,
    "thin": BellSchoolIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellSchoolIconLightSharpDuotone,
    "regular": BellSchoolIconRegularSharpDuotone,
    "solid": BellSchoolIconSolidSharpDuotone,
    "thin": BellSchoolIconThinSharpDuotone,
  },
};

export const BellSchoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
