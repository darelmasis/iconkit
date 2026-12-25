import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudWordIconLight as CloudWordIconLightClassic, CloudWordIconRegular as CloudWordIconRegularClassic, CloudWordIconSolid as CloudWordIconSolidClassic, CloudWordIconThin as CloudWordIconThinClassic } from "../static/classic/c.js";
import { CloudWordIconDefault as CloudWordIconDefaultDuotone, CloudWordIconLight as CloudWordIconLightDuotone, CloudWordIconRegular as CloudWordIconRegularDuotone, CloudWordIconThin as CloudWordIconThinDuotone } from "../static/duotone/c.js";
import { CloudWordIconLight as CloudWordIconLightSharp, CloudWordIconRegular as CloudWordIconRegularSharp, CloudWordIconSolid as CloudWordIconSolidSharp, CloudWordIconThin as CloudWordIconThinSharp } from "../static/sharp/c.js";
import { CloudWordIconLight as CloudWordIconLightSharpDuotone, CloudWordIconRegular as CloudWordIconRegularSharpDuotone, CloudWordIconSolid as CloudWordIconSolidSharpDuotone, CloudWordIconThin as CloudWordIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudWordIconLightClassic,
    "regular": CloudWordIconRegularClassic,
    "solid": CloudWordIconSolidClassic,
    "thin": CloudWordIconThinClassic,
  },
  "duotone": {
    "default": CloudWordIconDefaultDuotone,
    "light": CloudWordIconLightDuotone,
    "regular": CloudWordIconRegularDuotone,
    "thin": CloudWordIconThinDuotone,
  },
  "sharp": {
    "light": CloudWordIconLightSharp,
    "regular": CloudWordIconRegularSharp,
    "solid": CloudWordIconSolidSharp,
    "thin": CloudWordIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudWordIconLightSharpDuotone,
    "regular": CloudWordIconRegularSharpDuotone,
    "solid": CloudWordIconSolidSharpDuotone,
    "thin": CloudWordIconThinSharpDuotone,
  },
};

export const CloudWordIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
