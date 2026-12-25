import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudSleetIconLight as CloudSleetIconLightClassic, CloudSleetIconRegular as CloudSleetIconRegularClassic, CloudSleetIconSolid as CloudSleetIconSolidClassic, CloudSleetIconThin as CloudSleetIconThinClassic } from "../static/classic/c.js";
import { CloudSleetIconDefault as CloudSleetIconDefaultDuotone, CloudSleetIconLight as CloudSleetIconLightDuotone, CloudSleetIconRegular as CloudSleetIconRegularDuotone, CloudSleetIconThin as CloudSleetIconThinDuotone } from "../static/duotone/c.js";
import { CloudSleetIconLight as CloudSleetIconLightSharp, CloudSleetIconRegular as CloudSleetIconRegularSharp, CloudSleetIconSolid as CloudSleetIconSolidSharp, CloudSleetIconThin as CloudSleetIconThinSharp } from "../static/sharp/c.js";
import { CloudSleetIconLight as CloudSleetIconLightSharpDuotone, CloudSleetIconRegular as CloudSleetIconRegularSharpDuotone, CloudSleetIconSolid as CloudSleetIconSolidSharpDuotone, CloudSleetIconThin as CloudSleetIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudSleetIconLightClassic,
    "regular": CloudSleetIconRegularClassic,
    "solid": CloudSleetIconSolidClassic,
    "thin": CloudSleetIconThinClassic,
  },
  "duotone": {
    "default": CloudSleetIconDefaultDuotone,
    "light": CloudSleetIconLightDuotone,
    "regular": CloudSleetIconRegularDuotone,
    "thin": CloudSleetIconThinDuotone,
  },
  "sharp": {
    "light": CloudSleetIconLightSharp,
    "regular": CloudSleetIconRegularSharp,
    "solid": CloudSleetIconSolidSharp,
    "thin": CloudSleetIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudSleetIconLightSharpDuotone,
    "regular": CloudSleetIconRegularSharpDuotone,
    "solid": CloudSleetIconSolidSharpDuotone,
    "thin": CloudSleetIconThinSharpDuotone,
  },
};

export const CloudSleetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
