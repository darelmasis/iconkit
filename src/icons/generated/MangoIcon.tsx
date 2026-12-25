import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MangoIconLight as MangoIconLightClassic, MangoIconRegular as MangoIconRegularClassic, MangoIconSolid as MangoIconSolidClassic, MangoIconThin as MangoIconThinClassic } from "../static/classic/m.js";
import { MangoIconDefault as MangoIconDefaultDuotone, MangoIconLight as MangoIconLightDuotone, MangoIconRegular as MangoIconRegularDuotone, MangoIconThin as MangoIconThinDuotone } from "../static/duotone/m.js";
import { MangoIconLight as MangoIconLightSharp, MangoIconRegular as MangoIconRegularSharp, MangoIconSolid as MangoIconSolidSharp, MangoIconThin as MangoIconThinSharp } from "../static/sharp/m.js";
import { MangoIconLight as MangoIconLightSharpDuotone, MangoIconRegular as MangoIconRegularSharpDuotone, MangoIconSolid as MangoIconSolidSharpDuotone, MangoIconThin as MangoIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MangoIconLightClassic,
    "regular": MangoIconRegularClassic,
    "solid": MangoIconSolidClassic,
    "thin": MangoIconThinClassic,
  },
  "duotone": {
    "default": MangoIconDefaultDuotone,
    "light": MangoIconLightDuotone,
    "regular": MangoIconRegularDuotone,
    "thin": MangoIconThinDuotone,
  },
  "sharp": {
    "light": MangoIconLightSharp,
    "regular": MangoIconRegularSharp,
    "solid": MangoIconSolidSharp,
    "thin": MangoIconThinSharp,
  },
  "sharp-duotone": {
    "light": MangoIconLightSharpDuotone,
    "regular": MangoIconRegularSharpDuotone,
    "solid": MangoIconSolidSharpDuotone,
    "thin": MangoIconThinSharpDuotone,
  },
};

export const MangoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
