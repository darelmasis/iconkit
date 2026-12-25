import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DemocratIconLight as DemocratIconLightClassic, DemocratIconRegular as DemocratIconRegularClassic, DemocratIconSolid as DemocratIconSolidClassic, DemocratIconThin as DemocratIconThinClassic } from "../static/classic/d.js";
import { DemocratIconDefault as DemocratIconDefaultDuotone, DemocratIconLight as DemocratIconLightDuotone, DemocratIconRegular as DemocratIconRegularDuotone, DemocratIconThin as DemocratIconThinDuotone } from "../static/duotone/d.js";
import { DemocratIconLight as DemocratIconLightSharp, DemocratIconRegular as DemocratIconRegularSharp, DemocratIconSolid as DemocratIconSolidSharp, DemocratIconThin as DemocratIconThinSharp } from "../static/sharp/d.js";
import { DemocratIconLight as DemocratIconLightSharpDuotone, DemocratIconRegular as DemocratIconRegularSharpDuotone, DemocratIconSolid as DemocratIconSolidSharpDuotone, DemocratIconThin as DemocratIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DemocratIconLightClassic,
    "regular": DemocratIconRegularClassic,
    "solid": DemocratIconSolidClassic,
    "thin": DemocratIconThinClassic,
  },
  "duotone": {
    "default": DemocratIconDefaultDuotone,
    "light": DemocratIconLightDuotone,
    "regular": DemocratIconRegularDuotone,
    "thin": DemocratIconThinDuotone,
  },
  "sharp": {
    "light": DemocratIconLightSharp,
    "regular": DemocratIconRegularSharp,
    "solid": DemocratIconSolidSharp,
    "thin": DemocratIconThinSharp,
  },
  "sharp-duotone": {
    "light": DemocratIconLightSharpDuotone,
    "regular": DemocratIconRegularSharpDuotone,
    "solid": DemocratIconSolidSharpDuotone,
    "thin": DemocratIconThinSharpDuotone,
  },
};

export const DemocratIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
