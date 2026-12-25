import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlmostEqualToIconLight as AlmostEqualToIconLightClassic, AlmostEqualToIconRegular as AlmostEqualToIconRegularClassic, AlmostEqualToIconSolid as AlmostEqualToIconSolidClassic, AlmostEqualToIconThin as AlmostEqualToIconThinClassic } from "../static/classic/a.js";
import { AlmostEqualToIconLight as AlmostEqualToIconLightDuotone, AlmostEqualToIconRegular as AlmostEqualToIconRegularDuotone, AlmostEqualToIconThin as AlmostEqualToIconThinDuotone } from "../static/duotone/a.js";
import { AlmostEqualToIconLight as AlmostEqualToIconLightSharp, AlmostEqualToIconRegular as AlmostEqualToIconRegularSharp, AlmostEqualToIconSolid as AlmostEqualToIconSolidSharp, AlmostEqualToIconThin as AlmostEqualToIconThinSharp } from "../static/sharp/a.js";
import { AlmostEqualToIconLight as AlmostEqualToIconLightSharpDuotone, AlmostEqualToIconRegular as AlmostEqualToIconRegularSharpDuotone, AlmostEqualToIconThin as AlmostEqualToIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlmostEqualToIconLightClassic,
    "regular": AlmostEqualToIconRegularClassic,
    "solid": AlmostEqualToIconSolidClassic,
    "thin": AlmostEqualToIconThinClassic,
  },
  "duotone": {
    "light": AlmostEqualToIconLightDuotone,
    "regular": AlmostEqualToIconRegularDuotone,
    "thin": AlmostEqualToIconThinDuotone,
  },
  "sharp": {
    "light": AlmostEqualToIconLightSharp,
    "regular": AlmostEqualToIconRegularSharp,
    "solid": AlmostEqualToIconSolidSharp,
    "thin": AlmostEqualToIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlmostEqualToIconLightSharpDuotone,
    "regular": AlmostEqualToIconRegularSharpDuotone,
    "thin": AlmostEqualToIconThinSharpDuotone,
  },
};

export const AlmostEqualToIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
