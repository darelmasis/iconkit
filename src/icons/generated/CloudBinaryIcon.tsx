import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudBinaryIconLight as CloudBinaryIconLightClassic, CloudBinaryIconRegular as CloudBinaryIconRegularClassic, CloudBinaryIconSolid as CloudBinaryIconSolidClassic, CloudBinaryIconThin as CloudBinaryIconThinClassic } from "../static/classic/c.js";
import { CloudBinaryIconDefault as CloudBinaryIconDefaultDuotone, CloudBinaryIconLight as CloudBinaryIconLightDuotone, CloudBinaryIconRegular as CloudBinaryIconRegularDuotone, CloudBinaryIconThin as CloudBinaryIconThinDuotone } from "../static/duotone/c.js";
import { CloudBinaryIconLight as CloudBinaryIconLightSharp, CloudBinaryIconRegular as CloudBinaryIconRegularSharp, CloudBinaryIconSolid as CloudBinaryIconSolidSharp, CloudBinaryIconThin as CloudBinaryIconThinSharp } from "../static/sharp/c.js";
import { CloudBinaryIconLight as CloudBinaryIconLightSharpDuotone, CloudBinaryIconRegular as CloudBinaryIconRegularSharpDuotone, CloudBinaryIconSolid as CloudBinaryIconSolidSharpDuotone, CloudBinaryIconThin as CloudBinaryIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudBinaryIconLightClassic,
    "regular": CloudBinaryIconRegularClassic,
    "solid": CloudBinaryIconSolidClassic,
    "thin": CloudBinaryIconThinClassic,
  },
  "duotone": {
    "default": CloudBinaryIconDefaultDuotone,
    "light": CloudBinaryIconLightDuotone,
    "regular": CloudBinaryIconRegularDuotone,
    "thin": CloudBinaryIconThinDuotone,
  },
  "sharp": {
    "light": CloudBinaryIconLightSharp,
    "regular": CloudBinaryIconRegularSharp,
    "solid": CloudBinaryIconSolidSharp,
    "thin": CloudBinaryIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudBinaryIconLightSharpDuotone,
    "regular": CloudBinaryIconRegularSharpDuotone,
    "solid": CloudBinaryIconSolidSharpDuotone,
    "thin": CloudBinaryIconThinSharpDuotone,
  },
};

export const CloudBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
