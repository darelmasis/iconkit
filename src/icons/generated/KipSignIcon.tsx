import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KipSignIconLight as KipSignIconLightClassic, KipSignIconRegular as KipSignIconRegularClassic, KipSignIconSolid as KipSignIconSolidClassic, KipSignIconThin as KipSignIconThinClassic } from "../static/classic/k.js";
import { KipSignIconDefault as KipSignIconDefaultDuotone, KipSignIconLight as KipSignIconLightDuotone, KipSignIconRegular as KipSignIconRegularDuotone, KipSignIconThin as KipSignIconThinDuotone } from "../static/duotone/k.js";
import { KipSignIconLight as KipSignIconLightSharp, KipSignIconRegular as KipSignIconRegularSharp, KipSignIconSolid as KipSignIconSolidSharp, KipSignIconThin as KipSignIconThinSharp } from "../static/sharp/k.js";
import { KipSignIconLight as KipSignIconLightSharpDuotone, KipSignIconRegular as KipSignIconRegularSharpDuotone, KipSignIconSolid as KipSignIconSolidSharpDuotone, KipSignIconThin as KipSignIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KipSignIconLightClassic,
    "regular": KipSignIconRegularClassic,
    "solid": KipSignIconSolidClassic,
    "thin": KipSignIconThinClassic,
  },
  "duotone": {
    "default": KipSignIconDefaultDuotone,
    "light": KipSignIconLightDuotone,
    "regular": KipSignIconRegularDuotone,
    "thin": KipSignIconThinDuotone,
  },
  "sharp": {
    "light": KipSignIconLightSharp,
    "regular": KipSignIconRegularSharp,
    "solid": KipSignIconSolidSharp,
    "thin": KipSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": KipSignIconLightSharpDuotone,
    "regular": KipSignIconRegularSharpDuotone,
    "solid": KipSignIconSolidSharpDuotone,
    "thin": KipSignIconThinSharpDuotone,
  },
};

export const KipSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
