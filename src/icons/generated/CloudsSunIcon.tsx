import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudsSunIconLight as CloudsSunIconLightClassic, CloudsSunIconRegular as CloudsSunIconRegularClassic, CloudsSunIconSolid as CloudsSunIconSolidClassic, CloudsSunIconThin as CloudsSunIconThinClassic } from "../static/classic/c.js";
import { CloudsSunIconDefault as CloudsSunIconDefaultDuotone, CloudsSunIconLight as CloudsSunIconLightDuotone, CloudsSunIconRegular as CloudsSunIconRegularDuotone, CloudsSunIconThin as CloudsSunIconThinDuotone } from "../static/duotone/c.js";
import { CloudsSunIconLight as CloudsSunIconLightSharp, CloudsSunIconRegular as CloudsSunIconRegularSharp, CloudsSunIconSolid as CloudsSunIconSolidSharp, CloudsSunIconThin as CloudsSunIconThinSharp } from "../static/sharp/c.js";
import { CloudsSunIconLight as CloudsSunIconLightSharpDuotone, CloudsSunIconRegular as CloudsSunIconRegularSharpDuotone, CloudsSunIconSolid as CloudsSunIconSolidSharpDuotone, CloudsSunIconThin as CloudsSunIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudsSunIconLightClassic,
    "regular": CloudsSunIconRegularClassic,
    "solid": CloudsSunIconSolidClassic,
    "thin": CloudsSunIconThinClassic,
  },
  "duotone": {
    "default": CloudsSunIconDefaultDuotone,
    "light": CloudsSunIconLightDuotone,
    "regular": CloudsSunIconRegularDuotone,
    "thin": CloudsSunIconThinDuotone,
  },
  "sharp": {
    "light": CloudsSunIconLightSharp,
    "regular": CloudsSunIconRegularSharp,
    "solid": CloudsSunIconSolidSharp,
    "thin": CloudsSunIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudsSunIconLightSharpDuotone,
    "regular": CloudsSunIconRegularSharpDuotone,
    "solid": CloudsSunIconSolidSharpDuotone,
    "thin": CloudsSunIconThinSharpDuotone,
  },
};

export const CloudsSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
