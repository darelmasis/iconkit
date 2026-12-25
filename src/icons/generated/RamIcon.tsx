import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RamIconLight as RamIconLightClassic, RamIconRegular as RamIconRegularClassic, RamIconSolid as RamIconSolidClassic, RamIconThin as RamIconThinClassic } from "../static/classic/r.js";
import { RamIconDefault as RamIconDefaultDuotone, RamIconLight as RamIconLightDuotone, RamIconRegular as RamIconRegularDuotone, RamIconThin as RamIconThinDuotone } from "../static/duotone/r.js";
import { RamIconLight as RamIconLightSharp, RamIconRegular as RamIconRegularSharp, RamIconSolid as RamIconSolidSharp, RamIconThin as RamIconThinSharp } from "../static/sharp/r.js";
import { RamIconLight as RamIconLightSharpDuotone, RamIconRegular as RamIconRegularSharpDuotone, RamIconSolid as RamIconSolidSharpDuotone, RamIconThin as RamIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RamIconLightClassic,
    "regular": RamIconRegularClassic,
    "solid": RamIconSolidClassic,
    "thin": RamIconThinClassic,
  },
  "duotone": {
    "default": RamIconDefaultDuotone,
    "light": RamIconLightDuotone,
    "regular": RamIconRegularDuotone,
    "thin": RamIconThinDuotone,
  },
  "sharp": {
    "light": RamIconLightSharp,
    "regular": RamIconRegularSharp,
    "solid": RamIconSolidSharp,
    "thin": RamIconThinSharp,
  },
  "sharp-duotone": {
    "light": RamIconLightSharpDuotone,
    "regular": RamIconRegularSharpDuotone,
    "solid": RamIconSolidSharpDuotone,
    "thin": RamIconThinSharpDuotone,
  },
};

export const RamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
