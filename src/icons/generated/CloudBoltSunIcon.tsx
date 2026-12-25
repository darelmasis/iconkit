import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudBoltSunIconLight as CloudBoltSunIconLightClassic, CloudBoltSunIconRegular as CloudBoltSunIconRegularClassic, CloudBoltSunIconSolid as CloudBoltSunIconSolidClassic, CloudBoltSunIconThin as CloudBoltSunIconThinClassic } from "../static/classic/c.js";
import { CloudBoltSunIconDefault as CloudBoltSunIconDefaultDuotone, CloudBoltSunIconLight as CloudBoltSunIconLightDuotone, CloudBoltSunIconRegular as CloudBoltSunIconRegularDuotone, CloudBoltSunIconThin as CloudBoltSunIconThinDuotone } from "../static/duotone/c.js";
import { CloudBoltSunIconLight as CloudBoltSunIconLightSharp, CloudBoltSunIconRegular as CloudBoltSunIconRegularSharp, CloudBoltSunIconSolid as CloudBoltSunIconSolidSharp, CloudBoltSunIconThin as CloudBoltSunIconThinSharp } from "../static/sharp/c.js";
import { CloudBoltSunIconLight as CloudBoltSunIconLightSharpDuotone, CloudBoltSunIconRegular as CloudBoltSunIconRegularSharpDuotone, CloudBoltSunIconSolid as CloudBoltSunIconSolidSharpDuotone, CloudBoltSunIconThin as CloudBoltSunIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudBoltSunIconLightClassic,
    "regular": CloudBoltSunIconRegularClassic,
    "solid": CloudBoltSunIconSolidClassic,
    "thin": CloudBoltSunIconThinClassic,
  },
  "duotone": {
    "default": CloudBoltSunIconDefaultDuotone,
    "light": CloudBoltSunIconLightDuotone,
    "regular": CloudBoltSunIconRegularDuotone,
    "thin": CloudBoltSunIconThinDuotone,
  },
  "sharp": {
    "light": CloudBoltSunIconLightSharp,
    "regular": CloudBoltSunIconRegularSharp,
    "solid": CloudBoltSunIconSolidSharp,
    "thin": CloudBoltSunIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudBoltSunIconLightSharpDuotone,
    "regular": CloudBoltSunIconRegularSharpDuotone,
    "solid": CloudBoltSunIconSolidSharpDuotone,
    "thin": CloudBoltSunIconThinSharpDuotone,
  },
};

export const CloudBoltSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
