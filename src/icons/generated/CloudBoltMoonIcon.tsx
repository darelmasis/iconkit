import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudBoltMoonIconLight as CloudBoltMoonIconLightClassic, CloudBoltMoonIconRegular as CloudBoltMoonIconRegularClassic, CloudBoltMoonIconSolid as CloudBoltMoonIconSolidClassic, CloudBoltMoonIconThin as CloudBoltMoonIconThinClassic } from "../static/classic/c.js";
import { CloudBoltMoonIconDefault as CloudBoltMoonIconDefaultDuotone, CloudBoltMoonIconLight as CloudBoltMoonIconLightDuotone, CloudBoltMoonIconRegular as CloudBoltMoonIconRegularDuotone, CloudBoltMoonIconThin as CloudBoltMoonIconThinDuotone } from "../static/duotone/c.js";
import { CloudBoltMoonIconLight as CloudBoltMoonIconLightSharp, CloudBoltMoonIconRegular as CloudBoltMoonIconRegularSharp, CloudBoltMoonIconSolid as CloudBoltMoonIconSolidSharp, CloudBoltMoonIconThin as CloudBoltMoonIconThinSharp } from "../static/sharp/c.js";
import { CloudBoltMoonIconLight as CloudBoltMoonIconLightSharpDuotone, CloudBoltMoonIconRegular as CloudBoltMoonIconRegularSharpDuotone, CloudBoltMoonIconSolid as CloudBoltMoonIconSolidSharpDuotone, CloudBoltMoonIconThin as CloudBoltMoonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudBoltMoonIconLightClassic,
    "regular": CloudBoltMoonIconRegularClassic,
    "solid": CloudBoltMoonIconSolidClassic,
    "thin": CloudBoltMoonIconThinClassic,
  },
  "duotone": {
    "default": CloudBoltMoonIconDefaultDuotone,
    "light": CloudBoltMoonIconLightDuotone,
    "regular": CloudBoltMoonIconRegularDuotone,
    "thin": CloudBoltMoonIconThinDuotone,
  },
  "sharp": {
    "light": CloudBoltMoonIconLightSharp,
    "regular": CloudBoltMoonIconRegularSharp,
    "solid": CloudBoltMoonIconSolidSharp,
    "thin": CloudBoltMoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudBoltMoonIconLightSharpDuotone,
    "regular": CloudBoltMoonIconRegularSharpDuotone,
    "solid": CloudBoltMoonIconSolidSharpDuotone,
    "thin": CloudBoltMoonIconThinSharpDuotone,
  },
};

export const CloudBoltMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
