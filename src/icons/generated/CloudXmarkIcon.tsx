import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudXmarkIconLight as CloudXmarkIconLightClassic, CloudXmarkIconRegular as CloudXmarkIconRegularClassic, CloudXmarkIconSolid as CloudXmarkIconSolidClassic, CloudXmarkIconThin as CloudXmarkIconThinClassic } from "../static/classic/c.js";
import { CloudXmarkIconDefault as CloudXmarkIconDefaultDuotone, CloudXmarkIconLight as CloudXmarkIconLightDuotone, CloudXmarkIconRegular as CloudXmarkIconRegularDuotone, CloudXmarkIconThin as CloudXmarkIconThinDuotone } from "../static/duotone/c.js";
import { CloudXmarkIconLight as CloudXmarkIconLightSharp, CloudXmarkIconRegular as CloudXmarkIconRegularSharp, CloudXmarkIconSolid as CloudXmarkIconSolidSharp, CloudXmarkIconThin as CloudXmarkIconThinSharp } from "../static/sharp/c.js";
import { CloudXmarkIconLight as CloudXmarkIconLightSharpDuotone, CloudXmarkIconRegular as CloudXmarkIconRegularSharpDuotone, CloudXmarkIconSolid as CloudXmarkIconSolidSharpDuotone, CloudXmarkIconThin as CloudXmarkIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudXmarkIconLightClassic,
    "regular": CloudXmarkIconRegularClassic,
    "solid": CloudXmarkIconSolidClassic,
    "thin": CloudXmarkIconThinClassic,
  },
  "duotone": {
    "default": CloudXmarkIconDefaultDuotone,
    "light": CloudXmarkIconLightDuotone,
    "regular": CloudXmarkIconRegularDuotone,
    "thin": CloudXmarkIconThinDuotone,
  },
  "sharp": {
    "light": CloudXmarkIconLightSharp,
    "regular": CloudXmarkIconRegularSharp,
    "solid": CloudXmarkIconSolidSharp,
    "thin": CloudXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudXmarkIconLightSharpDuotone,
    "regular": CloudXmarkIconRegularSharpDuotone,
    "solid": CloudXmarkIconSolidSharpDuotone,
    "thin": CloudXmarkIconThinSharpDuotone,
  },
};

export const CloudXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
