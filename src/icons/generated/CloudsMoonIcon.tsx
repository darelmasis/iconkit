import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudsMoonIconLight as CloudsMoonIconLightClassic, CloudsMoonIconRegular as CloudsMoonIconRegularClassic, CloudsMoonIconSolid as CloudsMoonIconSolidClassic, CloudsMoonIconThin as CloudsMoonIconThinClassic } from "../static/classic/c.js";
import { CloudsMoonIconDefault as CloudsMoonIconDefaultDuotone, CloudsMoonIconLight as CloudsMoonIconLightDuotone, CloudsMoonIconRegular as CloudsMoonIconRegularDuotone, CloudsMoonIconThin as CloudsMoonIconThinDuotone } from "../static/duotone/c.js";
import { CloudsMoonIconLight as CloudsMoonIconLightSharp, CloudsMoonIconRegular as CloudsMoonIconRegularSharp, CloudsMoonIconSolid as CloudsMoonIconSolidSharp, CloudsMoonIconThin as CloudsMoonIconThinSharp } from "../static/sharp/c.js";
import { CloudsMoonIconLight as CloudsMoonIconLightSharpDuotone, CloudsMoonIconRegular as CloudsMoonIconRegularSharpDuotone, CloudsMoonIconSolid as CloudsMoonIconSolidSharpDuotone, CloudsMoonIconThin as CloudsMoonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudsMoonIconLightClassic,
    "regular": CloudsMoonIconRegularClassic,
    "solid": CloudsMoonIconSolidClassic,
    "thin": CloudsMoonIconThinClassic,
  },
  "duotone": {
    "default": CloudsMoonIconDefaultDuotone,
    "light": CloudsMoonIconLightDuotone,
    "regular": CloudsMoonIconRegularDuotone,
    "thin": CloudsMoonIconThinDuotone,
  },
  "sharp": {
    "light": CloudsMoonIconLightSharp,
    "regular": CloudsMoonIconRegularSharp,
    "solid": CloudsMoonIconSolidSharp,
    "thin": CloudsMoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudsMoonIconLightSharpDuotone,
    "regular": CloudsMoonIconRegularSharpDuotone,
    "solid": CloudsMoonIconSolidSharpDuotone,
    "thin": CloudsMoonIconThinSharpDuotone,
  },
};

export const CloudsMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
