import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DedentIconLight as DedentIconLightClassic, DedentIconRegular as DedentIconRegularClassic, DedentIconSolid as DedentIconSolidClassic, DedentIconThin as DedentIconThinClassic } from "../static/classic/d.js";
import { DedentIconDefault as DedentIconDefaultDuotone, DedentIconLight as DedentIconLightDuotone, DedentIconRegular as DedentIconRegularDuotone, DedentIconThin as DedentIconThinDuotone } from "../static/duotone/d.js";
import { DedentIconLight as DedentIconLightSharp, DedentIconRegular as DedentIconRegularSharp, DedentIconSolid as DedentIconSolidSharp, DedentIconThin as DedentIconThinSharp } from "../static/sharp/d.js";
import { DedentIconLight as DedentIconLightSharpDuotone, DedentIconRegular as DedentIconRegularSharpDuotone, DedentIconSolid as DedentIconSolidSharpDuotone, DedentIconThin as DedentIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DedentIconLightClassic,
    "regular": DedentIconRegularClassic,
    "solid": DedentIconSolidClassic,
    "thin": DedentIconThinClassic,
  },
  "duotone": {
    "default": DedentIconDefaultDuotone,
    "light": DedentIconLightDuotone,
    "regular": DedentIconRegularDuotone,
    "thin": DedentIconThinDuotone,
  },
  "sharp": {
    "light": DedentIconLightSharp,
    "regular": DedentIconRegularSharp,
    "solid": DedentIconSolidSharp,
    "thin": DedentIconThinSharp,
  },
  "sharp-duotone": {
    "light": DedentIconLightSharpDuotone,
    "regular": DedentIconRegularSharpDuotone,
    "solid": DedentIconSolidSharpDuotone,
    "thin": DedentIconThinSharpDuotone,
  },
};

export const DedentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
