import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudsIconLight as CloudsIconLightClassic, CloudsIconRegular as CloudsIconRegularClassic, CloudsIconSolid as CloudsIconSolidClassic, CloudsIconThin as CloudsIconThinClassic } from "../static/classic/c.js";
import { CloudsIconDefault as CloudsIconDefaultDuotone, CloudsIconLight as CloudsIconLightDuotone, CloudsIconRegular as CloudsIconRegularDuotone, CloudsIconThin as CloudsIconThinDuotone } from "../static/duotone/c.js";
import { CloudsIconLight as CloudsIconLightSharp, CloudsIconRegular as CloudsIconRegularSharp, CloudsIconSolid as CloudsIconSolidSharp, CloudsIconThin as CloudsIconThinSharp } from "../static/sharp/c.js";
import { CloudsIconLight as CloudsIconLightSharpDuotone, CloudsIconRegular as CloudsIconRegularSharpDuotone, CloudsIconSolid as CloudsIconSolidSharpDuotone, CloudsIconThin as CloudsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudsIconLightClassic,
    "regular": CloudsIconRegularClassic,
    "solid": CloudsIconSolidClassic,
    "thin": CloudsIconThinClassic,
  },
  "duotone": {
    "default": CloudsIconDefaultDuotone,
    "light": CloudsIconLightDuotone,
    "regular": CloudsIconRegularDuotone,
    "thin": CloudsIconThinDuotone,
  },
  "sharp": {
    "light": CloudsIconLightSharp,
    "regular": CloudsIconRegularSharp,
    "solid": CloudsIconSolidSharp,
    "thin": CloudsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudsIconLightSharpDuotone,
    "regular": CloudsIconRegularSharpDuotone,
    "solid": CloudsIconSolidSharpDuotone,
    "thin": CloudsIconThinSharpDuotone,
  },
};

export const CloudsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
